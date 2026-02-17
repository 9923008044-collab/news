import React, { useState, useEffect } from 'react';
import { Search, CheckCircle, ArrowLeft, MapPin, Calendar, Package, Loader2, Brain, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import { GlassCard } from '../shared/GlassCard';
import { StatusTimeline } from '../shared/StatusTimeline';
import { PriorityBadge } from '../shared/PriorityBadge';
import { MapComponent } from '../shared/MapComponent';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

interface TrackStatusProps {
  initialComplaintId?: string;
  onBack: () => void;
}

export function TrackStatus({ initialComplaintId, onBack }: TrackStatusProps) {
  const [complaintId, setComplaintId] = useState(initialComplaintId || '');
  const [report, setReport] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<[number, number] | null>(null);

  // Madurai default location
  const maduraiCenter: [number, number] = [9.9252, 78.1198];

  useEffect(() => {
    if (initialComplaintId) {
      fetchReport(initialComplaintId);
    }
    
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.log('Location access denied, using Madurai default');
          setCurrentLocation(maduraiCenter);
        }
      );
    } else {
      setCurrentLocation(maduraiCenter);
    }
  }, [initialComplaintId]);

  const fetchReport = async (id: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/reports/${id}`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`
          }
        }
      );

      const result = await response.json();

      if (result.success) {
        setReport(result.data);
      } else {
        alert('Report not found');
        setReport(null);
      }
    } catch (error) {
      console.error('Error fetching report:', error);
      alert('Failed to fetch report');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirm = async () => {
    if (!report) return;

    setIsConfirming(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/reports/${report.complaintId}/confirm`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`
          }
        }
      );

      const result = await response.json();

      if (result.success) {
        setReport(result.data);
        alert('Thank you for confirming! Case closed successfully.');
      } else {
        alert('Error confirming: ' + result.error);
      }
    } catch (error) {
      console.error('Error confirming:', error);
      alert('Failed to confirm');
    } finally {
      setIsConfirming(false);
    }
  };

  const calculateProgress = () => {
    if (!report) return 0;
    const statuses = ['Reported', 'Assigned', 'In Progress', 'Cleaned', 'Closed'];
    const currentIndex = statuses.indexOf(report.status);
    return ((currentIndex + 1) / statuses.length) * 100;
  };

  const getEstimatedTime = () => {
    if (!report) return 'N/A';
    const urgency = report.priority.urgency;
    const timeMap: Record<string, string> = {
      'Critical': '2-4 hours',
      'High': '6-12 hours',
      'Medium': '1-2 days',
      'Low': '3-5 days'
    };
    return timeMap[urgency] || 'N/A';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F3D2E] via-[#1A5441] to-[#0A2B1F] p-4">
      <div className="max-w-7xl mx-auto py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#00C896] to-[#7DDCBD]">
            Track Your Report
          </h1>
          <p className="text-white/80 text-lg">
            Real-time status updates and AI-powered transparency
          </p>
        </div>

        {/* Search */}
        {!initialComplaintId && !report && (
          <GlassCard className="max-w-2xl mx-auto mb-8">
            <label className="block text-white font-semibold mb-3 text-lg">
              Enter Complaint ID
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={complaintId}
                onChange={(e) => setComplaintId(e.target.value)}
                placeholder="WGR-XXXXX-XXXX"
                className="flex-1 px-4 py-3 bg-white/10 border border-[#00C896]/30 rounded-[20px] text-white placeholder-white/40 focus:outline-none focus:border-[#00C896] focus:ring-2 focus:ring-[#00C896]/50"
              />
              <button
                onClick={() => fetchReport(complaintId)}
                disabled={!complaintId || isLoading}
                className="px-6 py-3 bg-gradient-to-r from-[#00C896] to-[#00A078] hover:from-[#00E5AB] hover:to-[#00C896] disabled:from-gray-600 disabled:to-gray-700 text-white rounded-[20px] font-semibold transition-all flex items-center gap-2 shadow-[0_8px_24px_rgba(0,200,150,0.3)]"
              >
                {isLoading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <Search size={20} />
                )}
                Search
              </button>
            </div>
          </GlassCard>
        )}

        {/* Report Details */}
        {report && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Timeline and Actions */}
            <div className="lg:col-span-1 space-y-6">
              {/* AI Analysis Card */}
              <GlassCard className="bg-gradient-to-br from-[#00C896]/10 to-[#0F3D2E]/10 border-[#00C896]/30">
                <button
                  onClick={() => setShowAnalysis(!showAnalysis)}
                  className="w-full flex items-center justify-between mb-4 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#00C896] to-[#00A078] rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(0,200,150,0.3)]">
                      <Brain className="text-white" size={20} />
                    </div>
                    <div className="text-left">
                      <h3 className="text-white font-bold">AI Analysis</h3>
                      <p className="text-[#7DDCBD] text-xs">View Progress Insights</p>
                    </div>
                  </div>
                  <div className={`transform transition-transform ${showAnalysis ? 'rotate-180' : ''}`}>
                    <TrendingUp className="text-[#00C896]" size={20} />
                  </div>
                </button>

                {showAnalysis && (
                  <div className="space-y-4 pt-4 border-t border-[#00C896]/20">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white/70">Overall Progress</span>
                        <span className="text-[#00C896] font-semibold">{calculateProgress().toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#00C896] to-[#7DDCBD] transition-all duration-500 shadow-[0_0_12px_rgba(0,200,150,0.5)]"
                          style={{ width: `${calculateProgress()}%` }}
                        />
                      </div>
                    </div>

                    {/* AI Insights */}
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <Clock className="text-[#00C896] mt-0.5" size={16} />
                        <div>
                          <p className="text-white/70 text-sm">Estimated Resolution</p>
                          <p className="text-white font-semibold">{getEstimatedTime()}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <AlertCircle className="text-[#7DDCBD] mt-0.5" size={16} />
                        <div>
                          <p className="text-white/70 text-sm">AI Confidence Score</p>
                          <p className="text-white font-semibold">{report.classification.confidence}%</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <Package className="text-[#00C896] mt-0.5" size={16} />
                        <div>
                          <p className="text-white/70 text-sm">Suggested Vehicle</p>
                          <p className="text-white font-semibold">{report.suggestedVehicle}</p>
                        </div>
                      </div>
                    </div>

                    {/* AI Recommendation */}
                    <div className="bg-[#00C896]/10 border border-[#00C896]/30 rounded-[16px] p-3">
                      <p className="text-[#7DDCBD] font-semibold text-xs mb-1">AI Recommendation</p>
                      <p className="text-white/80 text-sm">
                        {report.priority.urgency === 'Critical' && 'Immediate action required. High-priority cleanup scheduled.'}
                        {report.priority.urgency === 'High' && 'Priority cleanup scheduled within 12 hours.'}
                        {report.priority.urgency === 'Medium' && 'Standard cleanup process initiated.'}
                        {report.priority.urgency === 'Low' && 'Scheduled for routine cleanup cycle.'}
                      </p>
                    </div>
                  </div>
                )}
              </GlassCard>

              <GlassCard>
                <h2 className="text-2xl font-bold text-white mb-4">Status Timeline</h2>
                <StatusTimeline timeline={report.timeline} currentStatus={report.status} />
              </GlassCard>

              {/* Citizen Confirmation */}
              {report.status === 'Cleaned' && !report.citizenConfirmed && (
                <GlassCard glow className="border-[#00C896]/30 bg-[#00C896]/10">
                  <h3 className="text-xl font-bold text-white mb-3">Confirm Cleanup</h3>
                  <p className="text-white/70 mb-4 text-sm">
                    Please verify that the waste has been removed from the location
                  </p>
                  <button
                    onClick={handleConfirm}
                    disabled={isConfirming}
                    className="w-full py-3 bg-gradient-to-r from-[#00C896] to-[#00A078] hover:from-[#00E5AB] hover:to-[#00C896] disabled:from-gray-600 disabled:to-gray-700 text-white rounded-[20px] font-semibold transition-all flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(0,200,150,0.3)]"
                  >
                    {isConfirming ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Confirming...
                      </>
                    ) : (
                      <>
                        <CheckCircle size={20} />
                        Confirm Cleanup
                      </>
                    )}
                  </button>
                </GlassCard>
              )}

              {report.citizenConfirmed && (
                <GlassCard className="bg-[#00C896]/10 border-[#00C896]/30">
                  <div className="flex items-center gap-3 text-[#00C896]">
                    <CheckCircle size={24} />
                    <div>
                      <p className="font-semibold">Confirmed by Citizen</p>
                      <p className="text-sm text-white/60">Case Closed Successfully</p>
                    </div>
                  </div>
                </GlassCard>
              )}
            </div>

            {/* Right Column - Report Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header Card */}
              <GlassCard>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">
                      {report.complaintId}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      <PriorityBadge
                        urgency={report.priority.urgency}
                        score={report.priority.score}
                      />
                      <span className="px-3 py-1.5 bg-[#00C896]/20 border border-[#00C896]/50 text-[#00C896] rounded-full text-sm font-semibold">
                        {report.status}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-white/60 text-sm mb-1">Reported On</p>
                    <p className="text-white font-semibold">
                      {new Date(report.reportedAt).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                {/* Classification Details */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-white/60 text-sm mb-1">Waste Type</p>
                      <p className="text-white font-semibold text-lg">
                        {report.classification.type}
                      </p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">Estimated Quantity</p>
                      <p className="text-white font-semibold text-lg">
                        {report.classification.quantity}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-white/60 text-sm mb-1">AI Confidence</p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-white/10 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#00C896] to-[#7DDCBD]"
                            style={{ width: `${report.classification.confidence}%` }}
                          />
                        </div>
                        <span className="text-white font-semibold">
                          {report.classification.confidence}%
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm mb-1">Suggested Vehicle</p>
                      <p className="text-white font-semibold">{report.suggestedVehicle}</p>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3 bg-[#00C896]/5 rounded-[16px] p-4 border border-[#00C896]/20">
                  <MapPin className="text-[#00C896] mt-1" size={20} />
                  <div className="flex-1">
                    <p className="text-white font-semibold mb-1">{report.address}</p>
                    <p className="text-white/60 text-sm mb-2">
                      {report.location.lat.toFixed(6)}, {report.location.lng.toFixed(6)}
                    </p>
                    {currentLocation && (
                      <p className="text-[#7DDCBD] text-xs">
                        Your location: {currentLocation[0].toFixed(4)}, {currentLocation[1].toFixed(4)}
                      </p>
                    )}
                  </div>
                </div>
              </GlassCard>

              {/* Images */}
              <GlassCard>
                <h3 className="text-xl font-bold text-white mb-4">Evidence</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {report.imageUrl && (
                    <div>
                      <p className="text-white/60 text-sm mb-2">Before Cleanup</p>
                      <img
                        src={report.imageUrl}
                        alt="Before"
                        className="w-full h-48 object-cover rounded-[16px] shadow-lg"
                      />
                    </div>
                  )}
                  {report.afterImageUrl && (
                    <div>
                      <p className="text-white/60 text-sm mb-2">After Cleanup</p>
                      <img
                        src={report.afterImageUrl}
                        alt="After"
                        className="w-full h-48 object-cover rounded-[16px] shadow-lg"
                      />
                    </div>
                  )}
                </div>
              </GlassCard>

              {/* Map */}
              <GlassCard>
                <h3 className="text-xl font-bold text-white mb-4">Location Map - Madurai</h3>
                <MapComponent
                  center={[report.location.lat, report.location.lng]}
                  zoom={15}
                  markers={[
                    {
                      id: report.complaintId,
                      position: [report.location.lat, report.location.lng],
                      urgency: report.priority.urgency,
                      title: report.complaintId
                    }
                  ]}
                  height="400px"
                />
              </GlassCard>

              {/* Verification Results */}
              {report.verification && (
                <GlassCard className={report.verification.cleaned ? 'bg-[#00C896]/10 border-[#00C896]/30' : 'bg-yellow-500/10 border-yellow-500/30'}>
                  <h3 className="text-xl font-bold text-white mb-4">AI Verification Results</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Status</span>
                      <span className={`font-semibold ${report.verification.cleaned ? 'text-[#00C896]' : 'text-yellow-400'}`}>
                        {report.verification.cleaned ? '✓ Cleaned' : '⚠ Needs Review'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Confidence</span>
                      <span className="text-white font-semibold">{report.verification.confidence}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Similarity Score</span>
                      <span className="text-white font-semibold">{report.verification.similarityScore}</span>
                    </div>
                    <p className="text-white/70 text-sm pt-3 border-t border-white/10">
                      {report.verification.notes}
                    </p>
                  </div>
                </GlassCard>
              )}

              {/* Assigned Worker */}
              {report.assignedTo && (
                <GlassCard>
                  <h3 className="text-xl font-bold text-white mb-3">Assigned Worker</h3>
                  <div className="space-y-2">
                    <p className="text-white font-semibold">{report.assignedTo.workerName}</p>
                    <p className="text-white/60 text-sm">{report.assignedTo.workerContact}</p>
                  </div>
                </GlassCard>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
