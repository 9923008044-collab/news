import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Map, BarChart3, CheckSquare, Users, Sparkles, Home } from 'lucide-react';
import { ReportForm } from './components/citizen/ReportForm';
import { TrackStatus } from './components/citizen/TrackStatus';
import { Overview } from './components/dashboard/Overview';
import { TaskManagement } from './components/dashboard/TaskManagement';
import { MapView } from './components/dashboard/MapView';
import { Analytics } from './components/dashboard/Analytics';
import { Verification } from './components/dashboard/Verification';
import { GlassCard } from './components/shared/GlassCard';
import { Logo } from './components/shared/Logo';

type View = 'home' | 'citizen-report' | 'citizen-track' | 'dashboard' | 'tasks' | 'map' | 'analytics' | 'verification';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [dashboardTab, setDashboardTab] = useState<'overview' | 'tasks' | 'map' | 'analytics' | 'verification'>('overview');
  const [complaintId, setComplaintId] = useState<string | undefined>();

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash.startsWith('verify/')) {
        const id = hash.split('/')[1];
        setComplaintId(id);
        setCurrentView('dashboard');
        setDashboardTab('verification');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleReportSubmitted = (id: string) => {
    setComplaintId(id);
    setCurrentView('citizen-track');
  };

  // Home Page
  if (currentView === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0F3D2E] via-[#1A5441] to-[#0A2B1F] p-4">
        <div className="max-w-7xl mx-auto py-16">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <Logo size="lg" />
            </div>
            
            <div className="inline-block mb-6">
              <div className="flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-xl border border-[#00C896]/30 rounded-full shadow-[0_0_30px_rgba(0,200,150,0.15)]">
                <Sparkles className="text-[#00C896]" size={24} />
                <span className="text-white font-semibold">AI-Powered Civic Intelligence Platform</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Smart Waste
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00C896] via-[#7DDCBD] to-[#00C896]">
                Governance System
              </span>
            </h1>

            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-12">
              Transform passive complaints into actionable intelligence with full lifecycle accountability.
              <br />
              <span className="text-[#7DDCBD]">
                Real-time tracking • AI classification • Automated verification
              </span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-6 justify-center">
              <button
                onClick={() => setCurrentView('citizen-report')}
                className="group px-8 py-4 bg-gradient-to-r from-[#00C896] to-[#0F3D2E] hover:from-[#00E5AB] hover:to-[#1A5441] text-white rounded-[20px] font-bold text-lg transition-all shadow-[0_8px_32px_rgba(0,200,150,0.3)] hover:shadow-[0_12px_48px_rgba(0,200,150,0.5)] transform hover:scale-105"
              >
                <span className="flex items-center gap-3">
                  <Users size={24} />
                  Citizen Portal
                  <span className="text-sm opacity-80">→</span>
                </span>
              </button>

              <button
                onClick={() => setCurrentView('dashboard')}
                className="group px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-xl border-2 border-[#00C896]/40 hover:border-[#00C896]/60 text-white rounded-[20px] font-bold text-lg transition-all transform hover:scale-105 shadow-[0_8px_32px_rgba(0,200,150,0.15)]"
              >
                <span className="flex items-center gap-3">
                  <LayoutDashboard size={24} />
                  Municipal Dashboard
                  <span className="text-sm opacity-80">→</span>
                </span>
              </button>
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <GlassCard hover className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#00C896] to-[#00A078] rounded-[20px] flex items-center justify-center shadow-[0_8px_24px_rgba(0,200,150,0.3)]">
                <Sparkles className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">AI Classification</h3>
              <p className="text-white/70 text-sm">
                Automatic waste type detection and severity estimation using deep learning models
              </p>
            </GlassCard>

            <GlassCard hover className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#7DDCBD] to-[#00C896] rounded-[20px] flex items-center justify-center shadow-[0_8px_24px_rgba(125,220,189,0.3)]">
                <CheckSquare className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Smart Verification</h3>
              <p className="text-white/70 text-sm">
                SSIM-based before/after comparison for automated cleanup verification
              </p>
            </GlassCard>

            <GlassCard hover className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#1A5441] to-[#0F3D2E] rounded-[20px] flex items-center justify-center shadow-[0_8px_24px_rgba(26,84,65,0.3)]">
                <BarChart3 className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Predictive Analytics</h3>
              <p className="text-white/70 text-sm">
                AI-driven insights and waste hotspot predictions for proactive management
              </p>
            </GlassCard>
          </div>

          {/* System Flow */}
          <GlassCard className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-white text-center mb-8">
              End-to-End Lifecycle
            </h2>

            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-[#00C896]/20 border-2 border-[#00C896]/50 rounded-full flex items-center justify-center text-[#00C896] font-bold shadow-[0_0_20px_rgba(0,200,150,0.2)]">
                  1
                </div>
                <h4 className="text-white font-semibold mb-1">Report</h4>
                <p className="text-white/70 text-sm">Citizen uploads image + location</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-[#7DDCBD]/20 border-2 border-[#7DDCBD]/50 rounded-full flex items-center justify-center text-[#7DDCBD] font-bold shadow-[0_0_20px_rgba(125,220,189,0.2)]">
                  2
                </div>
                <h4 className="text-white font-semibold mb-1">AI Analysis</h4>
                <p className="text-white/70 text-sm">Auto classification & priority scoring</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-[#1A5441]/40 border-2 border-[#00C896]/50 rounded-full flex items-center justify-center text-[#00C896] font-bold shadow-[0_0_20px_rgba(0,200,150,0.2)]">
                  3
                </div>
                <h4 className="text-white font-semibold mb-1">Assignment</h4>
                <p className="text-white/70 text-sm">Task assigned to worker with navigation</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-[#00C896]/30 border-2 border-[#7DDCBD]/50 rounded-full flex items-center justify-center text-[#7DDCBD] font-bold shadow-[0_0_20px_rgba(125,220,189,0.2)]">
                  4
                </div>
                <h4 className="text-white font-semibold mb-1">Verification</h4>
                <p className="text-white/70 text-sm">AI verifies cleanup + citizen confirms</p>
              </div>
            </div>
          </GlassCard>

          {/* Footer */}
          <div className="text-center mt-16">
            <p className="text-white/50 text-sm">
              Built with React • Supabase • Leaflet • Recharts • AI Intelligence
              <br />
              Production-ready civic-tech ecosystem for smart cities
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Citizen Report Form
  if (currentView === 'citizen-report') {
    return (
      <>
        <button
          onClick={() => setCurrentView('home')}
          className="fixed top-4 left-4 z-50 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 text-white rounded-xl font-semibold transition-all flex items-center gap-2"
        >
          <Home size={18} />
          Home
        </button>
        <ReportForm onReportSubmitted={handleReportSubmitted} />
      </>
    );
  }

  // Citizen Track Status
  if (currentView === 'citizen-track') {
    return (
      <TrackStatus
        initialComplaintId={complaintId}
        onBack={() => {
          setCurrentView('home');
          setComplaintId(undefined);
        }}
      />
    );
  }

  // Municipal Dashboard
  if (currentView === 'dashboard') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0F3D2E] via-[#1A5441] to-[#0A2B1F]">
        <div className="flex">
          {/* Sidebar */}
          <div className="w-64 min-h-screen bg-[#0F3D2E]/60 backdrop-blur-xl border-r border-[#00C896]/20 p-6 shadow-[4px_0_24px_rgba(0,200,150,0.1)]">
            <button
              onClick={() => setCurrentView('home')}
              className="w-full mb-8 px-4 py-2 bg-white/10 hover:bg-[#00C896]/20 border border-[#00C896]/30 hover:border-[#00C896]/50 text-white rounded-[20px] font-semibold transition-all flex items-center gap-2"
            >
              <Home size={18} />
              Home
            </button>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Municipal</h2>
              <p className="text-[#7DDCBD] text-sm">Command Center</p>
            </div>

            <nav className="space-y-2">
              <button
                onClick={() => setDashboardTab('overview')}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-[20px] font-semibold transition-all
                  ${dashboardTab === 'overview'
                    ? 'bg-gradient-to-r from-[#00C896] to-[#00A078] text-white shadow-[0_8px_24px_rgba(0,200,150,0.3)]'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <LayoutDashboard size={20} />
                Dashboard
              </button>

              <button
                onClick={() => setDashboardTab('tasks')}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-[20px] font-semibold transition-all
                  ${dashboardTab === 'tasks'
                    ? 'bg-gradient-to-r from-[#00C896] to-[#00A078] text-white shadow-[0_8px_24px_rgba(0,200,150,0.3)]'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <CheckSquare size={20} />
                Tasks
              </button>

              <button
                onClick={() => setDashboardTab('map')}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-[20px] font-semibold transition-all
                  ${dashboardTab === 'map'
                    ? 'bg-gradient-to-r from-[#00C896] to-[#00A078] text-white shadow-[0_8px_24px_rgba(0,200,150,0.3)]'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <Map size={20} />
                Map View
              </button>

              <button
                onClick={() => setDashboardTab('analytics')}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-[20px] font-semibold transition-all
                  ${dashboardTab === 'analytics'
                    ? 'bg-gradient-to-r from-[#00C896] to-[#00A078] text-white shadow-[0_8px_24px_rgba(0,200,150,0.3)]'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <BarChart3 size={20} />
                Analytics
              </button>

              <button
                onClick={() => {
                  setDashboardTab('verification');
                  setComplaintId(undefined);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-[20px] font-semibold transition-all
                  ${dashboardTab === 'verification'
                    ? 'bg-gradient-to-r from-[#00C896] to-[#00A078] text-white shadow-[0_8px_24px_rgba(0,200,150,0.3)]'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <Sparkles size={20} />
                Verification
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-8">
            {dashboardTab === 'overview' && <Overview />}
            {dashboardTab === 'tasks' && <TaskManagement />}
            {dashboardTab === 'map' && <MapView />}
            {dashboardTab === 'analytics' && <Analytics />}
            {dashboardTab === 'verification' && <Verification complaintId={complaintId} />}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
