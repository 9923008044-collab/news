import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'jsr:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';
import {
  classifyWaste,
  calculatePriority,
  verifyCleanup,
  suggestVehicle,
  generateHotspotPrediction,
  type WasteClassification,
  type PriorityScore,
  type VerificationResult
} from './ai_engine.tsx';
import { seedDemoData } from './seed_demo_data.tsx';

const app = new Hono();

app.use('*', cors());
app.use('*', logger(console.log));

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Initialize storage bucket for waste images
async function initializeStorage() {
  const bucketName = 'make-d6036b4e-waste-images';
  const { data: buckets } = await supabase.storage.listBuckets();
  const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
  
  if (!bucketExists) {
    await supabase.storage.createBucket(bucketName, {
      public: false,
      fileSizeLimit: 10485760 // 10MB
    });
    console.log('Created storage bucket:', bucketName);
  }
}

// Call initialization on startup
initializeStorage();
seedDemoData();

// Generate unique complaint ID
function generateComplaintId(): string {
  const prefix = 'WGR';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

// ============================================================
// CITIZEN ENDPOINTS
// ============================================================

// Submit new waste report
app.post('/make-server-d6036b4e/reports', async (c) => {
  try {
    const body = await c.req.json();
    const { imageData, location, address } = body;

    // Generate complaint ID
    const complaintId = generateComplaintId();

    // AI Classification
    const classification = classifyWaste(imageData);

    // Calculate priority score
    const priority = calculatePriority(
      classification.type,
      classification.quantity,
      location,
      new Date()
    );

    // Suggest vehicle
    const suggestedVehicle = suggestVehicle(classification.type, classification.quantity);

    // Upload image to Supabase Storage
    let imageUrl = null;
    if (imageData) {
      const base64Data = imageData.split(',')[1];
      const imageBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
      
      const fileName = `${complaintId}-before.jpg`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('make-d6036b4e-waste-images')
        .upload(fileName, imageBuffer, {
          contentType: 'image/jpeg',
          upsert: false
        });

      if (!uploadError && uploadData) {
        const { data: urlData } = await supabase.storage
          .from('make-d6036b4e-waste-images')
          .createSignedUrl(fileName, 31536000); // 1 year expiry
        
        imageUrl = urlData?.signedUrl;
      }
    }

    // Create report object
    const report = {
      complaintId,
      status: 'Reported',
      classification,
      priority,
      suggestedVehicle,
      location,
      address,
      imageUrl,
      reportedAt: new Date().toISOString(),
      timeline: [
        { status: 'Reported', timestamp: new Date().toISOString() }
      ],
      citizenConfirmed: false
    };

    // Store in KV
    await kv.set(`report:${complaintId}`, report);
    
    // Add to reports index
    const allReports = await kv.get('reports:all') || [];
    allReports.push(complaintId);
    await kv.set('reports:all', allReports);

    return c.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Error creating report:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get report by complaint ID
app.get('/make-server-d6036b4e/reports/:id', async (c) => {
  try {
    const complaintId = c.req.param('id');
    const report = await kv.get(`report:${complaintId}`);

    if (!report) {
      return c.json({ success: false, error: 'Report not found' }, 404);
    }

    return c.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Error fetching report:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get all reports
app.get('/make-server-d6036b4e/reports', async (c) => {
  try {
    const status = c.req.query('status');
    const urgency = c.req.query('urgency');
    
    const reportIds = await kv.get('reports:all') || [];
    const reports = await kv.mget(reportIds.map((id: string) => `report:${id}`));

    let filteredReports = reports.filter(r => r !== null);

    // Apply filters
    if (status) {
      filteredReports = filteredReports.filter(r => r.status === status);
    }
    if (urgency) {
      filteredReports = filteredReports.filter(r => r.priority.urgency === urgency);
    }

    // Sort by priority score (descending)
    filteredReports.sort((a, b) => b.priority.score - a.priority.score);

    return c.json({
      success: true,
      data: filteredReports
    });
  } catch (error) {
    console.error('Error fetching reports:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Citizen confirmation
app.post('/make-server-d6036b4e/reports/:id/confirm', async (c) => {
  try {
    const complaintId = c.req.param('id');
    const report = await kv.get(`report:${complaintId}`);

    if (!report) {
      return c.json({ success: false, error: 'Report not found' }, 404);
    }

    report.citizenConfirmed = true;
    report.status = 'Closed';
    report.timeline.push({
      status: 'Closed',
      timestamp: new Date().toISOString()
    });

    await kv.set(`report:${complaintId}`, report);

    return c.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Error confirming report:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ============================================================
// MUNICIPAL AUTHORITY ENDPOINTS
// ============================================================

// Assign task to worker
app.post('/make-server-d6036b4e/tasks/assign', async (c) => {
  try {
    const body = await c.req.json();
    const { complaintId, workerName, workerContact } = body;

    const report = await kv.get(`report:${complaintId}`);

    if (!report) {
      return c.json({ success: false, error: 'Report not found' }, 404);
    }

    report.status = 'Assigned';
    report.assignedTo = { workerName, workerContact };
    report.assignedAt = new Date().toISOString();
    report.timeline.push({
      status: 'Assigned',
      timestamp: new Date().toISOString(),
      worker: workerName
    });

    await kv.set(`report:${complaintId}`, report);

    return c.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Error assigning task:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Update task status
app.patch('/make-server-d6036b4e/tasks/:id/status', async (c) => {
  try {
    const complaintId = c.req.param('id');
    const body = await c.req.json();
    const { status } = body;

    const report = await kv.get(`report:${complaintId}`);

    if (!report) {
      return c.json({ success: false, error: 'Report not found' }, 404);
    }

    report.status = status;
    report.timeline.push({
      status,
      timestamp: new Date().toISOString()
    });

    // Recalculate priority if status changed
    if (status === 'In Progress') {
      const updatedPriority = calculatePriority(
        report.classification.type,
        report.classification.quantity,
        report.location,
        new Date(report.reportedAt)
      );
      report.priority = updatedPriority;
    }

    await kv.set(`report:${complaintId}`, report);

    return c.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Error updating status:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Submit cleanup verification
app.post('/make-server-d6036b4e/tasks/:id/verify', async (c) => {
  try {
    const complaintId = c.req.param('id');
    const body = await c.req.json();
    const { afterImageData } = body;

    const report = await kv.get(`report:${complaintId}`);

    if (!report) {
      return c.json({ success: false, error: 'Report not found' }, 404);
    }

    // Upload after image
    let afterImageUrl = null;
    if (afterImageData) {
      const base64Data = afterImageData.split(',')[1];
      const imageBuffer = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));
      
      const fileName = `${complaintId}-after.jpg`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('make-d6036b4e-waste-images')
        .upload(fileName, imageBuffer, {
          contentType: 'image/jpeg',
          upsert: true
        });

      if (!uploadError && uploadData) {
        const { data: urlData } = await supabase.storage
          .from('make-d6036b4e-waste-images')
          .createSignedUrl(fileName, 31536000);
        
        afterImageUrl = urlData?.signedUrl;
      }
    }

    // AI Verification
    const verification = verifyCleanup(report.imageUrl || '', afterImageUrl || '');

    report.afterImageUrl = afterImageUrl;
    report.verification = verification;
    report.status = 'Cleaned';
    report.timeline.push({
      status: 'Cleaned',
      timestamp: new Date().toISOString(),
      verification: verification.cleaned ? 'AI Verified' : 'Needs Review'
    });

    await kv.set(`report:${complaintId}`, report);

    return c.json({
      success: true,
      data: report
    });
  } catch (error) {
    console.error('Error verifying cleanup:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ============================================================
// ANALYTICS ENDPOINTS
// ============================================================

// Get dashboard statistics
app.get('/make-server-d6036b4e/analytics/stats', async (c) => {
  try {
    const reportIds = await kv.get('reports:all') || [];
    const reports = await kv.mget(reportIds.map((id: string) => `report:${id}`));

    const validReports = reports.filter(r => r !== null);

    const stats = {
      totalReports: validReports.length,
      pending: validReports.filter(r => r.status === 'Reported' || r.status === 'Assigned').length,
      inProgress: validReports.filter(r => r.status === 'In Progress').length,
      resolved: validReports.filter(r => r.status === 'Closed').length,
      highPriority: validReports.filter(r => r.priority.urgency === 'Critical' || r.priority.urgency === 'High').length
    };

    return c.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get waste type distribution
app.get('/make-server-d6036b4e/analytics/waste-distribution', async (c) => {
  try {
    const reportIds = await kv.get('reports:all') || [];
    const reports = await kv.mget(reportIds.map((id: string) => `report:${id}`));

    const validReports = reports.filter(r => r !== null);

    const distribution: Record<string, number> = {};
    validReports.forEach(report => {
      const type = report.classification.type;
      distribution[type] = (distribution[type] || 0) + 1;
    });

    const chartData = Object.entries(distribution).map(([type, count]) => ({
      type,
      count
    }));

    return c.json({
      success: true,
      data: chartData
    });
  } catch (error) {
    console.error('Error fetching distribution:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get monthly trends
app.get('/make-server-d6036b4e/analytics/trends', async (c) => {
  try {
    const reportIds = await kv.get('reports:all') || [];
    const reports = await kv.mget(reportIds.map((id: string) => `report:${id}`));

    const validReports = reports.filter(r => r !== null);

    // Group by month
    const monthlyData: Record<string, number> = {};
    validReports.forEach(report => {
      const date = new Date(report.reportedAt);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthlyData[monthKey] = (monthlyData[monthKey] || 0) + 1;
    });

    const chartData = Object.entries(monthlyData)
      .sort()
      .map(([month, count]) => ({
        month,
        count
      }));

    return c.json({
      success: true,
      data: chartData
    });
  } catch (error) {
    console.error('Error fetching trends:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get hotspot predictions
app.get('/make-server-d6036b4e/analytics/predictions', async (c) => {
  try {
    const reportIds = await kv.get('reports:all') || [];
    const reports = await kv.mget(reportIds.map((id: string) => `report:${id}`));

    const predictions = generateHotspotPrediction(reports);

    return c.json({
      success: true,
      data: predictions
    });
  } catch (error) {
    console.error('Error fetching predictions:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

Deno.serve(app.fetch);
