import React, { useEffect, useState, useRef } from 'react';
import { Upload, Loader2, CheckCircle, XCircle, Camera, Sparkles, RefreshCw } from 'lucide-react';
import { GlassCard } from '../shared/GlassCard';
import { ImageCompareSlider } from '../shared/ImageCompareSlider';
import { PriorityBadge } from '../shared/PriorityBadge';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

interface VerificationProps {
  complaintId?: string;
}

export function Verification({ complaintId }: VerificationProps) {
  const [reports, setReports] = useState<any[]>([]);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [afterImage, setAfterImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    if (complaintId) {
      fetchSpecificReport(complaintId);
    }
  }, [complaintId]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/reports?status=In Progress`,
        {
          headers: { Authorization: `Bearer ${publicAnonKey}` }
        }
      );
      const result = await response.json();
      if (result.success) {
        setReports(result.data);
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSpecificReport = async (id: string) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/reports/${id}`,
        {
          headers: { Authorization: `Bearer ${publicAnonKey}` }
        }
      );
      const result = await response.json();
      if (result.success) {
        setSelectedReport(result.data);
      }
    } catch (error) {
      console.error('Error fetching report:', error);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setAfterImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitVerification = async () => {
    if (!selectedReport || !afterImage) {
      alert('Please upload after cleanup image');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/tasks/${selectedReport.complaintId}/verify`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            afterImageData: afterImage
          })
        }
      );

      const result = await response.json();

      if (result.success) {
        alert('Verification complete! AI analysis successful.');
        setSelectedReport(result.data);
        setAfterImage(null);
        fetchReports();
      } else {
        alert('Error submitting verification: ' + result.error);
      }
    } catch (error) {
      console.error('Error submitting verification:', error);
      alert('Failed to submit verification');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">AI Verification</h1>
          <p className="text-[#7DDCBD]">Automated cleanup verification using computer vision</p>
        </div>
        <button 
          onClick={fetchReports}
          disabled={loading}
          className="px-6 py-3 bg-gradient-to-r from-[#00C896] to-[#00A078] hover:from-[#00E5AB] hover:to-[#00C896] text-white rounded-[20px] font-semibold transition-all shadow-[0_8px_24px_rgba(0,200,150,0.3)] flex items-center gap-2 disabled:opacity-50"
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {!selectedReport ? (
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {loading ? (
            <GlassCard className="col-span-full">
              <div className="text-center py-12">
                <Loader2 className="animate-spin text-[#00C896] mx-auto mb-3" size={40} />
                <p className="text-white/60">Loading tasks...</p>
              </div>
            </GlassCard>
          ) : reports.length === 0 ? (
            <GlassCard className="col-span-full">
              <div className="text-center py-12">
                <CheckCircle className="text-[#00C896] mx-auto mb-3" size={40} />
                <p className="text-white font-semibold mb-1">No tasks pending verification</p>
                <p className="text-white/60 text-sm">All tasks are up to date!</p>
              </div>
            </GlassCard>
          ) : (
            reports.map((report) => (
              <GlassCard
                key={report.complaintId}
                hover
                className="cursor-pointer border-[#00C896]/20"
                onClick={() => setSelectedReport(report)}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-white font-bold">{report.complaintId}</p>
                      <p className="text-white/60 text-sm">{report.classification.type}</p>
                    </div>
                    <PriorityBadge
                      urgency={report.priority.urgency}
                      score={report.priority.score}
                    />
                  </div>

                  {report.imageUrl && (
                    <img
                      src={report.imageUrl}
                      alt="Before"
                      className="w-full h-32 object-cover rounded-[12px]"
                    />
                  )}

                  <button className="w-full py-2 bg-[#00C896]/20 border border-[#00C896]/50 hover:bg-[#00C896]/30 text-[#00C896] rounded-[16px] font-semibold transition-all text-sm">
                    Select for Verification
                  </button>
                </div>
              </GlassCard>
            ))
          )}
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left: Task Details */}
          <div className="space-y-6">
            <GlassCard>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Task Details</h2>
                <button
                  onClick={() => {
                    setSelectedReport(null);
                    setAfterImage(null);
                  }}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-[#00C896]/30 text-white rounded-[16px] font-semibold transition-all text-sm"
                >
                  Back to List
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-white/60 text-sm mb-1">Complaint ID</p>
                  <p className="text-[#00C896] font-mono font-bold text-lg">{selectedReport.complaintId}</p>
                </div>

                <div>
                  <p className="text-white/60 text-sm mb-2">Priority</p>
                  <PriorityBadge
                    urgency={selectedReport.priority.urgency}
                    score={selectedReport.priority.score}
                  />
                </div>

                <div>
                  <p className="text-white/60 text-sm mb-1">Waste Type</p>
                  <p className="text-white font-semibold">{selectedReport.classification.type}</p>
                </div>

                <div>
                  <p className="text-white/60 text-sm mb-1">Quantity</p>
                  <p className="text-white font-semibold">{selectedReport.classification.quantity}</p>
                </div>

                <div>
                  <p className="text-white/60 text-sm mb-1">Location</p>
                  <p className="text-white">{selectedReport.address}</p>
                </div>

                {selectedReport.assignedTo && (
                  <div className="bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] p-3">
                    <p className="text-white/60 text-sm mb-1">Assigned Worker</p>
                    <p className="text-white font-semibold">{selectedReport.assignedTo.workerName}</p>
                    <p className="text-[#7DDCBD] text-sm">{selectedReport.assignedTo.workerContact}</p>
                  </div>
                )}
              </div>
            </GlassCard>

            {/* Before Image */}
            <GlassCard>
              <h3 className="text-xl font-bold text-white mb-3">Before Cleanup</h3>
              {selectedReport.imageUrl ? (
                <img
                  src={selectedReport.imageUrl}
                  alt="Before cleanup"
                  className="w-full h-64 object-cover rounded-[16px] shadow-lg"
                />
              ) : (
                <div className="w-full h-64 bg-white/5 rounded-[16px] flex items-center justify-center">
                  <p className="text-white/60">No image available</p>
                </div>
              )}
            </GlassCard>
          </div>

          {/* Right: Upload & Verification */}
          <div className="space-y-6">
            {!selectedReport.verification ? (
              <>
                <GlassCard className="bg-gradient-to-br from-[#00C896]/10 to-[#0F3D2E]/10 border-[#00C896]/30">
                  <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="text-[#00C896]" size={24} />
                    Upload After-Cleanup Image
                  </h3>

                  {!afterImage ? (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-[#00C896]/50 rounded-[20px] p-12 text-center cursor-pointer transition-all hover:border-[#00C896] hover:bg-[#00C896]/5 hover:shadow-[0_8px_32px_rgba(0,200,150,0.15)]"
                    >
                      <Camera className="mx-auto text-[#00C896]/60 mb-4" size={48} />
                      <p className="text-white/70 mb-2">Click to upload cleaned area photo</p>
                      <p className="text-white/50 text-sm">PNG, JPG up to 10MB</p>
                    </div>
                  ) : (
                    <div className="relative">
                      <img
                        src={afterImage}
                        alt="After cleanup"
                        className="w-full h-64 object-cover rounded-[20px] shadow-lg"
                      />
                      <button
                        onClick={() => setAfterImage(null)}
                        className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-[16px] font-semibold transition-colors shadow-lg"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                  />

                  {afterImage && (
                    <button
                      onClick={handleSubmitVerification}
                      disabled={isSubmitting}
                      className="w-full mt-4 py-4 bg-gradient-to-r from-[#00C896] to-[#00A078] hover:from-[#00E5AB] hover:to-[#00C896] disabled:from-gray-600 disabled:to-gray-700 text-white rounded-[20px] font-bold text-lg transition-all shadow-[0_8px_32px_rgba(0,200,150,0.3)] flex items-center justify-center gap-3"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin" size={24} />
                          Processing with AI...
                        </>
                      ) : (
                        <>
                          <Sparkles size={24} />
                          Verify Cleanup
                        </>
                      )}
                    </button>
                  )}
                </GlassCard>

                {afterImage && selectedReport.imageUrl && (
                  <GlassCard>
                    <h3 className="text-xl font-bold text-white mb-4">Before/After Comparison</h3>
                    <ImageCompareSlider
                      beforeImage={selectedReport.imageUrl}
                      afterImage={afterImage}
                    />
                  </GlassCard>
                )}
              </>
            ) : (
              <GlassCard className={selectedReport.verification.cleaned ? 'bg-[#00C896]/10 border-[#00C896]/30' : 'bg-yellow-500/10 border-yellow-500/30'}>
                <div className="text-center mb-6">
                  {selectedReport.verification.cleaned ? (
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#00C896] to-[#00A078] rounded-full flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(0,200,150,0.4)]">
                      <CheckCircle size={48} className="text-white" />
                    </div>
                  ) : (
                    <div className="w-20 h-20 mx-auto bg-yellow-500/20 border-4 border-yellow-500/50 rounded-full flex items-center justify-center mb-4">
                      <XCircle size={48} className="text-yellow-400" />
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {selectedReport.verification.cleaned ? 'Verification Successful!' : 'Needs Review'}
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] p-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-white/70">AI Confidence</span>
                      <span className="text-white font-bold">{selectedReport.verification.confidence}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#00C896] to-[#7DDCBD]"
                        style={{ width: `${selectedReport.verification.confidence}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] p-4">
                    <p className="text-white/70 text-sm mb-1">Similarity Score</p>
                    <p className="text-white font-bold text-lg">{selectedReport.verification.similarityScore}</p>
                  </div>

                  <div className="bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] p-4">
                    <p className="text-white/70 text-sm mb-2">AI Analysis</p>
                    <p className="text-white text-sm">{selectedReport.verification.notes}</p>
                  </div>

                  {selectedReport.afterImageUrl && (
                    <div>
                      <p className="text-white/70 text-sm mb-2">After Cleanup</p>
                      <img
                        src={selectedReport.afterImageUrl}
                        alt="After"
                        className="w-full h-48 object-cover rounded-[16px] shadow-lg"
                      />
                    </div>
                  )}
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
