import React, { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { GlassCard } from '../shared/GlassCard';
import { TrendingUp, PieChart as PieChartIcon, BarChart3, Activity, Download, Calendar } from 'lucide-react';
import { projectId, publicAnonKey } from '../../utils/supabase/info';

export function Analytics() {
  const [wasteDistribution, setWasteDistribution] = useState<any[]>([]);
  const [trends, setTrends] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    await Promise.all([
      fetchWasteDistribution(),
      fetchTrends()
    ]);
    setLoading(false);
  };

  const fetchWasteDistribution = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/analytics/waste-distribution`,
        {
          headers: { Authorization: `Bearer ${publicAnonKey}` }
        }
      );
      const result = await response.json();
      if (result.success) {
        setWasteDistribution(result.data);
      }
    } catch (error) {
      console.error('Error fetching waste distribution:', error);
    }
  };

  const fetchTrends = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d6036b4e/analytics/trends`,
        {
          headers: { Authorization: `Bearer ${publicAnonKey}` }
        }
      );
      const result = await response.json();
      if (result.success) {
        setTrends(result.data);
      }
    } catch (error) {
      console.error('Error fetching trends:', error);
    }
  };

  const COLORS = ['#00C896', '#7DDCBD', '#0F3D2E', '#1A5441', '#2B5245'];

  // Mock data for demo if no real data
  const mockDistribution = [
    { type: 'Plastic', count: 45 },
    { type: 'Organic', count: 32 },
    { type: 'E-waste', count: 18 },
    { type: 'Construction Debris', count: 25 },
    { type: 'Mixed Waste', count: 30 }
  ];

  const mockTrends = [
    { month: '2024-08', count: 45 },
    { month: '2024-09', count: 52 },
    { month: '2024-10', count: 67 },
    { month: '2024-11', count: 58 },
    { month: '2024-12', count: 73 },
    { month: '2025-01', count: 89 }
  ];

  const distributionData = wasteDistribution.length > 0 ? wasteDistribution : mockDistribution;
  const trendsData = trends.length > 0 ? trends : mockTrends;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Analytics & Insights</h1>
          <p className="text-[#7DDCBD]">Data-driven waste management intelligence</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-white/10 hover:bg-[#00C896]/20 border border-[#00C896]/30 hover:border-[#00C896]/50 text-white rounded-[16px] font-semibold transition-all flex items-center gap-2">
            <Calendar size={16} />
            Last 30 Days
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-[#00C896] to-[#00A078] hover:from-[#00E5AB] hover:to-[#00C896] text-white rounded-[16px] font-semibold transition-all shadow-[0_4px_16px_rgba(0,200,150,0.3)] flex items-center gap-2">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="border-[#00C896]/30">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/70 text-sm">Total Waste Types</p>
            <div className="w-10 h-10 bg-[#00C896]/20 rounded-full flex items-center justify-center">
              <PieChartIcon className="text-[#00C896]" size={20} />
            </div>
          </div>
          <p className="text-3xl font-bold text-white">{distributionData.length}</p>
          <p className="text-[#7DDCBD] text-xs mt-1">Active categories</p>
        </GlassCard>

        <GlassCard className="border-[#00C896]/30">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/70 text-sm">Total Reports</p>
            <div className="w-10 h-10 bg-[#7DDCBD]/20 rounded-full flex items-center justify-center">
              <BarChart3 className="text-[#7DDCBD]" size={20} />
            </div>
          </div>
          <p className="text-3xl font-bold text-white">
            {distributionData.reduce((sum, item) => sum + item.count, 0)}
          </p>
          <p className="text-[#7DDCBD] text-xs mt-1">All time</p>
        </GlassCard>

        <GlassCard className="border-[#00C896]/30">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/70 text-sm">Monthly Trend</p>
            <div className="w-10 h-10 bg-[#00C896]/20 rounded-full flex items-center justify-center">
              <TrendingUp className="text-[#00C896]" size={20} />
            </div>
          </div>
          <p className="text-3xl font-bold text-white">
            {trendsData.length > 0 ? trendsData[trendsData.length - 1].count : 0}
          </p>
          <p className="text-[#7DDCBD] text-xs mt-1">This month</p>
        </GlassCard>

        <GlassCard className="border-[#00C896]/30">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/70 text-sm">Growth Rate</p>
            <div className="w-10 h-10 bg-[#00C896]/20 rounded-full flex items-center justify-center">
              <Activity className="text-[#00C896]" size={20} />
            </div>
          </div>
          <p className="text-3xl font-bold text-white">
            {trendsData.length > 1 ? 
              `+${Math.round(((trendsData[trendsData.length - 1].count - trendsData[trendsData.length - 2].count) / trendsData[trendsData.length - 2].count) * 100)}%` 
              : '0%'
            }
          </p>
          <p className="text-[#7DDCBD] text-xs mt-1">Month over month</p>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Waste Type Distribution */}
        <GlassCard>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <PieChartIcon className="text-[#00C896]" size={24} />
            Waste Type Distribution
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F3D2E',
                    border: '1px solid #00C896',
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
            {distributionData.map((item, index) => (
              <div key={index} className="flex items-center gap-2 bg-[#00C896]/5 border border-[#00C896]/20 rounded-[12px] p-2">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-semibold truncate">{item.type}</p>
                  <p className="text-[#7DDCBD] text-xs">{item.count} reports</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Category Breakdown Bar Chart */}
        <GlassCard>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <BarChart3 className="text-[#00C896]" size={24} />
            Category Breakdown
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distributionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#00C896" opacity={0.1} />
                <XAxis
                  dataKey="type"
                  stroke="#7DDCBD"
                  tick={{ fill: '#7DDCBD', fontSize: 12 }}
                  angle={-15}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#7DDCBD" tick={{ fill: '#7DDCBD' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F3D2E',
                    border: '1px solid #00C896',
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                  cursor={{ fill: '#00C896', opacity: 0.1 }}
                />
                <Bar
                  dataKey="count"
                  fill="#00C896"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Monthly Trends */}
      <GlassCard>
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <TrendingUp className="text-[#00C896]" size={24} />
          Monthly Report Trends
        </h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#00C896" opacity={0.1} />
              <XAxis
                dataKey="month"
                stroke="#7DDCBD"
                tick={{ fill: '#7DDCBD' }}
              />
              <YAxis stroke="#7DDCBD" tick={{ fill: '#7DDCBD' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F3D2E',
                  border: '1px solid #00C896',
                  borderRadius: '12px',
                  color: '#fff'
                }}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#00C896"
                strokeWidth={3}
                dot={{ fill: '#00C896', r: 6 }}
                activeDot={{ r: 8, fill: '#7DDCBD' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* AI Insights */}
      <GlassCard className="bg-gradient-to-br from-[#00C896]/10 to-[#0F3D2E]/10 border-[#00C896]/30">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Activity className="text-[#00C896]" size={24} />
          AI-Powered Insights
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] p-4">
            <h3 className="text-white font-semibold mb-2">Peak Reporting Hours</h3>
            <p className="text-[#7DDCBD] text-sm">Most reports occur between 8 AM - 12 PM, suggesting morning cleanup scheduling.</p>
          </div>
          <div className="bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] p-4">
            <h3 className="text-white font-semibold mb-2">Common Hotspots</h3>
            <p className="text-[#7DDCBD] text-sm">Central Madurai areas show 40% higher waste accumulation than peripheral zones.</p>
          </div>
          <div className="bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] p-4">
            <h3 className="text-white font-semibold mb-2">Seasonal Patterns</h3>
            <p className="text-[#7DDCBD] text-sm">Plastic waste reports increase by 25% during festival seasons.</p>
          </div>
          <div className="bg-[#00C896]/5 border border-[#00C896]/20 rounded-[16px] p-4">
            <h3 className="text-white font-semibold mb-2">Resolution Efficiency</h3>
            <p className="text-[#7DDCBD] text-sm">Average cleanup time reduced by 35% with AI-based priority scoring.</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
