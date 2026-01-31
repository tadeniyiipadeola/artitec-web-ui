'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Activity,
  Building2,
  Calendar,
  Clock,
  ChevronDown,
  ChevronUp,
  RefreshCw,
} from 'lucide-react';
import { createBuilderScraperService } from '@/services/developer/builder-scraper.service';

export default function PerryHomesSyncRunsPage() {
  const router = useRouter();
  const [runs, setRuns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRunForLogs, setSelectedRunForLogs] = useState<string | null>(null);
  const [runLogs, setRunLogs] = useState<any[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  useEffect(() => {
    fetchRuns();
  }, []);

  const fetchRuns = async () => {
    try {
      setLoading(true);
      const perryHomesService = createBuilderScraperService('perry-homes');
      const syncRuns = await perryHomesService.getSyncRuns(50); // Fetch more runs
      setRuns(syncRuns);
    } catch (error) {
      console.error('Failed to fetch sync runs:', error);
      setRuns([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewLogs = async (runId: string) => {
    if (selectedRunForLogs === runId) {
      setSelectedRunForLogs(null);
      setRunLogs([]);
      return;
    }

    try {
      setLoadingLogs(true);
      setSelectedRunForLogs(runId);
      const perryHomesService = createBuilderScraperService('perry-homes');
      const logsResponse = await perryHomesService.getSyncLogs(runId, 1000);
      setRunLogs(logsResponse.logs || []);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
      setRunLogs([]);
    } finally {
      setLoadingLogs(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'completed_with_errors':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'in_progress':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20 animate-pulse';
      default:
        return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'completed_with_errors':
        return 'With Errors';
      case 'in_progress':
        return 'In Progress';
      default:
        return status;
    }
  };

  return (
    <div className="w-full bg-black text-zinc-100 p-6 pb-12">
      <div className="max-w-7xl mx-auto space-y-6 pb-12">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-2xl font-semibold text-zinc-100">Perry Homes Sync Runs</h1>
              <p className="text-sm text-zinc-500 mt-1">
                Complete history of all Perry Homes community synchronization runs
              </p>
            </div>
          </div>
          <button
            onClick={fetchRuns}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Stats Summary */}
        {!loading && runs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/50">
              <div className="text-xs text-zinc-500 mb-1">Total Runs</div>
              <div className="text-2xl font-semibold text-zinc-100">{runs.length}</div>
            </div>
            <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/50">
              <div className="text-xs text-zinc-500 mb-1">Total Processed</div>
              <div className="text-2xl font-semibold text-emerald-400">
                {runs.reduce((sum, run) => sum + (run.total_processed || 0), 0)}
              </div>
            </div>
            <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/50">
              <div className="text-xs text-zinc-500 mb-1">New Communities</div>
              <div className="text-2xl font-semibold text-blue-400">
                {runs.reduce((sum, run) => sum + (run.new_communities || 0), 0)}
              </div>
            </div>
            <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/50">
              <div className="text-xs text-zinc-500 mb-1">Total Changes</div>
              <div className="text-2xl font-semibold text-yellow-400">
                {runs.reduce((sum, run) => sum + (run.total_changes || 0), 0)}
              </div>
            </div>
          </div>
        )}

        {/* Runs List */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-6 h-6 animate-spin text-zinc-500" />
          </div>
        ) : runs.length === 0 ? (
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/30 p-12 text-center">
            <Activity className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
            <h3 className="text-lg font-medium text-zinc-300 mb-2">No sync runs found</h3>
            <p className="text-sm text-zinc-500">No Perry Homes sync runs have been executed yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {runs.map((run: any) => (
              <div
                key={run.run_id}
                className="rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 transition-all"
              >
                <div className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    {/* Run Info */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center">
                          <Building2 className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="text-sm font-medium text-zinc-200">Perry Homes</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${getStatusColor(run.status)}`}>
                              {getStatusText(run.status)}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400">
                              {run.sync_type}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-500 font-mono mt-1">{run.run_id}</p>
                        </div>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-xs">
                        <div className="flex flex-col">
                          <span className="text-zinc-500">Processed</span>
                          <span className="text-zinc-300 font-medium">{run.total_processed || 0}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-emerald-500">New</span>
                          <span className="text-emerald-400 font-medium">{run.new_communities || 0}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-blue-500">Updated</span>
                          <span className="text-blue-400 font-medium">{run.updated_communities || 0}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-zinc-500">Unchanged</span>
                          <span className="text-zinc-400 font-medium">{run.unchanged_communities || 0}</span>
                        </div>
                        {run.failed_communities > 0 && (
                          <div className="flex flex-col">
                            <span className="text-red-500">Failed</span>
                            <span className="text-red-400 font-medium">{run.failed_communities}</span>
                          </div>
                        )}
                        <div className="flex flex-col">
                          <span className="text-yellow-500">Changes</span>
                          <span className="text-yellow-400 font-medium">{run.total_changes || 0}</span>
                        </div>
                      </div>

                      {/* Timestamp */}
                      <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{new Date(run.started_at).toLocaleString()}</span>
                        </div>
                        {run.completed_at && (
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Duration: {run.duration_seconds}s</span>
                          </div>
                        )}
                      </div>

                      {/* Error Summary */}
                      {run.error_summary && (
                        <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded p-2">
                          {run.error_summary}
                        </div>
                      )}
                    </div>

                    {/* View Logs Button */}
                    <button
                      onClick={() => handleViewLogs(run.run_id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium transition-colors"
                    >
                      {selectedRunForLogs === run.run_id ? (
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
                  </div>
                </div>

                {/* Expanded Logs View */}
                {selectedRunForLogs === run.run_id && (
                  <div className="border-t border-zinc-800 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-medium text-zinc-300">Terminal Logs</h4>
                      {loadingLogs && (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-zinc-500" />
                      )}
                    </div>
                    {runLogs.length > 0 ? (
                      <div className="font-mono text-xs bg-black/50 rounded p-3 max-h-96 overflow-y-auto border border-zinc-800">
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
                    ) : (
                      <div className="text-xs text-zinc-500 text-center py-4">
                        {loadingLogs ? 'Loading logs...' : 'No logs available for this run'}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
