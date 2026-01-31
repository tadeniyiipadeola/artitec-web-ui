'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  Building2,
  Home,
  TrendingUp,
  Activity,
  Globe,
  BarChart2,
  Clock,
  CheckCircle2,
  AlertCircle,
  Database,
} from 'lucide-react';
import { adminService, type AdminStats } from '@/services/developer/admin.service';
import { scrapersService, type ScraperStats } from '@/services/developer/scrapers.service';

export default function DeveloperDashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [scraperStats, setScraperStats] = useState<ScraperStats | null>(null);
  const [loading, setLoading] = useState(false); // Changed to false - show page immediately
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch scraper stats first (fast - 0.3s)
      scrapersService.getScraperStats()
        .then((scraperData) => {
          setScraperStats(scraperData);
          setLoading(false); // Show page as soon as scraper stats load
        })
        .catch((err) => {
          console.error('[Dashboard] Failed to get scraper stats:', err);
          setLoading(false);
        });

      // Fetch admin stats in background (slow - 5s)
      adminService.getStats()
        .then((adminData) => {
          setStats(adminData);
        })
        .catch((err) => {
          console.error('[Dashboard] Failed to get admin stats:', err);
        });
    } catch (err: any) {
      console.error('[Dashboard] Error fetching data:', err);
      setError(err?.message || 'Failed to load dashboard data');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <Activity className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-sm text-zinc-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-sm text-zinc-200 mb-2">Failed to load dashboard</p>
          <p className="text-xs text-zinc-500">{error}</p>
          <button
            onClick={fetchData}
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-100">Platform Dashboard</h1>
            <p className="text-sm text-zinc-400 mt-1">
              Overview of platform statistics and activity
            </p>
          </div>
          <button
            onClick={fetchData}
            className="flex items-center gap-2 px-4 py-2 rounded bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300 text-sm transition-colors"
          >
            <Activity className="w-4 h-4" />
            Refresh
          </button>
        </div>

        {/* Platform Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Users */}
          <div className="p-6 rounded-lg border border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded bg-blue-500/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-400" />
              </div>
              {stats ? (
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              ) : (
                <div className="w-4 h-4 rounded bg-zinc-800 animate-pulse" />
              )}
            </div>
            {stats ? (
              <>
                <p className="text-2xl font-bold text-zinc-100">
                  {stats.totals.users?.toLocaleString() || 0}
                </p>
                <p className="text-xs text-zinc-500 mt-1">Total Users</p>
                <p className="text-xs text-emerald-400 mt-2">
                  {stats.totals.active_users?.toLocaleString() || 0} active
                </p>
              </>
            ) : (
              <>
                <div className="h-8 w-20 bg-zinc-800 rounded animate-pulse mb-1" />
                <div className="h-3 w-24 bg-zinc-800 rounded animate-pulse mt-1" />
                <div className="h-3 w-16 bg-zinc-800 rounded animate-pulse mt-2" />
              </>
            )}
          </div>

          {/* Total Builders */}
          <div className="p-6 rounded-lg border border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded bg-purple-500/10 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-purple-400" />
              </div>
              {stats ? (
                <Database className="w-4 h-4 text-purple-400" />
              ) : (
                <div className="w-4 h-4 rounded bg-zinc-800 animate-pulse" />
              )}
            </div>
            {stats ? (
              <>
                <p className="text-2xl font-bold text-zinc-100">
                  {stats.totals.builders?.toLocaleString() || 0}
                </p>
                <p className="text-xs text-zinc-500 mt-1">Total Builders</p>
              </>
            ) : (
              <>
                <div className="h-8 w-20 bg-zinc-800 rounded animate-pulse mb-1" />
                <div className="h-3 w-24 bg-zinc-800 rounded animate-pulse mt-1" />
              </>
            )}
          </div>

          {/* Total Communities */}
          <div className="p-6 rounded-lg border border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded bg-emerald-500/10 flex items-center justify-center">
                <Home className="w-5 h-5 text-emerald-400" />
              </div>
              {stats ? (
                <Globe className="w-4 h-4 text-emerald-400" />
              ) : (
                <div className="w-4 h-4 rounded bg-zinc-800 animate-pulse" />
              )}
            </div>
            {stats ? (
              <>
                <p className="text-2xl font-bold text-zinc-100">
                  {stats.totals.communities?.toLocaleString() || 0}
                </p>
                <p className="text-xs text-zinc-500 mt-1">Total Communities</p>
              </>
            ) : (
              <>
                <div className="h-8 w-20 bg-zinc-800 rounded animate-pulse mb-1" />
                <div className="h-3 w-24 bg-zinc-800 rounded animate-pulse mt-1" />
              </>
            )}
          </div>

          {/* Total Properties */}
          <div className="p-6 rounded-lg border border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded bg-orange-500/10 flex items-center justify-center">
                <BarChart2 className="w-5 h-5 text-orange-400" />
              </div>
              {stats ? (
                <CheckCircle2 className="w-4 h-4 text-orange-400" />
              ) : (
                <div className="w-4 h-4 rounded bg-zinc-800 animate-pulse" />
              )}
            </div>
            {stats ? (
              <>
                <p className="text-2xl font-bold text-zinc-100">
                  {stats.totals.properties?.toLocaleString() || 0}
                </p>
                <p className="text-xs text-zinc-500 mt-1">Total Properties</p>
              </>
            ) : (
              <>
                <div className="h-8 w-20 bg-zinc-800 rounded animate-pulse mb-1" />
                <div className="h-3 w-24 bg-zinc-800 rounded animate-pulse mt-1" />
              </>
            )}
          </div>
        </div>

        {/* User Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Types */}
          <div className="p-6 rounded-lg border border-zinc-800 bg-zinc-900/50">
            <h2 className="text-base font-medium text-zinc-100 mb-4">User Distribution</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-zinc-300">Buyers</span>
                </div>
                <span className="text-sm font-medium text-zinc-100">
                  {stats?.totals.buyers?.toLocaleString() || 0}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
                <div className="flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-zinc-300">Builders</span>
                </div>
                <span className="text-sm font-medium text-zinc-100">
                  {stats?.totals.builders?.toLocaleString() || 0}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
                <div className="flex items-center gap-3">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm text-zinc-300">Sales Reps</span>
                </div>
                <span className="text-sm font-medium text-zinc-100">
                  {stats?.totals.sales_reps?.toLocaleString() || 0}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
                <div className="flex items-center gap-3">
                  <Home className="w-4 h-4 text-orange-400" />
                  <span className="text-sm text-zinc-300">Community Admins</span>
                </div>
                <span className="text-sm font-medium text-zinc-100">
                  {stats?.totals.community_admins?.toLocaleString() || 0}
                </span>
              </div>
            </div>
          </div>

          {/* Scraper Stats */}
          <div className="p-6 rounded-lg border border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-medium text-zinc-100">Web Scrapers</h2>
              <button
                onClick={() => router.push('/developer/scrapers')}
                className="text-xs text-blue-400 hover:text-blue-300"
              >
                View All →
              </button>
            </div>
            {scraperStats ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
                  <span className="text-sm text-zinc-300">Total Scrapers</span>
                  <span className="text-sm font-medium text-zinc-100">
                    {scraperStats.total_scrapers}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
                  <span className="text-sm text-zinc-300">Enabled</span>
                  <span className="text-sm font-medium text-emerald-400">
                    {scraperStats.enabled_scrapers}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
                  <span className="text-sm text-zinc-300">Total Runs</span>
                  <span className="text-sm font-medium text-zinc-100">
                    {scraperStats.total_runs}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
                  <span className="text-sm text-zinc-300">Success Rate</span>
                  <span className="text-sm font-medium text-emerald-400">
                    {scraperStats.total_runs > 0
                      ? ((scraperStats.successful_runs / scraperStats.total_runs) * 100).toFixed(1)
                      : 0}%
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded bg-zinc-800/50">
                  <span className="text-sm text-zinc-300">Communities Scraped</span>
                  <span className="text-sm font-medium text-zinc-100">
                    {scraperStats.total_communities_scraped?.toLocaleString()}
                  </span>
                </div>

                {scraperStats.last_run && (
                  <div className="flex items-center gap-2 p-3 rounded bg-zinc-800/50 text-xs text-zinc-400">
                    <Clock className="w-3.5 h-3.5" />
                    Last run: {new Date(scraperStats.last_run).toLocaleString()}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-zinc-500">No scraper data available</p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-6 rounded-lg border border-zinc-800 bg-zinc-900/50">
          <h2 className="text-base font-medium text-zinc-100 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => router.push('/developer/scrapers')}
              className="p-4 rounded-lg border border-zinc-700 hover:border-zinc-600 bg-zinc-800/50 hover:bg-zinc-800 transition-colors text-left"
            >
              <Globe className="w-5 h-5 text-blue-400 mb-2" />
              <p className="text-sm font-medium text-zinc-200">Scrapers</p>
              <p className="text-xs text-zinc-500 mt-1">Manage web scrapers</p>
            </button>

            <button
              onClick={() => router.push('/developer/jobs')}
              className="p-4 rounded-lg border border-zinc-700 hover:border-zinc-600 bg-zinc-800/50 hover:bg-zinc-800 transition-colors text-left"
            >
              <Activity className="w-5 h-5 text-emerald-400 mb-2" />
              <p className="text-sm font-medium text-zinc-200">Jobs</p>
              <p className="text-xs text-zinc-500 mt-1">View background jobs</p>
            </button>

            <button
              onClick={() => router.push('/developer/changes')}
              className="p-4 rounded-lg border border-zinc-700 hover:border-zinc-600 bg-zinc-800/50 hover:bg-zinc-800 transition-colors text-left"
            >
              <Database className="w-5 h-5 text-purple-400 mb-2" />
              <p className="text-sm font-medium text-zinc-200">Changes</p>
              <p className="text-xs text-zinc-500 mt-1">Track data changes</p>
            </button>

            <button
              onClick={() => router.push('/developer/coverage')}
              className="p-4 rounded-lg border border-zinc-700 hover:border-zinc-600 bg-zinc-800/50 hover:bg-zinc-800 transition-colors text-left"
            >
              <BarChart2 className="w-5 h-5 text-orange-400 mb-2" />
              <p className="text-sm font-medium text-zinc-200">Coverage</p>
              <p className="text-xs text-zinc-500 mt-1">View data coverage</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
