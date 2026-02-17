import React, { useEffect, useState } from 'react';
import { MapPin, Filter, Layers, Navigation } from 'lucide-react';
import { GlassCard } from '../shared/GlassCard';
import { MapComponent } from '../shared/MapComponent';
import { PriorityBadge } from '../shared/PriorityBadge';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

export function MapView() {
  const [reports, setReports] = useState<any[]>([]);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [filterUrgency, setFilterUrgency] = useState('all');
  const [mapCenter, setMapCenter] = useState<[number, number]>([9.9252, 78.1198]); // Madurai

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/reports`,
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
    }
  };

  const filteredReports = filterUrgency === 'all'
    ? reports
    : reports.filter(r => r.priority.urgency === filterUrgency);

  const markers = filteredReports.map(report => ({
    id: report.complaintId,
    position: [report.location.lat, report.location.lng] as [number, number],
    urgency: report.priority.urgency,
    title: report.complaintId,
    onClick: () => setSelectedReport(report)
  }));

  const urgencyCount = {
    Critical: reports.filter(r => r.priority.urgency === 'Critical').length,
    High: reports.filter(r => r.priority.urgency === 'High').length,
    Medium: reports.filter(r => r.priority.urgency === 'Medium').length,
    Low: reports.filter(r => r.priority.urgency === 'Low').length
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Live Map View</h1>
          <p className="text-[#7DDCBD]">Real-time waste incident locations in Madurai</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Map */}
        <div className="lg:col-span-3">
          <GlassCard className="p-0 overflow-hidden">
            <div className="p-4 border-b border-[#00C896]/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <MapPin className="text-[#00C896]" size={24} />
                  Madurai City Map
                </h2>
                <select
                  value={filterUrgency}
                  onChange={(e) => setFilterUrgency(e.target.value)}
                  className="px-4 py-2 bg-white/10 border border-[#00C896]/30 rounded-[16px] text-white text-sm focus:outline-none focus:border-[#00C896] focus:ring-2 focus:ring-[#00C896]/50"
                >
                  <option value="all" className="bg-[#0F3D2E]">All Priorities</option>
                  <option value="Critical" className="bg-[#0F3D2E]">Critical</option>
                  <option value="High" className="bg-[#0F3D2E]">High</option>
                  <option value="Medium" className="bg-[#0F3D2E]">Medium</option>
                  <option value="Low" className="bg-[#0F3D2E]">Low</option>
                </select>
              </div>
            </div>
            <MapComponent
              center={mapCenter}
              zoom={13}
              markers={markers}
              height="600px"
            />
          </GlassCard>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          {/* Legend */}
          <GlassCard>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Layers className="text-[#00C896]" size={20} />
              Priority Legend
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_12px_rgba(239,68,68,0.5)]" />
                  <span className="text-white text-sm">Critical</span>
                </div>
                <span className="text-white/70 text-sm font-semibold">{urgencyCount.Critical}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-500 rounded-full shadow-[0_0_12px_rgba(249,115,22,0.5)]" />
                  <span className="text-white text-sm">High</span>
                </div>
                <span className="text-white/70 text-sm font-semibold">{urgencyCount.High}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full shadow-[0_0_12px_rgba(234,179,8,0.5)]" />
                  <span className="text-white text-sm">Medium</span>
                </div>
                <span className="text-white/70 text-sm font-semibold">{urgencyCount.Medium}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full shadow-[0_0_12px_rgba(34,197,94,0.5)]" />
                  <span className="text-white text-sm">Low</span>
                </div>
                <span className="text-white/70 text-sm font-semibold">{urgencyCount.Low}</span>
              </div>
            </div>
          </GlassCard>

          {/* Selected Report Details */}
          {selectedReport && (
            <GlassCard className="border-[#00C896]/30">
              <h3 className="text-lg font-bold text-white mb-4">Report Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-white/60 text-xs mb-1">Complaint ID</p>
                  <p className="text-[#00C896] font-mono text-sm font-semibold">{selectedReport.complaintId}</p>
                </div>
                
                <div>
                  <p className="text-white/60 text-xs mb-1">Priority</p>
                  <PriorityBadge
                    urgency={selectedReport.priority.urgency}
                    score={selectedReport.priority.score}
                  />
                </div>

                <div>
                  <p className="text-white/60 text-xs mb-1">Status</p>
                  <p className="text-white font-semibold text-sm">{selectedReport.status}</p>
                </div>

                <div>
                  <p className="text-white/60 text-xs mb-1">Waste Type</p>
                  <p className="text-white font-semibold text-sm">{selectedReport.classification.type}</p>
                </div>

                <div>
                  <p className="text-white/60 text-xs mb-1">Location</p>
                  <p className="text-white text-sm">{selectedReport.address}</p>
                </div>

                {selectedReport.imageUrl && (
                  <div>
                    <p className="text-white/60 text-xs mb-2">Image</p>
                    <img
                      src={selectedReport.imageUrl}
                      alt="Waste"
                      className="w-full h-32 object-cover rounded-[12px]"
                    />
                  </div>
                )}

                <button
                  onClick={() => {
                    setMapCenter([selectedReport.location.lat, selectedReport.location.lng]);
                  }}
                  className="w-full px-4 py-2 bg-[#00C896]/20 border border-[#00C896]/50 hover:bg-[#00C896]/30 text-[#00C896] rounded-[16px] font-semibold transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Navigation size={16} />
                  Center on Map
                </button>
              </div>
            </GlassCard>
          )}

          {/* Statistics */}
          <GlassCard className="bg-gradient-to-br from-[#00C896]/10 to-[#0F3D2E]/10 border-[#00C896]/30">
            <h3 className="text-lg font-bold text-white mb-4">Map Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-white/70 text-sm">Total Markers</span>
                <span className="text-white font-bold">{filteredReports.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70 text-sm">Active Area</span>
                <span className="text-white font-bold">Madurai</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70 text-sm">Coverage</span>
                <span className="text-[#00C896] font-bold">100%</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
