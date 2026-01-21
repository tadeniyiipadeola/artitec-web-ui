'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Activity,
  CheckCircle2,
  Clock,
  XCircle,
  TrendingUp,
  AlertCircle,
  Database,
  Server,
  Users,
  FileText,
} from 'lucide-react';
import { developerService } from '@/services/developer.service';

interface Stats {
  totalJobs: number;
  activeJobs: number;
  successRate: number;
  pendingChanges: number;
  totalUsers: number;
  totalBuilders: number;
  totalCommunities: number;
  totalProperties: number;
}

interface RecentActivity {
  id: string;
  type: 'job_completed' | 'job_failed' | 'change_approved' | 'data_synced';
  message: string;
  timestamp: string;
}

export default function DeveloperDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats>({
    totalJobs: 0,
    activeJobs: 0,
    successRate: 0,
    pendingChanges: 0,
    totalUsers: 0,
    totalBuilders: 0,
    totalCommunities: 0,
    totalProperties: 0,
  });

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsData, activityData] = await Promise.all([
          developerService.getDashboardStats(),
          developerService.getRecentActivity(),
        ]);

        setStats(statsData);
        setRecentActivity(activityData);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'job_completed':
        return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case 'job_failed':
        return <XCircle className="w-4 h-4 text-red-400" />;
      case 'change_approved':
        return <CheckCircle2 className="w-4 h-4 text-brand-400" />;
      case 'data_synced':
        return <Activity className="w-4 h-4 text-blue-400" />;
      default:
        return <Clock className="w-4 h-4 text-zinc-400" />;
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-400 mx-auto mb-4"></div>
          <p className="text-sm text-zinc-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-5 border-b border-zinc-800/60 bg-zinc-925/50">
        <div>
          <h1 className="text-sm font-semibold text-zinc-100">Dashboard</h1>
          <p className="text-xs text-zinc-500">Monitor system health and activity</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-5">
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-3">
          {/* Total Jobs */}
          <div className="linear-panel rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center">
                <Server className="w-4 h-4 text-blue-400" />
              </div>
              <TrendingUp className="w-3.5 h-3.5 text-zinc-600" />
            </div>
            <div className="text-2xl font-bold text-zinc-100 mb-0.5">
              {stats.totalJobs.toLocaleString()}
            </div>
            <div className="text-xs text-zinc-500">Total Jobs</div>
          </div>

          {/* Active Jobs */}
          <div className="linear-panel rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded bg-green-500/10 flex items-center justify-center">
                <Activity className="w-4 h-4 text-green-400" />
              </div>
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-glow animate-pulse" />
            </div>
            <div className="text-2xl font-bold text-zinc-100 mb-0.5">{stats.activeJobs}</div>
            <div className="text-xs text-zinc-500">Active Jobs</div>
          </div>

          {/* Success Rate */}
          <div className="linear-panel rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded bg-brand-500/10 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-brand-400" />
              </div>
              <TrendingUp className="w-3.5 h-3.5 text-green-500" />
            </div>
            <div className="text-2xl font-bold text-zinc-100 mb-0.5">{stats.successRate}%</div>
            <div className="text-xs text-zinc-500">Success Rate</div>
          </div>

          {/* Pending Changes */}
          <div className="linear-panel rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded bg-yellow-500/10 flex items-center justify-center">
                <AlertCircle className="w-4 h-4 text-yellow-400" />
              </div>
              {stats.pendingChanges > 0 && (
                <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-glow" />
              )}
            </div>
            <div className="text-2xl font-bold text-zinc-100 mb-0.5">{stats.pendingChanges}</div>
            <div className="text-xs text-zinc-500">Pending Changes</div>
          </div>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-4 gap-3">
          <div className="linear-panel rounded-lg p-4">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-7 h-7 rounded bg-purple-500/10 flex items-center justify-center">
                <Users className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <span className="text-xs text-zinc-500">Users</span>
            </div>
            <div className="text-xl font-bold text-zinc-100">
              {stats.totalUsers.toLocaleString()}
            </div>
          </div>

          <div className="linear-panel rounded-lg p-4">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-7 h-7 rounded bg-orange-500/10 flex items-center justify-center">
                <Database className="w-3.5 h-3.5 text-orange-400" />
              </div>
              <span className="text-xs text-zinc-500">Builders</span>
            </div>
            <div className="text-xl font-bold text-zinc-100">
              {stats.totalBuilders.toLocaleString()}
            </div>
          </div>

          <div className="linear-panel rounded-lg p-4">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-7 h-7 rounded bg-cyan-500/10 flex items-center justify-center">
                <Database className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <span className="text-xs text-zinc-500">Communities</span>
            </div>
            <div className="text-xl font-bold text-zinc-100">
              {stats.totalCommunities.toLocaleString()}
            </div>
          </div>

          <div className="linear-panel rounded-lg p-4">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-7 h-7 rounded bg-pink-500/10 flex items-center justify-center">
                <FileText className="w-3.5 h-3.5 text-pink-400" />
              </div>
              <span className="text-xs text-zinc-500">Properties</span>
            </div>
            <div className="text-xl font-bold text-zinc-100">
              {stats.totalProperties.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="linear-panel rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-zinc-100">Recent Activity</h2>
            <button className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors">
              View all
            </button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 pb-3 border-b border-zinc-800/40 last:border-0 last:pb-0"
              >
                <div className="mt-0.5">{getActivityIcon(activity.type)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-300">{activity.message}</p>
                  <p className="text-xs text-zinc-600 mt-0.5">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={() => router.push('/developer/jobs')}
            className="linear-button rounded-lg p-4 text-left hover:scale-[1.01] active:scale-[0.99] transition-all relative group"
          >
            <div className="w-8 h-8 rounded bg-brand-500/10 flex items-center justify-center mb-3">
              <Server className="w-4 h-4 text-brand-400" />
            </div>
            <div className="text-sm font-medium text-zinc-100 mb-1">Create Job</div>
            <div className="text-xs text-zinc-500">Start a new collection job</div>
            <div className="absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20">
              {stats.totalJobs}
            </div>
          </button>

          <button
            onClick={() => router.push('/developer/changes')}
            className="linear-button rounded-lg p-4 text-left hover:scale-[1.01] active:scale-[0.99] transition-all relative group"
          >
            <div className="w-8 h-8 rounded bg-green-500/10 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
            </div>
            <div className="text-sm font-medium text-zinc-100 mb-1">Review Changes</div>
            <div className="text-xs text-zinc-500">Approve pending changes</div>
            {stats.pendingChanges > 0 && (
              <div className="absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 animate-pulse">
                {stats.pendingChanges}
              </div>
            )}
          </button>

          <button
            onClick={() => router.push('/developer/scrapers')}
            className="linear-button rounded-lg p-4 text-left hover:scale-[1.01] active:scale-[0.99] transition-all relative group"
          >
            <div className="w-8 h-8 rounded bg-purple-500/10 flex items-center justify-center mb-3">
              <Activity className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-sm font-medium text-zinc-100 mb-1">Web Scrapers</div>
            <div className="text-xs text-zinc-500">Manage data collection scrapers</div>
            <div className="absolute top-2 right-2 text-xs px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
              NEW
            </div>
          </button>

          <button
            onClick={() => router.push('/developer/coverage')}
            className="linear-button rounded-lg p-4 text-left hover:scale-[1.01] active:scale-[0.99] transition-all relative group"
          >
            <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center mb-3">
              <Database className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-sm font-medium text-zinc-100 mb-1">Check Coverage</div>
            <div className="text-xs text-zinc-500">View data coverage gaps</div>
          </button>
        </div>
      </div>
    </div>
  );
}
