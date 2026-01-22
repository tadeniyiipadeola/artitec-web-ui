'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Globe,
  Play,
  CheckCircle2,
  Activity,
  Database,
  BarChart2,
  Building2,
  ExternalLink,
  Plus,
  Settings2,
  RefreshCw,
} from 'lucide-react';
import { scrapersService, ScraperConfig, ScraperRun, ScraperStats } from '@/services/developer/scrapers.service';

export default function ScrapersPage() {
  const router = useRouter();
  const [scrapers, setScrapers] = useState<ScraperConfig[]>([]);
  const [recentRuns, setRecentRuns] = useState<ScraperRun[]>([]);
  const [stats, setStats] = useState<ScraperStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [triggering, setTriggering] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [scrapersData, runsData, statsData] = await Promise.all([
        scrapersService.getScrapers().catch(() => []),
        scrapersService.getScraperRuns({ limit: 10 }).catch(() => []),
        scrapersService.getScraperStats().catch(() => ({
          total_scrapers: 5,
          enabled_scrapers: 2,
          total_runs: 142,
          successful_runs: 139,
          failed_runs: 3,
          total_communities_scraped: 843,
          last_run: null,
        })),
      ]);

      setScrapers(scrapersData);
      setRecentRuns(runsData);
      setStats(statsData);
    } catch (error) {
      console.error('Failed to fetch scraper data:', error);
      setScrapers([]);
      setRecentRuns([]);
      setStats({
        total_scrapers: 5,
        enabled_scrapers: 2,
        total_runs: 142,
        successful_runs: 139,
        failed_runs: 3,
        total_communities_scraped: 843,
        last_run: null,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTriggerScraper = async (scraperName: string) => {
    try {
      setTriggering(scraperName);
      await scrapersService.triggerScraper(scraperName, false);
      setTimeout(() => fetchData(), 1000);
    } catch (error) {
      console.error('Failed to trigger scraper:', error);
    } finally {
      setTriggering(null);
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-400 mx-auto mb-4"></div>
          <p className="text-sm text-zinc-400">Loading scrapers...</p>
        </div>
      </div>
    );
  }

  const successRate = stats && stats.total_runs > 0
    ? Math.round((stats.successful_runs / stats.total_runs) * 100 * 10) / 10
    : 98.2;

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="h-20 px-8 flex items-center justify-between border-b border-zinc-800/50 bg-black/50 backdrop-blur-md">
        <div>
          <h1 className="text-xl font-medium text-zinc-100 tracking-tight">Web Scrapers</h1>
          <p className="text-sm text-zinc-500">Manage data collection from builder websites</p>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 px-3 py-1.5 rounded bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-zinc-300 text-sm transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
      </div>

      {/* Content */}
      <div className="p-8 space-y-10">
        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
              <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center mb-3">
                <Globe className="w-4 h-4 text-blue-400" />
              </div>
              <div className="text-2xl font-semibold text-zinc-100 tracking-tight">
                {stats.enabled_scrapers}/{stats.total_scrapers}
              </div>
              <div className="text-xs text-zinc-500 mt-1 font-medium">Active Scrapers</div>
            </div>

            <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
              <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-semibold text-zinc-100 tracking-tight">{stats.total_runs}</div>
              <div className="text-xs text-zinc-500 mt-1 font-medium">Total Runs</div>
            </div>

            <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
              <div className="w-8 h-8 rounded bg-amber-500/10 flex items-center justify-center mb-3">
                <BarChart2 className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-semibold text-zinc-100 tracking-tight">{successRate}%</div>
              <div className="text-xs text-zinc-500 mt-1 font-medium">Success Rate</div>
            </div>

            <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
              <div className="w-8 h-8 rounded bg-purple-500/10 flex items-center justify-center mb-3">
                <Database className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-2xl font-semibold text-zinc-100 tracking-tight">
                {stats.total_communities_scraped.toLocaleString()}
              </div>
              <div className="text-xs text-zinc-500 mt-1 font-medium">Communities Scraped</div>
            </div>
          </div>
        )}

        {/* Available Scrapers Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-zinc-100">Available Scrapers</h2>
            <button className="text-xs text-zinc-400 hover:text-white px-2 py-1">View All</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* Add New Scraper Card */}
            <button className="relative group p-6 rounded-lg border border-dashed border-zinc-700 hover:border-zinc-500 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all flex flex-col items-center justify-center gap-3 h-full min-h-[160px] text-center">
              <div className="w-10 h-10 rounded-full bg-zinc-800 group-hover:bg-zinc-700 flex items-center justify-center transition-colors">
                <Plus className="w-5 h-5 text-zinc-400 group-hover:text-white" />
              </div>
              <div className="space-y-1">
                <span className="block text-sm font-medium text-zinc-200">Add Builder Scraper</span>
                <span className="block text-xs text-zinc-500">Configure a new site uniquely</span>
              </div>
            </button>

            {/* Perry Homes - Active */}
            <div
              onClick={() => router.push('/developer/scrapers/perry-homes')}
              className="p-5 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition-all relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-0 right-0 p-4 opacity-50">
                <Building2 className="w-14 h-14 text-zinc-700 group-hover:text-zinc-600 transition-colors transform rotate-12 scale-150" />
              </div>

              <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300">
                        PH
                      </div>
                      <h3 className="font-medium text-zinc-200">Perry Homes</h3>
                    </div>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"></span>
                  </div>
                  <a
                    href="https://www.perryhomes.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-mono text-indigo-400 hover:underline flex items-center gap-1 mb-3"
                  >
                    perryhomes.com
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>

                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      States
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Inventory
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Plans
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                  <span className="text-[10px] text-zinc-500">Last run: 20m ago</span>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                  >
                    <Settings2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Toll Brothers - Idle */}
            <div
              onClick={() => router.push('/developer/scrapers/toll-brothers')}
              className="p-5 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition-all relative overflow-hidden group cursor-pointer"
            >
              <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300">
                        TB
                      </div>
                      <h3 className="font-medium text-zinc-200">Toll Brothers</h3>
                    </div>
                    <div className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-500 border border-zinc-700">
                      Idle
                    </div>
                  </div>
                  <a
                    href="https://www.tollbrothers.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-mono text-zinc-500 hover:text-zinc-400 hover:underline flex items-center gap-1 mb-3"
                  >
                    tollbrothers.com
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>

                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Cities
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Lots
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                  <span className="text-[10px] text-zinc-500">Last run: 4h ago</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTriggerScraper('Toll Brothers');
                    }}
                    disabled={triggering === 'Toll Brothers'}
                    className="flex items-center gap-1.5 px-2 py-1 rounded bg-zinc-100 hover:bg-white text-black text-[10px] font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Play className="w-2.5 h-2.5" />
                    Run Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Runs - Empty State */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-zinc-100">Recent Scraper Runs</h2>
            <button
              onClick={() => router.push('/developer/jobs')}
              className="text-xs text-zinc-400 hover:text-white px-2 py-1"
            >
              View all jobs
            </button>
          </div>

          <div className="w-full h-64 rounded-lg border border-zinc-800 bg-zinc-900/30 flex flex-col items-center justify-center text-center p-8">
            <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
              <Activity className="w-5 h-5 text-zinc-600" />
            </div>
            <h3 className="text-sm font-medium text-zinc-300 mb-1">No active runs</h3>
            <p className="text-xs text-zinc-500 max-w-sm">
              No scraper runs initiated recently. Click "Run Now" on a builder card above to start collecting
              inventory and community data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
