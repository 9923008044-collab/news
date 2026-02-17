import React, { useEffect, useState } from 'react';
import { FileText, Clock, TrendingUp, CheckCircle2, AlertTriangle, Activity, Sparkles, MapPin, Users } from 'lucide-react';
import { GlassCard } from '../shared/GlassCard';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function Overview() {
  const [stats, setStats] = useState<any>(null);
  const [predictions, setPredictions] = useState<string[]>([]);
  const [recentReports, setRecentReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    await Promise.all([
      fetchStats(),
      fetchPredictions(),
      fetchRecentReports()
    ]);
    setLoading(false);
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/analytics/stats`,
        {
          headers: { Authorization: `Bearer ${publicAnonKey}` }
        }
      );
      const result = await response.json();
      if (result.success) {
        setStats(result.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchPredictions = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/analytics/predictions`,
        {
          headers: { Authorization: `Bearer ${publicAnonKey}` }
        }
      );
      const result = await response.json();
      if (result.success) {
        setPredictions(result.data);
      }
    } catch (error) {
      console.error('Error fetching predictions:', error);
    }
  };

  const fetchRecentReports = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/reports`,
        {
          headers: { Authorization: `Bearer ${publicAnonKey}` }
        }
      );
      const result = await response.json();
      if (result.success) {
        setRecentReports(result.data.slice(0, 5));
      }
    } catch (error) {
      console.error('Error fetching recent reports:', error);
    }
  };

  const statCards = [
    {
      title: 'Total Reports',
      value: stats?.totalReports || 0,
      icon: FileText,
      color: 'from-[#00C896] to-[#00A078]',
      bgColor: 'bg-[#00C896]/20',
      borderColor: 'border-[#00C896]/50',
      textColor: 'text-[#00C896]'
    },
    {
      title: 'Pending Tasks',
      value: stats?.pending || 0,
      icon: Clock,
      color: 'from-[#7DDCBD] to-[#00C896]',
      bgColor: 'bg-[#7DDCBD]/20',
      borderColor: 'border-[#7DDCBD]/50',
      textColor: 'text-[#7DDCBD]'
    },
    {
      title: 'High Priority',
      value: stats?.highPriority || 0,
      icon: AlertTriangle,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/20',
      borderColor: 'border-orange-500/50',
      textColor: 'text-orange-400'
    },
    {
      title: 'Resolved',
      value: stats?.resolved || 0,
      icon: CheckCircle2,
      color: 'from-[#00C896] to-[#7DDCBD]',
      bgColor: 'bg-[#00C896]/20',
      borderColor: 'border-[#00C896]/50',
      textColor: 'text-[#00C896]'
    }
  ];

  const statusDistribution = [
    { name: 'Pending', value: stats?.pending || 0, color: '#7DDCBD' },
    { name: 'In Progress', value: stats?.inProgress || 0, color: '#00C896' },
    { name: 'Resolved', value: stats?.resolved || 0, color: '#0F3D2E' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Dashboard Overview</h1>
          <p className="text-[#7DDCBD]">Real-time municipal waste management insights</p>
        </div>
        <button 
          onClick={fetchData}
          className="px-6 py-3 bg-gradient-to-r from-[#00C896] to-[#00A078] hover:from-[#00E5AB] hover:to-[#00C896] text-white rounded-[20px] font-semibold transition-all shadow-[0_8px_24px_rgba(0,200,150,0.3)] flex items-center gap-2"
        >
          <Activity size={18} />
          Refresh Data
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={index} hover className={`${stat.borderColor} border transition-all`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-white/70 text-sm mb-2">{stat.title}</p>
                  <p className="text-3xl lg:text-4xl font-bold text-white mb-1">
                    {loading ? '...' : stat.value}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-[16px] bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
              <div className={`mt-3 pt-3 border-t ${stat.borderColor}`}>
                <p className={`text-xs ${stat.textColor} font-semibold`}>
                  {stat.title === 'Resolved' && '✓ Completed'}
                  {stat.title === 'Pending Tasks' && '⏱ Awaiting Action'}
                  {stat.title === 'High Priority' && '⚠ Urgent Attention'}
                  {stat.title === 'Total Reports' && '📊 All Time'}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Status Distribution Chart */}
        <GlassCard>
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="text-[#00C896]" size={24} />
            Status Distribution
          </h2>
          <div className="h-64">
            {stats && (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0F3D2E', border: '1px solid #00C896', borderRadius: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </GlassCard>

        {/* AI Predictions */}
        <GlassCard className="bg-gradient-to-br from-[#00C896]/10 to-[#0F3D2E]/10 border-[#00C896]/30">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles className="text-[#00C896]" size={24} />
            AI Hotspot Predictions
          </h2>
          <div className="space-y-3">
            {predictions.length > 0 ? (
              predictions.map((prediction, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] hover:bg-[#00C896]/10 transition-all"
                >
                  <MapPin className="text-[#00C896] mt-0.5" size={18} />
                  <p className="text-white/80 text-sm flex-1">{prediction}</p>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Sparkles className="text-[#00C896]/40 mx-auto mb-3" size={32} />
                <p className="text-white/60">AI analyzing waste patterns...</p>
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      {/* Recent Reports */}
      <GlassCard>
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Activity className="text-[#00C896]" size={24} />
          Recent Reports
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#00C896]/20">
                <th className="text-left text-white/70 font-semibold pb-3 px-2">ID</th>
                <th className="text-left text-white/70 font-semibold pb-3 px-2">Type</th>
                <th className="text-left text-white/70 font-semibold pb-3 px-2">Priority</th>
                <th className="text-left text-white/70 font-semibold pb-3 px-2">Status</th>
                <th className="text-left text-white/70 font-semibold pb-3 px-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentReports.length > 0 ? (
                recentReports.map((report, index) => (
                  <tr key={index} className="border-b border-white/5 hover:bg-[#00C896]/5 transition-colors">
                    <td className="py-3 px-2">
                      <span className="text-[#00C896] font-mono text-sm">{report.complaintId}</span>
                    </td>
                    <td className="py-3 px-2">
                      <span className="text-white text-sm">{report.classification.type}</span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        report.priority.urgency === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/50' :
                        report.priority.urgency === 'High' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50' :
                        report.priority.urgency === 'Medium' ? 'bg-[#7DDCBD]/20 text-[#7DDCBD] border border-[#7DDCBD]/50' :
                        'bg-[#00C896]/20 text-[#00C896] border border-[#00C896]/50'
                      }`}>
                        {report.priority.urgency}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span className="text-white/80 text-sm">{report.status}</span>
                    </td>
                    <td className="py-3 px-2">
                      <span className="text-white/60 text-sm">
                        {new Date(report.reportedAt).toLocaleDateString()}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-white/60">
                    No reports available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* System Health */}
      <div className="grid md:grid-cols-3 gap-4">
        <GlassCard className="border-[#00C896]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00C896]/20 rounded-full flex items-center justify-center">
              <Activity className="text-[#00C896]" size={20} />
            </div>
            <div>
              <p className="text-white/60 text-sm">AI Engine</p>
              <p className="text-white font-semibold">Operational</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="border-[#00C896]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00C896]/20 rounded-full flex items-center justify-center">
              <Users className="text-[#00C896]" size={20} />
            </div>
            <div>
              <p className="text-white/60 text-sm">Active Workers</p>
              <p className="text-white font-semibold">{stats?.pending ? Math.min(stats.pending, 12) : 0}</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="border-[#00C896]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00C896]/20 rounded-full flex items-center justify-center">
              <CheckCircle2 className="text-[#00C896]" size={20} />
            </div>
            <div>
              <p className="text-white/60 text-sm">Success Rate</p>
              <p className="text-white font-semibold">
                {stats ? Math.round((stats.resolved / Math.max(stats.totalReports, 1)) * 100) : 0}%
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
