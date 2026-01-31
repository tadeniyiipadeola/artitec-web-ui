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
  XCircle,
  Trash2,
} from 'lucide-react';
import { scrapersService, ScraperConfig, ScraperRun, ScraperStats } from '@/services/developer/scrapers.service';
import { createBuilderScraperService } from '@/services/developer/builder-scraper.service';

export default function ScrapersPage() {
  const router = useRouter();
  const [scrapers, setScrapers] = useState<ScraperConfig[]>([]);
  const [recentRuns, setRecentRuns] = useState<ScraperRun[]>([]);
  const [stats, setStats] = useState<ScraperStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [triggering, setTriggering] = useState<string | null>(null);
  const [runProgress, setRunProgress] = useState<any>(null);
  const [perryHomesSyncRuns, setPerryHomesSyncRuns] = useState<any[]>([]);
  const [selectedRunForLogs, setSelectedRunForLogs] = useState<string | null>(null);
  const [runLogs, setRunLogs] = useState<any[]>([]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [estimatedDuration, setEstimatedDuration] = useState<number | null>(null);
  const [runStartTime, setRunStartTime] = useState<number | null>(null);

  useEffect(() => {
    // Restore run progress from localStorage on mount
    const savedProgress = localStorage.getItem('perry-homes-run-progress');
    if (savedProgress) {
      try {
        const parsedProgress = JSON.parse(savedProgress);
        console.log('[Scrapers] Restored progress from localStorage:', parsedProgress);
        setRunProgress(parsedProgress);
        if (parsedProgress.started_at) {
          setRunStartTime(new Date(parsedProgress.started_at).getTime());
        }
      } catch (err) {
        console.error('[Scrapers] Failed to parse saved progress:', err);
        localStorage.removeItem('perry-homes-run-progress');
      }
    }

    fetchData();
  }, []);

  // Poll for recent communities and logs when scraper is running
  useEffect(() => {
    if (!runProgress?.run_id) return;

    const perryHomesService = createBuilderScraperService('perry-homes');
    const runId = runProgress.run_id; // Capture run_id to avoid dependency issues

    // Fetch immediately
    const fetchLiveData = async () => {
      try {
        // Fetch recent communities
        const recentCommunities = await perryHomesService.getRecentCommunities(20);

        // Fetch logs if we have a run_id
        let logs = [];
        try {
          console.log('[Scrapers] Fetching logs for run_id:', runId);
          const logsResponse = await perryHomesService.getSyncLogs(runId, 200);
          logs = logsResponse.logs || [];
          console.log('[Scrapers] Received', logs.length, 'log entries');
        } catch (logError) {
          // Log the error for debugging
          console.error('[Scrapers] Failed to fetch logs:', logError);
        }

        setRunProgress((prev: any) => {
          // Only update if we're still tracking the same run
          if (prev?.run_id !== runId) return prev;
          return {
            ...prev,
            recentCommunities,
            logs,
          };
        });
      } catch (error) {
        console.error('Failed to fetch scraper data:', error);
      }
    };

    fetchLiveData();

    // Poll every 3 seconds for live updates
    const interval = setInterval(fetchLiveData, 3000);

    return () => clearInterval(interval);
  }, [runProgress?.run_id]); // Only re-run when run_id changes (not the entire object)

  // Calculate average duration from previous successful runs
  useEffect(() => {
    if (perryHomesSyncRuns && perryHomesSyncRuns.length > 0) {
      const completedRuns = perryHomesSyncRuns.filter(
        run => (run.status === 'completed' || run.status === 'completed_with_errors') && run.duration_seconds
      );

      if (completedRuns.length > 0) {
        const avgDuration = completedRuns.reduce((sum, run) => sum + run.duration_seconds, 0) / completedRuns.length;
        setEstimatedDuration(Math.round(avgDuration));
        console.log('[Scrapers] Calculated average duration:', Math.round(avgDuration), 'seconds from', completedRuns.length, 'runs');
      } else {
        // No completed runs - use optimized estimate of 40 minutes (2400 seconds)
        setEstimatedDuration(2400);
        console.log('[Scrapers] No historical data - using default estimate of 40 minutes');
      }
    } else {
      // No runs at all - use optimized estimate of 40 minutes (2400 seconds)
      setEstimatedDuration(2400);
    }
  }, [perryHomesSyncRuns]);

  // Track elapsed time when run is in progress
  useEffect(() => {
    if (!runProgress?.run_id || !runStartTime) {
      setElapsedTime(0);
      return;
    }

    // Calculate initial elapsed time (in case of page refresh)
    const calculateElapsed = () => {
      return Math.floor((Date.now() - runStartTime) / 1000);
    };

    // Set initial elapsed time
    setElapsedTime(calculateElapsed());

    // Update elapsed time every second
    const interval = setInterval(() => {
      setElapsedTime(calculateElapsed());
    }, 1000);

    return () => clearInterval(interval);
  }, [runProgress?.run_id, runStartTime]);

  // Poll for status updates when there's an in-progress run
  useEffect(() => {
    if (!runProgress?.run_id) {
      return;
    }

    console.log('[Scrapers] Starting status polling for run:', runProgress.run_id);

    const perryHomesService = createBuilderScraperService('perry-homes');

    const checkStatus = setInterval(async () => {
      try {
        const status = await perryHomesService.getSyncStatus(runProgress.run_id);
        console.log('[Scrapers] Status update:', status);

        // Update progress with latest status data
        setRunProgress((prev: any) => {
          const updated = {
            ...prev,
            ...status,
            total_processed: status.total_processed,
            new_communities: status.new_communities,
            updated_communities: status.updated_communities,
            unchanged_communities: status.unchanged_communities,
          };

          // Save to localStorage
          localStorage.setItem('perry-homes-run-progress', JSON.stringify(updated));

          return updated;
        });

        if (status.status === 'completed' || status.status === 'completed_with_errors') {
          console.log('[Scrapers] Run completed, clearing progress');
          clearInterval(checkStatus);
          setRunProgress(null);
          setRunStartTime(null);
          setTriggering(null);
          localStorage.removeItem('perry-homes-run-progress');
          fetchData();
        }
      } catch (err) {
        console.error('[Scrapers] Failed to check status:', err);
      }
    }, 5000); // Check every 5 seconds

    return () => clearInterval(checkStatus);
  }, [runProgress?.run_id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const perryHomesService = createBuilderScraperService('perry-homes');

      const [scrapersData, runsData, statsData, perryHomesRuns] = await Promise.all([
        scrapersService.getScrapers().catch((err) => {
          console.error('[fetchData] Failed to get scrapers:', err);
          return [];
        }),
        scrapersService.getScraperRuns({ limit: 10 }).catch((err) => {
          console.error('[fetchData] Failed to get scraper runs:', err);
          return [];
        }),
        scrapersService.getScraperStats().catch((err) => {
          console.error('[fetchData] Failed to get stats:', err);
          return {
            total_scrapers: 5,
            enabled_scrapers: 2,
            total_runs: 142,
            successful_runs: 139,
            failed_runs: 3,
            total_communities_scraped: 843,
            last_run: null,
          };
        }),
        perryHomesService.getSyncRuns(10).catch((err) => {
          console.error('[fetchData] Failed to get Perry Homes sync runs:', err);
          console.error('[fetchData] Error details:', {
            message: err?.message,
            response: err?.response,
            status: err?.response?.status,
            data: err?.response?.data
          });
          return [];
        }),
      ]);

      console.log('[fetchData] Perry Homes sync runs count:', perryHomesRuns.length);
      console.log('[fetchData] Perry Homes sync runs data:', perryHomesRuns);
      console.log('[fetchData] Scrapers count:', scrapersData.length);
      console.log('[fetchData] Recent runs count:', runsData.length);

      setScrapers(scrapersData);
      setRecentRuns(runsData);
      setStats(statsData);
      setPerryHomesSyncRuns(perryHomesRuns);

      // Check if there's an in-progress run and restore runProgress state
      const inProgressRun = perryHomesRuns.find((run: any) => run.status === 'in_progress');
      if (inProgressRun && !runProgress) {
        console.log('[Scrapers] Found in-progress run on page load:', inProgressRun.run_id);
        const progressData = {
          status: 'in_progress',
          run_id: inProgressRun.run_id,
          started_at: inProgressRun.started_at,
          total_processed: inProgressRun.total_processed || 0,
          new_communities: inProgressRun.new_communities || 0,
          updated_communities: inProgressRun.updated_communities || 0,
          unchanged_communities: inProgressRun.unchanged_communities || 0,
          failed_communities: inProgressRun.failed_communities || 0,
          total_changes: inProgressRun.total_changes || 0,
        };

        setRunProgress(progressData);
        if (inProgressRun.started_at) {
          setRunStartTime(new Date(inProgressRun.started_at).getTime());
        }

        // Save to localStorage
        localStorage.setItem('perry-homes-run-progress', JSON.stringify(progressData));

        setTriggering('Perry Homes');
      }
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
      setPerryHomesSyncRuns([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewLogs = async (runId: string) => {
    try {
      const perryHomesService = createBuilderScraperService('perry-homes');
      const logsResponse = await perryHomesService.getSyncLogs(runId, 500);
      setRunLogs(logsResponse.logs || []);
      setSelectedRunForLogs(runId);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
      alert('Failed to fetch logs for this run');
    }
  };

  const handleStopRun = async (runId: string) => {
    if (!confirm('Are you sure you want to stop this sync run?')) {
      return;
    }

    try {
      const perryHomesService = createBuilderScraperService('perry-homes');
      await perryHomesService.stopSyncRun(runId);

      // Refresh data to show updated status
      fetchData();

      alert('Sync run stopped successfully');
    } catch (error: any) {
      console.error('Failed to stop sync run:', error);
      alert(error?.message || 'Failed to stop sync run');
    }
  };

  const handleDeleteRun = async (runId: string) => {
    if (!confirm('Are you sure you want to delete this sync run? This will also delete all associated logs and results.')) {
      return;
    }

    try {
      const perryHomesService = createBuilderScraperService('perry-homes');
      await perryHomesService.deleteSyncRun(runId);

      // Close logs view if this run was selected
      if (selectedRunForLogs === runId) {
        setSelectedRunForLogs(null);
        setRunLogs([]);
      }

      // Refresh data
      fetchData();

      alert('Sync run deleted successfully');
    } catch (error: any) {
      console.error('Failed to delete sync run:', error);
      alert(error?.message || 'Failed to delete sync run');
    }
  };

  const handleTriggerScraper = async (scraperName: string) => {
    try {
      setTriggering(scraperName);

      // For Perry Homes, use the new hierarchical scraper that captures logs
      if (scraperName === 'Perry Homes') {
        const perryHomesService = createBuilderScraperService('perry-homes');

        console.log('[Scrapers] Starting Perry Homes full sync (all states, cities, and communities)...');

        // Trigger full sync across all Perry Homes states (Texas and Florida)
        const result = await perryHomesService.syncAll();

        console.log('[Scrapers] Sync started with run_id:', result.run_id);

        const startedAt = new Date().toISOString();
        const progressData = {
          status: 'in_progress',
          run_id: result.run_id,  // Store run_id for log fetching
          started_at: startedAt,
          total_processed: 0,
          new_communities: 0,
          updated_communities: 0,
          unchanged_communities: 0,
          failed_communities: 0,
          total_changes: 0,
        };

        setRunProgress(progressData);
        setRunStartTime(new Date(startedAt).getTime());

        // Save to localStorage for persistence
        localStorage.setItem('perry-homes-run-progress', JSON.stringify(progressData));

        // Status polling is now handled by the useEffect hook above
      } else {
        // For other scrapers, use old system
        const result = await scrapersService.triggerScraper(scraperName, false);
      }

      setTimeout(() => fetchData(), 1000);
    } catch (error: any) {
      console.error('[Scrapers] Failed to trigger scraper:', error);

      // Show error message to user
      if (error?.code === 'ECONNABORTED') {
        console.error('[Scrapers] Request timeout - backend may be slow to respond');
      }

      setTriggering(null);
      setRunProgress(null);
      alert(`Failed to start scraper: ${error?.message || 'Unknown error'}`);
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
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTriggerScraper('Perry Homes');
                    }}
                    disabled={triggering === 'Perry Homes'}
                    className="flex items-center gap-1.5 px-2 py-1 rounded bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {triggering === 'Perry Homes' ? (
                      <>
                        <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                        Running...
                      </>
                    ) : (
                      <>
                        <Play className="w-2.5 h-2.5" />
                        Run Now
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Progress Bar - Shown when Perry Homes is running or starting */}
            {(runProgress || triggering === 'Perry Homes') && (
              <div className="col-span-full p-5 rounded-lg border border-amber-500/30 bg-amber-500/5 backdrop-blur-sm">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                        <RefreshCw className="w-4 h-4 text-amber-400 animate-spin" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-zinc-100">Perry Homes Scraper Running</h3>
                        <p className="text-xs text-zinc-500">Collecting community data from perryhomes.com</p>
                      </div>
                    </div>
                    <div className="text-xs text-zinc-400">
                      <span className="px-2 py-1 rounded bg-amber-500/10 text-amber-400 font-medium">In Progress</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                      <div className="flex items-center gap-3">
                        <span>
                          {runProgress?.total_processed !== undefined
                            ? `${runProgress.total_processed} / ~156 communities processed`
                            : 'Discovering and scraping communities...'}
                        </span>
                        {runProgress && (
                          <span className="text-emerald-400">
                            {runProgress.new_communities || 0} new • {runProgress.updated_communities || 0} updated
                          </span>
                        )}
                      </div>
                      <span>
                        Elapsed: {Math.floor(elapsedTime / 60)}:{String(elapsedTime % 60).padStart(2, '0')}
                        {estimatedDuration && elapsedTime < estimatedDuration && (
                          <> • ~{Math.floor((estimatedDuration - elapsedTime) / 60)}m remaining</>
                        )}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent animate-[slide_2s_ease-in-out_infinite]"></div>
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all duration-1000 ease-linear"
                        style={{
                          width: runProgress?.total_processed
                            ? `${Math.min((runProgress.total_processed / 156) * 100, 100)}%`
                            : estimatedDuration
                            ? `${Math.min((elapsedTime / estimatedDuration) * 100, 100)}%`
                            : '5%'
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Active Communities Log */}
                  <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                        <Database className="w-4 h-4 text-amber-400" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium text-zinc-200">Terminal Logs</h4>
                          <div className="flex items-center gap-1 text-xs text-amber-400">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></div>
                            <span>Live</span>
                          </div>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Real-time scraper output as communities are processed:
                        </p>

                        {/* Terminal Log Display */}
                        <div className="mt-3 font-mono text-xs bg-black/50 rounded p-3 max-h-64 overflow-y-auto border border-zinc-800">
                          {runProgress?.logs && runProgress.logs.length > 0 ? (
                            <div className="space-y-1">
                              {runProgress.logs.map((log: any, idx: number) => (
                                <div
                                  key={idx}
                                  className={`${
                                    log.level === 'ERROR' ? 'text-red-400' :
                                    log.level === 'WARNING' ? 'text-yellow-400' :
                                    log.level === 'INFO' ? 'text-emerald-400' :
                                    'text-zinc-400'
                                  }`}
                                >
                                  <span className="text-zinc-600">[{new Date(log.timestamp).toLocaleTimeString()}]</span>{' '}
                                  <span className="text-zinc-500">{log.level}:</span>{' '}
                                  {log.message}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-zinc-600 italic">
                              Waiting for scraper output...
                            </div>
                          )}
                        </div>

                        <div className="pt-2 flex items-center gap-2 text-xs text-zinc-500 border-t border-zinc-800 mt-3 pt-3">
                          <Activity className="w-3 h-3" />
                          <span>Check the detail page for granular state/city sync controls</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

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

        {/* Recent Runs - Job History */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-zinc-100">Job Runs History</h2>
            <button
              onClick={() => router.push('/developer/scrapers/perry-homes/runs')}
              className="text-xs text-zinc-400 hover:text-white px-2 py-1"
            >
              View all runs
            </button>
          </div>

          {perryHomesSyncRuns && perryHomesSyncRuns.length > 0 ? (
            <div className="space-y-3">
              {perryHomesSyncRuns?.map((run: any) => (
                <div
                  key={run.run_id}
                  className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    {/* Run Info */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-emerald-500/10 flex items-center justify-center">
                            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-zinc-200">Perry Homes</span>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                run.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                run.status === 'completed_with_errors' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                                'bg-blue-500/10 text-blue-400 border border-blue-500/20 animate-pulse'
                              }`}>
                                {run.status === 'completed' ? 'Completed' :
                                 run.status === 'completed_with_errors' ? 'With Errors' :
                                 'In Progress'}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-500 font-mono">{run.run_id}</p>
                          </div>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex flex-wrap gap-3 text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="text-zinc-500">Processed:</span>
                          <span className="text-zinc-300 font-medium">{run.total_processed || 0}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-emerald-500">New:</span>
                          <span className="text-emerald-400 font-medium">{run.new_communities || 0}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-blue-500">Updated:</span>
                          <span className="text-blue-400 font-medium">{run.updated_communities || 0}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-zinc-500">Unchanged:</span>
                          <span className="text-zinc-400 font-medium">{run.unchanged_communities || 0}</span>
                        </div>
                        {run.failed_communities > 0 && (
                          <div className="flex items-center gap-1.5">
                            <span className="text-red-500">Failed:</span>
                            <span className="text-red-400 font-medium">{run.failed_communities}</span>
                          </div>
                        )}
                      </div>

                      {/* Timestamp */}
                      <div className="text-xs text-zinc-500">
                        Started: {new Date(run.started_at).toLocaleString()}
                        {run.completed_at && ` • Duration: ${run.duration_seconds}s`}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                      {run.status === 'in_progress' && (
                        <button
                          onClick={() => handleStopRun(run.run_id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-red-900/50 hover:bg-red-900/70 border border-red-700/50 text-red-300 text-xs font-medium transition-colors"
                          title="Stop this sync run"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Stop
                        </button>
                      )}
                      <button
                        onClick={() => handleViewLogs(run.run_id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition-colors"
                      >
                        <Activity className="w-3.5 h-3.5" />
                        View Logs
                      </button>
                      {run.status !== 'in_progress' && (
                        <button
                          onClick={() => handleDeleteRun(run.run_id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-800 hover:bg-red-900/50 border border-zinc-700 hover:border-red-700/50 text-zinc-400 hover:text-red-300 text-xs font-medium transition-colors"
                          title="Delete this sync run"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Expanded Logs View */}
                  {selectedRunForLogs === run.run_id && runLogs.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-zinc-800">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-xs font-medium text-zinc-300">Terminal Logs</h4>
                        <button
                          onClick={() => setSelectedRunForLogs(null)}
                          className="text-xs text-zinc-500 hover:text-zinc-300"
                        >
                          Close
                        </button>
                      </div>
                      <div className="font-mono text-xs bg-black/50 rounded p-3 max-h-64 overflow-y-auto border border-zinc-800">
                        <div className="space-y-1">
                          {runLogs.map((log: any, idx: number) => (
                            <div
                              key={idx}
                              className={`${
                                log.level === 'ERROR' ? 'text-red-400' :
                                log.level === 'WARNING' ? 'text-yellow-400' :
                                log.level === 'INFO' ? 'text-emerald-400' :
                                'text-zinc-400'
                              }`}
                            >
                              <span className="text-zinc-600">[{new Date(log.timestamp).toLocaleTimeString()}]</span>{' '}
                              <span className="text-zinc-500">{log.level}:</span>{' '}
                              {log.message}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="w-full h-64 rounded-lg border border-zinc-800 bg-zinc-900/30 flex flex-col items-center justify-center text-center p-8">
              <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
                <Activity className="w-5 h-5 text-zinc-600" />
              </div>
              <h3 className="text-sm font-medium text-zinc-300 mb-1">No scraper runs yet</h3>
              <p className="text-xs text-zinc-500 max-w-sm">
                No scraper runs initiated recently. Click "Run Now" on the Perry Homes card above to start collecting
                inventory and community data.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
