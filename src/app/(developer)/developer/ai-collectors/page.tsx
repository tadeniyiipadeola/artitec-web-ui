'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Sparkles,
  Brain,
  Bot,
  Database,
  CheckCircle2,
  Activity,
  BarChart2,
  RefreshCw,
  Plus,
  Play,
  Settings2,
  Building2,
  Home,
  Globe,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { aiCollectorsService, type Collector, type CollectorStats, type CollectorRun } from '@/services/developer/ai-collectors.service';
import type { CollectorProgress } from '@/components/ai-collectors/CollectorRunModal';

export default function AICollectorsPage() {
  const [loading, setLoading] = useState(true);
  const [collectors, setCollectors] = useState<Collector[]>([]);
  const [stats, setStats] = useState<CollectorStats | null>(null);
  const [runs, setRuns] = useState<CollectorRun[]>([]);
  const [runningCollectors, setRunningCollectors] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);
  const [selectedRunForLogs, setSelectedRunForLogs] = useState<string | null>(null);
  const [runProgress, setRunProgress] = useState<Record<string, CollectorProgress>>({});
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [showInputModal, setShowInputModal] = useState(false);
  const [selectedCollector, setSelectedCollector] = useState<Collector | null>(null);
  const [inputValues, setInputValues] = useState<Record<string, any>>({});

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [collectorsData, statsData, runsData] = await Promise.all([
        aiCollectorsService.getCollectors(),
        aiCollectorsService.getStats(),
        aiCollectorsService.getCollectorRuns(undefined, 10),
      ]);

      const transformedCollectors = collectorsData.map(c => aiCollectorsService.transformCollector(c));
      const transformedStats = aiCollectorsService.transformStats(statsData);
      const transformedRuns = runsData.map(r => aiCollectorsService.transformRun(r));

      setCollectors(transformedCollectors);
      setStats(transformedStats);
      setRuns(transformedRuns);
    } catch (err: any) {
      console.error('[AICollectors] Failed to fetch data:', err);
      setError(err.message || 'Failed to load AI collectors data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleRunButtonClick = (collector: Collector) => {
    // Check if collector requires input
    if (collector.apiCollector.config?.requires_input) {
      setSelectedCollector(collector);
      setInputValues({});
      setShowInputModal(true);
    } else {
      handleRunCollector(collector.id, collector.name);
    }
  };

  const handleRunCollector = async (collectorId: string, collectorName: string, inputs?: Record<string, any>) => {
    try {
      setRunningCollectors(prev => new Set(prev).add(collectorId));
      const apiRun = await aiCollectorsService.runCollector(collectorId, inputs);
      console.log('[AICollectors] Started run:', apiRun);

      // Create a UI run object and add it to the runs list immediately
      const newRun: CollectorRun = {
        id: apiRun.id,
        collectorId: apiRun.collector_id,
        collectorName: collectorName,
        status: 'running',
        startedAt: 'Just now',
        completedAt: null,
        duration: '—',
        entitiesFound: 0,
        entitiesCreated: 0,
        entitiesUpdated: 0,
        changesDetected: 0,
        errorMessage: null,
        apiRun: apiRun,
      };

      // Add the new run to the top of the runs list
      setRuns(prevRuns => [newRun, ...prevRuns]);

      // Start fetching real logs for this run
      fetchRealLogs(apiRun.id, collectorName, collectorId);

      // Auto-expand logs for the new run
      setSelectedRunForLogs(apiRun.id);
    } catch (err: any) {
      console.error('[AICollectors] Failed to run collector:', err);
      setError(err.message || 'Failed to start collector');
      setRunningCollectors(prev => {
        const next = new Set(prev);
        next.delete(collectorId);
        return next;
      });
    }
  };

  const handleViewLogs = async (runId: string) => {
    if (selectedRunForLogs === runId) {
      setSelectedRunForLogs(null);
    } else {
      setLoadingLogs(true);
      setSelectedRunForLogs(runId);

      // Fetch logs if not already in progress
      if (!runProgress[runId]) {
        try {
          const logsData = await aiCollectorsService.getRunLogs(runId, 1000);

          // Transform logs into UI format
          const uiLogs = logsData.map((log: any) => ({
            level: log.level.toLowerCase(),
            message: log.message,
            timestamp: log.timestamp,
          }));

          // Create a progress entry for this run with the logs
          const run = runs.find(r => r.id === runId);
          if (run) {
            setRunProgress(prev => ({
              ...prev,
              [runId]: {
                run_id: runId,
                collector_id: run.collectorId,
                collector_name: run.collectorId,
                status: run.status as any,
                started_at: run.startedAt || '',
                completed_at: run.completedAt,
                progress_percentage: 100,
                current_step: run.status === 'failed' ? 'Failed' : 'Completed',
                entities_found: run.entitiesFound,
                entities_created: run.entitiesCreated || 0,
                entities_updated: run.entitiesUpdated || 0,
                changes_detected: run.changesDetected,
                error_message: run.errorMessage,
                logs: uiLogs,
              },
            }));
          }
        } catch (err: any) {
          console.error('[AICollectors] Error fetching logs:', err);
        }
      }

      setLoadingLogs(false);
    }
  };

  const fetchRealLogs = (runId: string, collectorName: string, collectorId: string) => {
    let pollCount = 0;
    const maxPolls = 60; // Poll for up to 2 minutes (60 * 2 seconds = 120 seconds)

    const interval = setInterval(async () => {
      try {
        pollCount++;

        // Fetch real logs from the backend
        const logs = await aiCollectorsService.getRunLogs(runId);
        console.log('[AICollectors] Fetched logs for run:', runId, 'Count:', logs.length);

        // Convert backend log format to UI log format
        const uiLogs = logs.map(log => ({
          timestamp: log.timestamp,
          level: log.level as 'info' | 'success' | 'warning' | 'error',
          message: log.message,
        }));

        // Estimate progress based on log keywords
        let progressPercentage = 10;
        let currentStep = 'Initializing...';
        let status: 'pending' | 'running' | 'completed' | 'failed' = 'running';

        const lastLog = logs[logs.length - 1];
        if (lastLog) {
          const msg = lastLog.message.toLowerCase();
          if (msg.includes('starting') || msg.includes('initializ')) {
            progressPercentage = 10;
            currentStep = 'Initializing collector...';
          } else if (msg.includes('connect')) {
            progressPercentage = 20;
            currentStep = 'Connecting to data sources...';
          } else if (msg.includes('discover')) {
            progressPercentage = 40;
            currentStep = 'Discovering entities...';
          } else if (msg.includes('enrich') || msg.includes('analyz')) {
            progressPercentage = 60;
            currentStep = 'Enriching entity data...';
          } else if (msg.includes('validat')) {
            progressPercentage = 70;
            currentStep = 'Validating data...';
          } else if (msg.includes('detect') || msg.includes('chang')) {
            progressPercentage = 85;
            currentStep = 'Detecting changes...';
          } else if (msg.includes('complet') || msg.includes('success')) {
            progressPercentage = 100;
            currentStep = 'Completed successfully';
            status = 'completed';
          } else if (msg.includes('error') || msg.includes('fail')) {
            status = 'failed';
            currentStep = 'Failed';
          }
        }

        // Extract stats from logs
        let entitiesFound = 0;
        let entitiesCreated = 0;
        let entitiesUpdated = 0;
        let changesDetected = 0;

        logs.forEach(log => {
          const msg = log.message;
          const foundMatch = msg.match(/(\d+)\s+(entities|communities|builders)/i);
          if (foundMatch && msg.toLowerCase().includes('found')) {
            entitiesFound = Math.max(entitiesFound, parseInt(foundMatch[1]));
          }
          const createdMatch = msg.match(/(\d+)\s+created/i);
          if (createdMatch) {
            entitiesCreated = Math.max(entitiesCreated, parseInt(createdMatch[1]));
          }
          const updatedMatch = msg.match(/(\d+)\s+updated/i);
          if (updatedMatch) {
            entitiesUpdated = Math.max(entitiesUpdated, parseInt(updatedMatch[1]));
          }
          const changesMatch = msg.match(/(\d+)\s+changes/i);
          if (changesMatch) {
            changesDetected = Math.max(changesDetected, parseInt(changesMatch[1]));
          }
        });

        const progress: CollectorProgress = {
          run_id: runId,
          collector_id: collectorId,
          collector_name: collectorName,
          status,
          started_at: new Date().toISOString(),
          completed_at: status === 'completed' ? new Date().toISOString() : null,
          progress_percentage: progressPercentage,
          current_step: currentStep,
          entities_found: entitiesFound,
          entities_created: entitiesCreated,
          entities_updated: entitiesUpdated,
          changes_detected: changesDetected,
          error_message: status === 'failed' ? lastLog?.message || 'Collection failed' : null,
          logs: uiLogs,
        };

        setRunProgress(prev => ({
          ...prev,
          [runId]: progress,
        }));

        // Update run in the list
        setRuns(prevRuns =>
          prevRuns.map(run =>
            run.id === runId
              ? {
                  ...run,
                  status,
                  completedAt: status === 'completed' ? 'Just now' : null,
                  entitiesFound,
                  entitiesCreated,
                  entitiesUpdated,
                  changesDetected,
                  errorMessage: progress.error_message,
                }
              : run
          )
        );

        // Stop polling if completed, failed, or max polls reached
        if (status === 'completed' || status === 'failed' || pollCount >= maxPolls) {
          clearInterval(interval);
          setRunningCollectors(prev => {
            const next = new Set(prev);
            next.delete(collectorId);
            return next;
          });
        }
      } catch (err: any) {
        console.error('[AICollectors] Error fetching logs:', err);
        // Don't stop polling on error - the run might still be going
        if (pollCount >= maxPolls) {
          clearInterval(interval);
          setRunningCollectors(prev => {
            const next = new Set(prev);
            next.delete(collectorId);
            return next;
          });
        }
      }
    }, 2000); // Poll every 2 seconds
  };

  const getIconComponent = (iconName: string) => {
    const icons: Record<string, any> = {
      Building2,
      Home,
      CheckCircle2,
      Globe,
      Bot,
    };
    return icons[iconName] || Bot;
  };

  const getStatusIndicator = (status: string) => {
    switch (status) {
      case 'active':
        return <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"></span>;
      case 'running':
        return <span className="flex h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.4)] animate-pulse"></span>;
      case 'error':
        return <span className="flex h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]"></span>;
      default:
        return (
          <div className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-500 border border-zinc-700">
            Idle
          </div>
        );
    }
  };

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="h-20 px-8 flex items-center justify-between border-b border-zinc-800/50 bg-black/50 backdrop-blur-md">
        <div>
          <h1 className="text-xl font-medium text-zinc-100 tracking-tight">AI Collectors</h1>
          <p className="text-sm text-zinc-500">Intelligent data collection using AI agents</p>
        </div>
        <button
          onClick={fetchData}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-1.5 rounded bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-zinc-300 text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Content */}
      <div className="p-8 space-y-10">
        {/* Stats Grid */}
        {error && (
          <div className="p-4 rounded-lg border border-red-900 bg-red-950/20 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <div>
              <p className="text-sm font-medium text-red-200">Failed to load AI collectors</p>
              <p className="text-xs text-red-400 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
            <div className="w-8 h-8 rounded bg-purple-500/10 flex items-center justify-center mb-3">
              <Brain className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-semibold text-zinc-100 tracking-tight">
              {loading ? '...' : stats ? `${stats.activeCollectors}/${stats.totalCollectors}` : '0/0'}
            </div>
            <div className="text-xs text-zinc-500 mt-1 font-medium">Active Collectors</div>
          </div>

          <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
            <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-semibold text-zinc-100 tracking-tight">
              {loading ? '...' : stats?.totalRuns.toLocaleString() || '0'}
            </div>
            <div className="text-xs text-zinc-500 mt-1 font-medium">Total Runs</div>
          </div>

          <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
            <div className="w-8 h-8 rounded bg-amber-500/10 flex items-center justify-center mb-3">
              <BarChart2 className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-semibold text-zinc-100 tracking-tight">
              {loading ? '...' : stats ? `${stats.successRate}%` : '0%'}
            </div>
            <div className="text-xs text-zinc-500 mt-1 font-medium">Success Rate</div>
          </div>

          <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
            <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center mb-3">
              <Database className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-semibold text-zinc-100 tracking-tight">
              {loading ? '...' : stats?.totalEntitiesCollected.toLocaleString() || '0'}
            </div>
            <div className="text-xs text-zinc-500 mt-1 font-medium">Entities Collected</div>
          </div>
        </div>

        {/* AI Collectors Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-zinc-100">AI Collection Agents</h2>
            <button className="text-xs text-zinc-400 hover:text-white px-2 py-1">View All</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* Add New Collector Card */}
            <button className="relative group p-6 rounded-lg border border-dashed border-zinc-700 hover:border-zinc-500 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all flex flex-col items-center justify-center gap-3 h-full min-h-[160px] text-center">
              <div className="w-10 h-10 rounded-full bg-zinc-800 group-hover:bg-zinc-700 flex items-center justify-center transition-colors">
                <Plus className="w-5 h-5 text-zinc-400 group-hover:text-white" />
              </div>
              <div className="space-y-1">
                <span className="block text-sm font-medium text-zinc-200">Add AI Collector</span>
                <span className="block text-xs text-zinc-500">Configure a new AI agent</span>
              </div>
            </button>

            {/* Dynamic Collector Cards */}
            {collectors.map((collector) => {
              const IconComponent = getIconComponent(collector.icon);
              const isRunning = runningCollectors.has(collector.id);
              const isActive = collector.status === 'active' || collector.status === 'running';

              return (
                <div
                  key={collector.id}
                  className="p-5 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition-all relative overflow-hidden group cursor-pointer"
                >
                  {isActive && (
                    <div className="absolute top-0 right-0 p-4 opacity-50">
                      <IconComponent className="w-14 h-14 text-zinc-700 group-hover:text-zinc-600 transition-colors transform rotate-12 scale-150" />
                    </div>
                  )}

                  <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300">
                            <IconComponent className="w-3.5 h-3.5" />
                          </div>
                          <h3 className="font-medium text-zinc-200">{collector.name}</h3>
                        </div>
                        {getStatusIndicator(collector.status)}
                      </div>
                      <p className="text-xs text-zinc-500 mb-3">{collector.description}</p>

                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {collector.capabilities.map((capability, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700"
                          >
                            {capability}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                      <span className="text-[10px] text-zinc-500">
                        {collector.lastRun ? `Last run: ${collector.lastRun}` : 'Never run'}
                      </span>
                      {collector.status === 'idle' || collector.status === 'active' ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRunButtonClick(collector);
                          }}
                          disabled={isRunning}
                          className="flex items-center gap-1.5 px-2 py-1 rounded bg-zinc-100 hover:bg-white text-black text-[10px] font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Play className={`w-2.5 h-2.5 ${isRunning ? 'animate-pulse' : ''}`} />
                          {isRunning ? 'Running...' : 'Run Now'}
                        </button>
                      ) : (
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                        >
                          <Settings2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-zinc-100">Recent AI Collection Runs</h2>
            <button className="text-xs text-zinc-400 hover:text-white px-2 py-1">View all runs</button>
          </div>

          {runs.length === 0 ? (
            <div className="w-full h-64 rounded-lg border border-zinc-800 bg-zinc-900/30 flex flex-col items-center justify-center text-center p-8">
              <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
                <Activity className="w-5 h-5 text-zinc-600" />
              </div>
              <h3 className="text-sm font-medium text-zinc-300 mb-1">No recent runs</h3>
              <p className="text-xs text-zinc-500 max-w-sm">
                No AI collection runs initiated recently. Click &quot;Run Now&quot; on an agent card above to start
                collecting data.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {runs.map((run) => {
                const statusColors = {
                  pending: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
                  running: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
                  completed: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
                  failed: 'text-red-400 bg-red-500/10 border-red-500/20',
                };

                const progress = runProgress[run.id];
                // Show View Logs button for any completed or failed run (they should have logs)
                // Or if we already have logs in progress
                const hasLogs = run.status === 'completed' || run.status === 'failed' || (progress && progress.logs && progress.logs.length > 0);

                return (
                  <div
                    key={run.id}
                    className="rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 transition-all"
                  >
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        {/* Run Info */}
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center">
                              <Bot className="w-4 h-4 text-zinc-400" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-3 flex-wrap">
                                <span className="text-sm font-medium text-zinc-200">{run.collectorName}</span>
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                                    statusColors[run.status]
                                  }`}
                                >
                                  {run.status.charAt(0).toUpperCase() + run.status.slice(1)}
                                </span>
                              </div>
                              <p className="text-xs text-zinc-500 mt-1">{run.startedAt}</p>
                            </div>
                          </div>

                          {/* Progress Bar (if running) */}
                          {progress && run.status === 'running' && (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-xs text-zinc-400">
                                <span>{progress.current_step}</span>
                                <span>{progress.progress_percentage}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-blue-500 transition-all duration-500"
                                  style={{ width: `${progress.progress_percentage}%` }}
                                ></div>
                              </div>
                            </div>
                          )}

                          {/* Stats Grid */}
                          {(run.status === 'completed' || progress) && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                              <div className="flex flex-col">
                                <span className="text-zinc-500">Found</span>
                                <span className="text-purple-400 font-medium">
                                  {progress?.entities_found || run.entitiesFound}
                                </span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-zinc-500">Created</span>
                                <span className="text-blue-400 font-medium">
                                  {progress?.entities_created || run.entitiesCreated}
                                </span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-zinc-500">Updated</span>
                                <span className="text-green-400 font-medium">
                                  {progress?.entities_updated || run.entitiesUpdated}
                                </span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-zinc-500">Changes</span>
                                <span className="text-amber-400 font-medium">
                                  {progress?.changes_detected || run.changesDetected}
                                </span>
                              </div>
                            </div>
                          )}

                          {/* Error Message */}
                          {run.status === 'failed' && run.errorMessage && (
                            <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded p-2">
                              {run.errorMessage}
                            </div>
                          )}
                        </div>

                        {/* View Logs Button */}
                        {hasLogs && (
                          <button
                            onClick={() => handleViewLogs(run.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition-colors"
                          >
                            {selectedRunForLogs === run.id ? (
                              <>
                                <ChevronUp className="w-3.5 h-3.5" />
                                Hide Logs
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3.5 h-3.5" />
                                View Logs
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Expanded Logs View */}
                    {selectedRunForLogs === run.id && hasLogs && (
                      <div className="border-t border-zinc-800 p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-xs font-medium text-zinc-300">Terminal Logs</h4>
                          {loadingLogs && (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin text-zinc-500" />
                          )}
                        </div>
                        <div className="font-mono text-xs bg-black/50 rounded p-3 max-h-96 overflow-y-auto border border-zinc-800">
                          <div className="space-y-1">
                            {progress?.logs?.length > 0 ? (
                              progress.logs.map((log: any, idx: number) => (
                                <div
                                  key={idx}
                                  className={`${
                                    log.level === 'error' ? 'text-red-400' :
                                    log.level === 'warning' ? 'text-yellow-400' :
                                    log.level === 'success' ? 'text-emerald-400' :
                                    'text-zinc-400'
                                  }`}
                                >
                                  <span className="text-zinc-600">[{new Date(log.timestamp).toLocaleTimeString()}]</span>{' '}
                                  <span className="text-zinc-500">{log.level.toUpperCase()}:</span>{' '}
                                  {log.message}
                                </div>
                              ))
                            ) : (
                              <div className="text-zinc-500 text-center py-4">
                                {loadingLogs ? 'Loading logs...' : 'No logs available'}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Input Modal */}
      {showInputModal && selectedCollector && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-zinc-100">{selectedCollector.name}</h3>
              <button
                onClick={() => {
                  setShowInputModal(false);
                  setSelectedCollector(null);
                  setInputValues({});
                }}
                className="text-zinc-500 hover:text-zinc-300"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-zinc-400">{selectedCollector.description}</p>

            <div className="space-y-3">
              {selectedCollector.apiCollector.config?.input_fields?.map((field: any) => (
                <div key={field.name} className="space-y-1.5">
                  <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                    {field.label}
                    {field.required && <span className="text-red-400 text-xs">*</span>}
                  </label>
                  <p className="text-xs text-zinc-500">{field.description}</p>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.required}
                    value={inputValues[field.name] || ''}
                    onChange={(e) => setInputValues(prev => ({
                      ...prev,
                      [field.name]: field.type === 'number' ? (e.target.value ? Number(e.target.value) : '') : e.target.value
                    }))}
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-zinc-600"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => {
                  setShowInputModal(false);
                  setSelectedCollector(null);
                  setInputValues({});
                }}
                className="flex-1 px-4 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Validate required fields
                  const requiredFields = selectedCollector.apiCollector.config?.input_fields?.filter((f: any) => f.required) || [];
                  const missingFields = requiredFields.filter((f: any) => !inputValues[f.name]);

                  if (missingFields.length > 0) {
                    alert(`Please fill in all required fields: ${missingFields.map((f: any) => f.label).join(', ')}`);
                    return;
                  }

                  // Filter out empty optional values
                  const cleanedInputs = Object.fromEntries(
                    Object.entries(inputValues).filter(([_, value]) => value !== '' && value !== null && value !== undefined)
                  );

                  setShowInputModal(false);
                  handleRunCollector(selectedCollector.id, selectedCollector.name, cleanedInputs);
                  setSelectedCollector(null);
                  setInputValues({});
                }}
                className="flex-1 px-4 py-2 rounded bg-white hover:bg-zinc-100 text-black text-sm font-semibold transition-colors"
              >
                Run Collector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
