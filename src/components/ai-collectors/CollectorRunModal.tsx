'use client';

import { useState, useEffect, useRef } from 'react';
import { X, RefreshCw, CheckCircle2, XCircle, AlertCircle, Terminal, ChevronDown } from 'lucide-react';

export interface CollectorLog {
  timestamp: string;
  level: 'info' | 'success' | 'warning' | 'error';
  message: string;
}

export interface CollectorProgress {
  run_id: string;
  collector_id: string;
  collector_name: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  started_at: string;
  completed_at: string | null;
  progress_percentage: number;
  current_step: string;
  entities_found: number;
  entities_created: number;
  entities_updated: number;
  changes_detected: number;
  error_message: string | null;
  logs: CollectorLog[];
}

interface CollectorRunModalProps {
  isOpen: boolean;
  onClose: () => void;
  runId: string | null;
  collectorName: string;
  onProgressUpdate?: (progress: CollectorProgress) => void;
}

export function CollectorRunModal({
  isOpen,
  onClose,
  runId,
  collectorName,
  onProgressUpdate,
}: CollectorRunModalProps) {
  const [progress, setProgress] = useState<CollectorProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || !runId) {
      setProgress(null);
      setError(null);
      return;
    }

    // Simulate real-time progress updates
    const simulateProgress = () => {
      const steps = [
        'Initializing collector...',
        'Connecting to data sources...',
        'Discovering entities...',
        'Analyzing entity data...',
        'Enriching entity metadata...',
        'Validating data quality...',
        'Detecting changes...',
        'Generating change proposals...',
        'Finalizing results...',
        'Completed successfully',
      ];

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;

        const mockProgress: CollectorProgress = {
          run_id: runId,
          collector_id: collectorName.toLowerCase().replace(/ /g, '-'),
          collector_name: collectorName,
          status: currentStep >= steps.length ? 'completed' : 'running',
          started_at: new Date().toISOString(),
          completed_at: currentStep >= steps.length ? new Date().toISOString() : null,
          progress_percentage: Math.min(Math.round((currentStep / steps.length) * 100), 100),
          current_step: steps[Math.min(currentStep, steps.length - 1)],
          entities_found: Math.floor(Math.random() * 50) + currentStep * 5,
          entities_created: Math.floor(Math.random() * 10) + currentStep,
          entities_updated: Math.floor(Math.random() * 15) + currentStep * 2,
          changes_detected: Math.floor(Math.random() * 20) + currentStep * 3,
          error_message: null,
          logs: [
            {
              timestamp: new Date(Date.now() - 30000).toISOString(),
              level: 'info',
              message: `[${collectorName}] Starting collection run...`,
            },
            {
              timestamp: new Date(Date.now() - 28000).toISOString(),
              level: 'info',
              message: 'Initializing AI collector agent',
            },
            {
              timestamp: new Date(Date.now() - 25000).toISOString(),
              level: 'success',
              message: 'Successfully connected to data sources',
            },
            {
              timestamp: new Date(Date.now() - 22000).toISOString(),
              level: 'info',
              message: `Discovered ${Math.floor(Math.random() * 50) + currentStep * 5} potential entities`,
            },
            {
              timestamp: new Date(Date.now() - 18000).toISOString(),
              level: 'info',
              message: 'Analyzing entity attributes and relationships',
            },
            {
              timestamp: new Date(Date.now() - 15000).toISOString(),
              level: 'success',
              message: `Enriched ${Math.floor(Math.random() * 30) + currentStep * 3} entities with additional metadata`,
            },
            {
              timestamp: new Date(Date.now() - 12000).toISOString(),
              level: 'info',
              message: 'Running data quality validation checks',
            },
            {
              timestamp: new Date(Date.now() - 9000).toISOString(),
              level: 'success',
              message: 'Data quality validation passed',
            },
            {
              timestamp: new Date(Date.now() - 6000).toISOString(),
              level: 'info',
              message: `Detected ${Math.floor(Math.random() * 20) + currentStep * 3} changes from previous run`,
            },
            {
              timestamp: new Date(Date.now() - 3000).toISOString(),
              level: 'info',
              message: `Created ${Math.floor(Math.random() * 10) + currentStep} new entities`,
            },
            {
              timestamp: new Date(Date.now() - 1000).toISOString(),
              level: 'info',
              message: `Updated ${Math.floor(Math.random() * 15) + currentStep * 2} existing entities`,
            },
            ...(currentStep >= steps.length
              ? [
                  {
                    timestamp: new Date().toISOString(),
                    level: 'success' as const,
                    message: `Collection run completed successfully! Total: ${Math.floor(Math.random() * 50) + currentStep * 5} entities found, ${Math.floor(Math.random() * 20) + currentStep * 3} changes detected.`,
                  },
                ]
              : []),
          ].slice(-20), // Keep last 20 logs
        };

        setProgress(mockProgress);
        onProgressUpdate?.(mockProgress);

        if (currentStep >= steps.length) {
          clearInterval(interval);
        }
      }, 2000); // Update every 2 seconds

      return () => clearInterval(interval);
    };

    const cleanup = simulateProgress();
    return cleanup;
  }, [isOpen, runId, collectorName, onProgressUpdate]);

  // Auto-scroll to bottom when new logs arrive
  useEffect(() => {
    if (autoScroll && logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [progress?.logs, autoScroll]);

  if (!isOpen) return null;

  const getStatusIcon = () => {
    if (!progress) {
      return <RefreshCw className="w-5 h-5 text-indigo-400 animate-spin" />;
    }

    switch (progress.status) {
      case 'running':
        return <RefreshCw className="w-5 h-5 text-indigo-400 animate-spin" />;
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-400" />;
      default:
        return <AlertCircle className="w-5 h-5 text-zinc-400" />;
    }
  };

  const getStatusColor = () => {
    if (!progress) return 'text-zinc-400';

    switch (progress.status) {
      case 'running':
        return 'text-indigo-400';
      case 'completed':
        return 'text-emerald-400';
      case 'failed':
        return 'text-red-400';
      default:
        return 'text-zinc-400';
    }
  };

  const getLogLevelColor = (level: CollectorLog['level']) => {
    switch (level) {
      case 'success':
        return 'text-emerald-400';
      case 'warning':
        return 'text-yellow-400';
      case 'error':
        return 'text-red-400';
      default:
        return 'text-zinc-400';
    }
  };

  const getLogLevelIcon = (level: CollectorLog['level']) => {
    switch (level) {
      case 'success':
        return '✓';
      case 'warning':
        return '⚠';
      case 'error':
        return '✗';
      default:
        return '•';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl w-full max-w-3xl mx-4 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            {getStatusIcon()}
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">{collectorName}</h3>
              <p className="text-xs text-zinc-500">{progress?.current_step || 'Initializing...'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
            disabled={progress?.status === 'running'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {error ? (
            <div className="p-4">
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-xs text-red-400">
                {error}
              </div>
            </div>
          ) : progress ? (
            <>
              {/* Progress Section */}
              <div className="p-4 border-b border-zinc-800 space-y-4">
                {/* Progress Bar */}
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                    <span className={`font-medium capitalize ${getStatusColor()}`}>{progress.status}</span>
                    <span>{progress.progress_percentage}%</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        progress.status === 'completed'
                          ? 'bg-emerald-500'
                          : progress.status === 'failed'
                          ? 'bg-red-500'
                          : 'bg-indigo-500'
                      }`}
                      style={{ width: `${progress.progress_percentage}%` }}
                    ></div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="p-2 bg-zinc-800/50 border border-zinc-800 rounded">
                    <div className="text-xs text-zinc-500">Found</div>
                    <div className="text-lg font-semibold text-purple-400">{progress.entities_found}</div>
                  </div>
                  <div className="p-2 bg-zinc-800/50 border border-zinc-800 rounded">
                    <div className="text-xs text-zinc-500">Created</div>
                    <div className="text-lg font-semibold text-blue-400">{progress.entities_created}</div>
                  </div>
                  <div className="p-2 bg-zinc-800/50 border border-zinc-800 rounded">
                    <div className="text-xs text-zinc-500">Updated</div>
                    <div className="text-lg font-semibold text-green-400">{progress.entities_updated}</div>
                  </div>
                  <div className="p-2 bg-zinc-800/50 border border-zinc-800 rounded">
                    <div className="text-xs text-zinc-500">Changes</div>
                    <div className="text-lg font-semibold text-amber-400">{progress.changes_detected}</div>
                  </div>
                </div>
              </div>

              {/* Logs Section - Styled like scraper */}
              <div className="flex-1 overflow-hidden flex flex-col">
                <div className="flex items-center justify-between px-4 py-2 bg-zinc-900/50">
                  <h4 className="text-xs font-medium text-zinc-300">Terminal Logs</h4>
                  <label className="flex items-center gap-2 text-xs text-zinc-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoScroll}
                      onChange={(e) => setAutoScroll(e.target.checked)}
                      className="rounded border-zinc-700 bg-zinc-800 text-indigo-500 focus:ring-indigo-500/20"
                    />
                    Auto-scroll
                  </label>
                </div>
                <div className="flex-1 overflow-y-auto font-mono text-xs bg-black/50 border-t border-zinc-800 p-3">
                  <div className="space-y-1">
                    {progress.logs.map((log, idx) => (
                      <div
                        key={idx}
                        className={`${
                          log.level === 'error' ? 'text-red-400' :
                          log.level === 'warning' ? 'text-yellow-400' :
                          log.level === 'success' ? 'text-emerald-400' :
                          'text-zinc-400'
                        }`}
                      >
                        <span className="text-zinc-600">[{formatTime(log.timestamp)}]</span>{' '}
                        <span className="text-zinc-500">{log.level.toUpperCase()}:</span>{' '}
                        {log.message}
                      </div>
                    ))}
                    <div ref={logsEndRef} />
                  </div>
                </div>
              </div>

              {/* Success/Error Message */}
              {progress.status === 'completed' && (
                <div className="p-4 border-t border-zinc-800">
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded text-xs text-emerald-400">
                    Collection completed successfully! Found {progress.entities_found} entities, created{' '}
                    {progress.entities_created} new, updated {progress.entities_updated}, and detected{' '}
                    {progress.changes_detected} changes.
                  </div>
                </div>
              )}

              {progress.status === 'failed' && progress.error_message && (
                <div className="p-4 border-t border-zinc-800">
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-xs text-red-400">
                    {progress.error_message}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="p-8 text-center">
              <RefreshCw className="w-8 h-8 text-zinc-500 animate-spin mx-auto mb-3" />
              <p className="text-sm text-zinc-400">Starting collection...</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-4 border-t border-zinc-800">
          {progress?.status === 'running' ? (
            <button
              className="px-4 py-2 text-xs font-medium text-zinc-400 bg-zinc-800 rounded hover:bg-zinc-700 transition-colors"
              disabled
            >
              Collecting...
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-zinc-100 bg-zinc-800 rounded hover:bg-zinc-700 transition-colors"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
