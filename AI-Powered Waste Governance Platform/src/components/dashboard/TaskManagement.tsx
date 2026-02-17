import React, { useEffect, useState } from 'react';
import { Search, Filter, User, Phone, CheckCircle, Loader2, MapPin, Package, X, RefreshCw, ArrowUpDown } from 'lucide-react';
import { GlassCard } from '../shared/GlassCard';
import { PriorityBadge } from '../shared/PriorityBadge';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

export function TaskManagement() {
  const [reports, setReports] = useState<any[]>([]);
  const [filteredReports, setFilteredReports] = useState<any[]>([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterUrgency, setFilterUrgency] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [workerName, setWorkerName] = useState('');
  const [workerContact, setWorkerContact] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  useEffect(() => {
    let filtered = reports;

    if (filterStatus !== 'all') {
      filtered = filtered.filter(r => r.status === filterStatus);
    }

    if (filterUrgency !== 'all') {
      filtered = filtered.filter(r => r.priority.urgency === filterUrgency);
    }

    if (searchTerm) {
      filtered = filtered.filter(r =>
        r.complaintId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.classification.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredReports(filtered);
  }, [reports, filterStatus, filterUrgency, searchTerm]);

  const fetchReports = async () => {
    setLoading(true);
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
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async () => {
    if (!selectedReport || !workerName || !workerContact) {
      alert('Please fill all worker details');
      return;
    }

    setIsAssigning(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/tasks/assign`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            complaintId: selectedReport.complaintId,
            workerName,
            workerContact
          })
        }
      );

      const result = await response.json();
      if (result.success) {
        alert('Task assigned successfully!');
        setAssignModalOpen(false);
        setWorkerName('');
        setWorkerContact('');
        setSelectedReport(null);
        fetchReports();
      } else {
        alert('Error assigning task: ' + result.error);
      }
    } catch (error) {
      console.error('Error assigning task:', error);
      alert('Failed to assign task');
    } finally {
      setIsAssigning(false);
    }
  };

  const handleUpdateStatus = async (complaintId: string, newStatus: string) => {
    setIsUpdating(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/tasks/${complaintId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({ status: newStatus })
        }
      );

      const result = await response.json();
      if (result.success) {
        alert('Status updated successfully!');
        fetchReports();
      } else {
        alert('Error updating status: ' + result.error);
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Task Management</h1>
          <p className="text-[#7DDCBD]">Assign and manage waste cleanup tasks</p>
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

      {/* Filters */}
      <GlassCard>
        <div className="grid md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00C896]" size={18} />
              <input
                type="text"
                placeholder="ID, Type, Location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-[#00C896]/30 rounded-[16px] text-white placeholder-white/40 focus:outline-none focus:border-[#00C896] focus:ring-2 focus:ring-[#00C896]/50"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/10 border border-[#00C896]/30 rounded-[16px] text-white focus:outline-none focus:border-[#00C896] focus:ring-2 focus:ring-[#00C896]/50"
            >
              <option value="all" className="bg-[#0F3D2E]">All Status</option>
              <option value="Reported" className="bg-[#0F3D2E]">Reported</option>
              <option value="Assigned" className="bg-[#0F3D2E]">Assigned</option>
              <option value="In Progress" className="bg-[#0F3D2E]">In Progress</option>
              <option value="Cleaned" className="bg-[#0F3D2E]">Cleaned</option>
              <option value="Closed" className="bg-[#0F3D2E]">Closed</option>
            </select>
          </div>

          {/* Urgency Filter */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Priority</label>
            <select
              value={filterUrgency}
              onChange={(e) => setFilterUrgency(e.target.value)}
              className="w-full px-4 py-2.5 bg-white/10 border border-[#00C896]/30 rounded-[16px] text-white focus:outline-none focus:border-[#00C896] focus:ring-2 focus:ring-[#00C896]/50"
            >
              <option value="all" className="bg-[#0F3D2E]">All Priorities</option>
              <option value="Critical" className="bg-[#0F3D2E]">Critical</option>
              <option value="High" className="bg-[#0F3D2E]">High</option>
              <option value="Medium" className="bg-[#0F3D2E]">Medium</option>
              <option value="Low" className="bg-[#0F3D2E]">Low</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-white/70 text-sm">
            Showing {filteredReports.length} of {reports.length} tasks
          </span>
          {(filterStatus !== 'all' || filterUrgency !== 'all' || searchTerm) && (
            <button
              onClick={() => {
                setFilterStatus('all');
                setFilterUrgency('all');
                setSearchTerm('');
              }}
              className="px-3 py-1 bg-[#00C896]/20 border border-[#00C896]/30 text-[#00C896] rounded-[12px] text-sm font-semibold hover:bg-[#00C896]/30 transition-all"
            >
              Clear Filters
            </button>
          )}
        </div>
      </GlassCard>

      {/* Tasks List */}
      <div className="grid gap-4">
        {loading ? (
          <GlassCard>
            <div className="text-center py-12">
              <Loader2 className="animate-spin text-[#00C896] mx-auto mb-3" size={40} />
              <p className="text-white/60">Loading tasks...</p>
            </div>
          </GlassCard>
        ) : filteredReports.length === 0 ? (
          <GlassCard>
            <div className="text-center py-12">
              <Package className="text-[#00C896]/40 mx-auto mb-3" size={40} />
              <p className="text-white/60">No tasks found</p>
            </div>
          </GlassCard>
        ) : (
          filteredReports.map((report) => (
            <GlassCard key={report.complaintId} hover className="border-[#00C896]/20">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Task Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-white font-bold text-lg mb-1">{report.complaintId}</h3>
                      <div className="flex flex-wrap gap-2">
                        <PriorityBadge urgency={report.priority.urgency} score={report.priority.score} />
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          report.status === 'Closed' ? 'bg-[#00C896]/20 text-[#00C896] border border-[#00C896]/50' :
                          report.status === 'Cleaned' ? 'bg-[#7DDCBD]/20 text-[#7DDCBD] border border-[#7DDCBD]/50' :
                          report.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' :
                          report.status === 'Assigned' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50' :
                          'bg-white/20 text-white border border-white/50'
                        }`}>
                          {report.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Package className="text-[#00C896]" size={16} />
                      <span className="text-white/70">Type:</span>
                      <span className="text-white font-semibold">{report.classification.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="text-[#00C896]" size={16} />
                      <span className="text-white/70">Location:</span>
                      <span className="text-white font-semibold truncate">{report.address}</span>
                    </div>
                  </div>

                  {report.assignedTo && (
                    <div className="flex items-start gap-2 bg-[#00C896]/5 border border-[#00C896]/20 rounded-[12px] p-3">
                      <User className="text-[#00C896] mt-0.5" size={16} />
                      <div className="flex-1">
                        <p className="text-white font-semibold text-sm">{report.assignedTo.workerName}</p>
                        <p className="text-[#7DDCBD] text-xs">{report.assignedTo.workerContact}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex lg:flex-col gap-2">
                  {!report.assignedTo && report.status === 'Reported' && (
                    <button
                      onClick={() => {
                        setSelectedReport(report);
                        setAssignModalOpen(true);
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-[#00C896] to-[#00A078] hover:from-[#00E5AB] hover:to-[#00C896] text-white rounded-[16px] font-semibold transition-all shadow-[0_4px_16px_rgba(0,200,150,0.3)] text-sm whitespace-nowrap"
                    >
                      Assign Task
                    </button>
                  )}

                  {report.status === 'Assigned' && (
                    <button
                      onClick={() => handleUpdateStatus(report.complaintId, 'In Progress')}
                      disabled={isUpdating}
                      className="px-4 py-2 bg-blue-500/20 border border-blue-500/50 hover:bg-blue-500/30 text-blue-400 rounded-[16px] font-semibold transition-all text-sm whitespace-nowrap"
                    >
                      Start Work
                    </button>
                  )}

                  {report.status === 'In Progress' && (
                    <button
                      onClick={() => window.location.hash = `verify/${report.complaintId}`}
                      className="px-4 py-2 bg-[#7DDCBD]/20 border border-[#7DDCBD]/50 hover:bg-[#7DDCBD]/30 text-[#7DDCBD] rounded-[16px] font-semibold transition-all text-sm whitespace-nowrap"
                    >
                      Verify Cleanup
                    </button>
                  )}
                </div>
              </div>
            </GlassCard>
          ))
        )}
      </div>

      {/* Assignment Modal */}
      {assignModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <GlassCard className="max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Assign Task</h2>
              <button
                onClick={() => {
                  setAssignModalOpen(false);
                  setSelectedReport(null);
                  setWorkerName('');
                  setWorkerContact('');
                }}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {selectedReport && (
              <div className="space-y-4">
                <div className="bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] p-4">
                  <p className="text-white/70 text-sm mb-1">Task ID</p>
                  <p className="text-white font-mono font-semibold">{selectedReport.complaintId}</p>
                  <p className="text-white/70 text-sm mt-2 mb-1">Type</p>
                  <p className="text-white font-semibold">{selectedReport.classification.type}</p>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Worker Name</label>
                  <input
                    type="text"
                    value={workerName}
                    onChange={(e) => setWorkerName(e.target.value)}
                    placeholder="Enter worker name"
                    className="w-full px-4 py-3 bg-white/10 border border-[#00C896]/30 rounded-[16px] text-white placeholder-white/40 focus:outline-none focus:border-[#00C896] focus:ring-2 focus:ring-[#00C896]/50"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Worker Contact</label>
                  <input
                    type="tel"
                    value={workerContact}
                    onChange={(e) => setWorkerContact(e.target.value)}
                    placeholder="Enter contact number"
                    className="w-full px-4 py-3 bg-white/10 border border-[#00C896]/30 rounded-[16px] text-white placeholder-white/40 focus:outline-none focus:border-[#00C896] focus:ring-2 focus:ring-[#00C896]/50"
                  />
                </div>

                <button
                  onClick={handleAssign}
                  disabled={isAssigning || !workerName || !workerContact}
                  className="w-full py-3 bg-gradient-to-r from-[#00C896] to-[#00A078] hover:from-[#00E5AB] hover:to-[#00C896] disabled:from-gray-600 disabled:to-gray-700 text-white rounded-[20px] font-bold transition-all shadow-[0_8px_24px_rgba(0,200,150,0.3)] flex items-center justify-center gap-2"
                >
                  {isAssigning ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Assigning...
                    </>
                  ) : (
                    <>
                      <CheckCircle size={20} />
                      Assign Task
                    </>
                  )}
                </button>
              </div>
            )}
          </GlassCard>
        </div>
      )}
    </div>
  );
}
