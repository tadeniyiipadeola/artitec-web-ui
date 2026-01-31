'use client';

import { useState, useEffect } from 'react';
import { X, RefreshCw, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import type { SyncProgress } from '@/services/developer/builder-scraper.service';

interface SyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  syncRunId: string | null;
  syncType: 'all' | 'state' | 'city' | 'community';
  syncTarget?: string; // State name, city name, or community name
  scraperService: any; // BuilderScraperService instance
}

export function SyncModal({ isOpen, onClose, syncRunId, syncType, syncTarget, scraperService }: SyncModalProps) {
  const [progress, setProgress] = useState<SyncProgress | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !syncRunId || !scraperService) {
      setProgress(null);
      setError(null);
      return;
    }

    // Poll for progress updates
    const interval = setInterval(async () => {
      try {
        const data = await scraperService.getSyncProgress(syncRunId);
        setProgress(data);

        // Stop polling when completed or failed
        if (data.status === 'completed' || data.status === 'completed_with_errors') {
          clearInterval(interval);
        }
      } catch (err) {
        console.error('Error fetching sync progress:', err);
        setError('Failed to fetch sync progress');
        clearInterval(interval);
      }
    }, 2000); // Poll every 2 seconds

    // Initial fetch
    scraperService
      .getSyncProgress(syncRunId)
      .then(setProgress)
      .catch((err) => {
        console.error('Error fetching initial sync progress:', err);
        setError('Failed to start sync');
      });

    return () => clearInterval(interval);
  }, [isOpen, syncRunId, scraperService]);

  if (!isOpen) return null;

  const getSyncTitle = () => {
    switch (syncType) {
      case 'all':
        return 'Syncing All Communities';
      case 'state':
        return `Syncing ${syncTarget}`;
      case 'city':
        return `Syncing ${syncTarget}`;
      case 'community':
        return `Syncing ${syncTarget}`;
      default:
        return 'Syncing';
    }
  };

  const getStatusIcon = () => {
    if (!progress) {
      return <RefreshCw className="w-5 h-5 text-brand-400 animate-spin" />;
    }

    switch (progress.status) {
      case 'in_progress':
        return <RefreshCw className="w-5 h-5 text-brand-400 animate-spin" />;
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      case 'completed_with_errors':
        return <AlertCircle className="w-5 h-5 text-yellow-400" />;
      default:
        return <AlertCircle className="w-5 h-5 text-zinc-400" />;
    }
  };

  const getStatusColor = () => {
    if (!progress) return 'text-zinc-400';

    switch (progress.status) {
      case 'in_progress':
        return 'text-brand-400';
      case 'completed':
        return 'text-emerald-400';
      case 'completed_with_errors':
        return 'text-yellow-400';
      default:
        return 'text-zinc-400';
    }
  };

  // Calculate progress percentage based on total_processed
  const progressPercentage = progress
    ? Math.round((progress.total_processed / (progress.total_processed + (progress.total_processed > 0 ? 10 : 1))) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            {getStatusIcon()}
            <h3 className="text-sm font-semibold text-zinc-100">{getSyncTitle()}</h3>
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
        <div className="p-6 space-y-4">
          {error ? (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-xs text-red-400">
              {error}
            </div>
          ) : progress ? (
            <>
              {/* Status */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-400">Status:</span>
                <span className={`font-medium capitalize ${getStatusColor()}`}>
                  {progress.status}
                </span>
              </div>

              {/* Progress Bar */}
              {progress.status === 'in_progress' && (
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                    <span>Progress</span>
                    <span>
                      {progress.total_processed} processed
                    </span>
                  </div>
                  <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-500 transition-all duration-300 animate-pulse"
                      style={{ width: '75%' }}
                    ></div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-2">
                    Syncing communities... {progress.total_changes} changes detected
                  </p>
                </div>
              )}

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-zinc-800/50 border border-zinc-800 rounded">
                  <div className="text-xs text-zinc-500 mb-1">New</div>
                  <div className="text-lg font-semibold text-purple-400">{progress.new_communities}</div>
                </div>
                <div className="p-3 bg-zinc-800/50 border border-zinc-800 rounded">
                  <div className="text-xs text-zinc-500 mb-1">Updated</div>
                  <div className="text-lg font-semibold text-blue-400">{progress.updated_communities}</div>
                </div>
                <div className="p-3 bg-zinc-800/50 border border-zinc-800 rounded">
                  <div className="text-xs text-zinc-500 mb-1">Unchanged</div>
                  <div className="text-lg font-semibold text-green-400">{progress.unchanged_communities}</div>
                </div>
                <div className="p-3 bg-zinc-800/50 border border-zinc-800 rounded">
                  <div className="text-xs text-zinc-500 mb-1">Failed</div>
                  <div className="text-lg font-semibold text-red-400">{progress.failed_communities}</div>
                </div>
              </div>

              {/* Error Summary */}
              {progress.status === 'completed_with_errors' && progress.error_summary && (
                <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded text-xs text-yellow-400">
                  {progress.error_summary}
                </div>
              )}

              {/* Success Message */}
              {progress.status === 'completed' && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded text-xs text-emerald-400">
                  Sync completed successfully! {progress.updated_communities > 0 && `${progress.updated_communities} communities updated with ${progress.total_changes} changes.`}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8">
              <RefreshCw className="w-8 h-8 text-zinc-500 animate-spin mx-auto mb-3" />
              <p className="text-sm text-zinc-400">Starting sync...</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-4 border-t border-zinc-800">
          {progress?.status === 'in_progress' ? (
            <button
              className="px-4 py-2 text-xs font-medium text-zinc-400 bg-zinc-800 rounded hover:bg-zinc-700 transition-colors"
              disabled
            >
              Syncing...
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
