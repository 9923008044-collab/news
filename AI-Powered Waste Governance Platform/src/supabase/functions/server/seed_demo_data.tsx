// Demo data seeder for development and testing
import * as kv from './kv_store.tsx';
import { classifyWaste, calculatePriority, suggestVehicle } from './ai_engine.tsx';

export async function seedDemoData() {
  // Check if data already exists
  const existingReports = await kv.get('reports:all');
  if (existingReports && existingReports.length > 0) {
    console.log('Demo data already exists, skipping seed');
    return;
  }

  console.log('Seeding demo data...');

  const demoReports = [
    {
      location: { lat: 28.6139, lng: 77.2090 },
      address: 'Connaught Place, New Delhi',
      classification: {
        type: 'Plastic' as const,
        confidence: 92.5,
        quantity: 'High' as const,
        quantityPercentage: 75
      },
      status: 'Reported' as const,
      reportedDaysAgo: 0
    },
    {
      location: { lat: 28.6280, lng: 77.2177 },
      address: 'Chandni Chowk, Old Delhi',
      classification: {
        type: 'Organic' as const,
        confidence: 88.3,
        quantity: 'Medium' as const,
        quantityPercentage: 45
      },
      status: 'Assigned' as const,
      reportedDaysAgo: 1,
      worker: { name: 'Rajesh Kumar', contact: '+91-9876543210' }
    },
    {
      location: { lat: 28.5244, lng: 77.1855 },
      address: 'Saket, South Delhi',
      classification: {
        type: 'E-waste' as const,
        confidence: 95.1,
        quantity: 'Low' as const,
        quantityPercentage: 25
      },
      status: 'In Progress' as const,
      reportedDaysAgo: 2,
      worker: { name: 'Amit Sharma', contact: '+91-9876543211' }
    },
    {
      location: { lat: 28.5355, lng: 77.3910 },
      address: 'Noida Sector 18',
      classification: {
        type: 'Construction Debris' as const,
        confidence: 90.7,
        quantity: 'High' as const,
        quantityPercentage: 85
      },
      status: 'Cleaned' as const,
      reportedDaysAgo: 3,
      worker: { name: 'Suresh Verma', contact: '+91-9876543212' },
      verified: true
    },
    {
      location: { lat: 28.4595, lng: 77.0266 },
      address: 'Gurgaon Cyber City',
      classification: {
        type: 'Mixed Waste' as const,
        confidence: 87.2,
        quantity: 'Medium' as const,
        quantityPercentage: 50
      },
      status: 'Closed' as const,
      reportedDaysAgo: 5,
      worker: { name: 'Vijay Singh', contact: '+91-9876543213' },
      verified: true,
      citizenConfirmed: true
    }
  ];

  const reportIds: string[] = [];

  for (const demo of demoReports) {
    const complaintId = `WGR-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    
    const reportedDate = new Date();
    reportedDate.setDate(reportedDate.getDate() - demo.reportedDaysAgo);

    const priority = calculatePriority(
      demo.classification.type,
      demo.classification.quantity,
      demo.location,
      reportedDate
    );

    const suggestedVehicle = suggestVehicle(
      demo.classification.type,
      demo.classification.quantity
    );

    const timeline: any[] = [
      { status: 'Reported', timestamp: reportedDate.toISOString() }
    ];

    if (demo.status !== 'Reported') {
      const assignedDate = new Date(reportedDate);
      assignedDate.setHours(assignedDate.getHours() + 1);
      timeline.push({
        status: 'Assigned',
        timestamp: assignedDate.toISOString(),
        worker: demo.worker?.name
      });
    }

    if (demo.status === 'In Progress' || demo.status === 'Cleaned' || demo.status === 'Closed') {
      const inProgressDate = new Date(reportedDate);
      inProgressDate.setHours(inProgressDate.getHours() + 2);
      timeline.push({
        status: 'In Progress',
        timestamp: inProgressDate.toISOString()
      });
    }

    if (demo.status === 'Cleaned' || demo.status === 'Closed') {
      const cleanedDate = new Date(reportedDate);
      cleanedDate.setHours(cleanedDate.getHours() + 4);
      timeline.push({
        status: 'Cleaned',
        timestamp: cleanedDate.toISOString(),
        verification: 'AI Verified'
      });
    }

    if (demo.status === 'Closed') {
      const closedDate = new Date(reportedDate);
      closedDate.setHours(closedDate.getHours() + 5);
      timeline.push({
        status: 'Closed',
        timestamp: closedDate.toISOString()
      });
    }

    const report: any = {
      complaintId,
      status: demo.status,
      classification: demo.classification,
      priority,
      suggestedVehicle,
      location: demo.location,
      address: demo.address,
      imageUrl: null, // In demo, images are simulated
      reportedAt: reportedDate.toISOString(),
      timeline,
      citizenConfirmed: demo.citizenConfirmed || false
    };

    if (demo.worker) {
      report.assignedTo = {
        workerName: demo.worker.name,
        workerContact: demo.worker.contact
      };
      const assignedDate = new Date(reportedDate);
      assignedDate.setHours(assignedDate.getHours() + 1);
      report.assignedAt = assignedDate.toISOString();
    }

    if (demo.verified) {
      report.verification = {
        cleaned: true,
        similarityScore: 0.28,
        confidence: 91.5,
        notes: 'AI detected significant difference between images. Waste appears to be removed.'
      };
      report.afterImageUrl = null; // Simulated
    }

    await kv.set(`report:${complaintId}`, report);
    reportIds.push(complaintId);
  }

  await kv.set('reports:all', reportIds);

  console.log(`Seeded ${reportIds.length} demo reports`);
}
