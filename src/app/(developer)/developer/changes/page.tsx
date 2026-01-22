'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  GitPullRequest,
  CheckCircle2,
  XCircle,
  Eye,
  Filter,
  Search,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { changesService, Change } from '@/services/developer/changes.service';

export default function ChangesPage() {
  const searchParams = useSearchParams();
  const jobFilter = searchParams.get('job'); // Get job ID from URL params

  const [changes, setChanges] = useState<Change[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [selectedChanges, setSelectedChanges] = useState<Set<string>>(new Set());

  const fetchChanges = useCallback(async () => {
    try {
      setLoading(true);
      const apiChanges = await changesService.getChanges({
        page: 1,
        page_size: 100,
        status: 'pending', // Only fetch pending changes for review
        job_id: jobFilter || undefined,
      });
      const transformedChanges = apiChanges.map((apiChange) => changesService.transformChange(apiChange));
      setChanges(transformedChanges);
    } catch (error) {
      console.error('Failed to fetch changes:', error);
    } finally {
      setLoading(false);
    }
  }, [jobFilter]);

  useEffect(() => {
    fetchChanges();
  }, [fetchChanges]);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'New Property':
      case 'New Entity':
        return 'text-green-400 bg-green-500/10 border-green-500/20';
      case 'Price Update':
        return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'Status Change':
        return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'Image Update':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'Field Update':
        return 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      default:
        return 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 95) return 'text-green-400';
    if (confidence >= 85) return 'text-yellow-400';
    return 'text-red-400';
  };

  const handleApprove = async (id: string) => {
    try {
      await changesService.approveChange(Number(id));
      // Optimistically update UI
      setChanges(changes.filter((c) => c.id !== id));
      selectedChanges.delete(id);
      setSelectedChanges(new Set(selectedChanges));
      // Refresh from server to ensure consistency
      await fetchChanges();
    } catch (error) {
      console.error('Failed to approve change:', error);
    }
  };

  const handleReject = async (id: string) => {
    try {
      await changesService.rejectChange(Number(id));
      // Optimistically update UI
      setChanges(changes.filter((c) => c.id !== id));
      selectedChanges.delete(id);
      setSelectedChanges(new Set(selectedChanges));
      // Refresh from server to ensure consistency
      await fetchChanges();
    } catch (error) {
      console.error('Failed to reject change:', error);
    }
  };

  const handleBulkApprove = async () => {
    try {
      const changeIds = Array.from(selectedChanges).map((id) => Number(id));
      await changesService.bulkApprove(changeIds);
      // Optimistically update UI
      setChanges(changes.filter((c) => !selectedChanges.has(c.id)));
      setSelectedChanges(new Set());
      // Refresh from server to ensure consistency
      await fetchChanges();
    } catch (error) {
      console.error('Failed to bulk approve changes:', error);
    }
  };

  const handleBulkReject = async () => {
    try {
      const changeIds = Array.from(selectedChanges).map((id) => Number(id));
      await changesService.bulkReject(changeIds);
      // Optimistically update UI
      setChanges(changes.filter((c) => !selectedChanges.has(c.id)));
      setSelectedChanges(new Set());
      // Refresh from server to ensure consistency
      await fetchChanges();
    } catch (error) {
      console.error('Failed to bulk reject changes:', error);
    }
  };

  const toggleSelectChange = (id: string) => {
    const newSelected = new Set(selectedChanges);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedChanges(newSelected);
  };

  const filteredChanges = changes.filter((change) => {
    const matchesSearch =
      change.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      change.jobName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'All' || change.type === typeFilter;
    const matchesReviewed = !change.reviewed;
    return matchesSearch && matchesType && matchesReviewed;
  });

  const pendingCount = changes.filter((c) => !c.reviewed).length;

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-5 border-b border-zinc-800/60 bg-zinc-925/50 flex-shrink-0">
        <div>
          <h1 className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
            Changes Review
            {!loading && pendingCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">
                {pendingCount} pending
              </span>
            )}
            {jobFilter && (
              <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                Job {jobFilter}
              </span>
            )}
          </h1>
          <p className="text-xs text-zinc-500">Review and approve data changes</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchChanges}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 rounded-md hover:bg-zinc-800 transition-colors text-sm font-medium disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          {selectedChanges.size > 0 && (
            <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-400">{selectedChanges.size} selected</span>
            <button
              onClick={handleBulkApprove}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600/10 text-green-400 border border-green-500/20 rounded-md hover:bg-green-600/20 transition-colors text-sm font-medium"
            >
              <CheckCircle2 className="w-4 h-4" />
              Approve All
            </button>
            <button
              onClick={handleBulkReject}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600/10 text-red-400 border border-red-500/20 rounded-md hover:bg-red-600/20 transition-colors text-sm font-medium"
            >
              <XCircle className="w-4 h-4" />
              Reject All
            </button>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 border-b border-zinc-800/40 bg-zinc-925/30 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search changes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-zinc-500" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
            >
              <option>All</option>
              <option>New Property</option>
              <option>New Entity</option>
              <option>Price Update</option>
              <option>Status Change</option>
              <option>Image Update</option>
              <option>Field Update</option>
            </select>
          </div>
        </div>
      </div>

      {/* Changes List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mb-3" />
            <p className="text-sm font-medium text-zinc-400 mb-1">Loading changes...</p>
            <p className="text-xs text-zinc-600">Please wait</p>
          </div>
        ) : filteredChanges.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CheckCircle2 className="w-12 h-12 text-zinc-700 mb-3" />
            <p className="text-sm font-medium text-zinc-400 mb-1">All caught up!</p>
            <p className="text-xs text-zinc-600">
              {jobFilter ? `No pending changes for this job` : 'No pending changes to review'}
            </p>
          </div>
        ) : (
          filteredChanges.map((change) => (
            <div
              key={change.id}
              className={`linear-panel rounded-lg p-4 transition-all ${
                selectedChanges.has(change.id) ? 'border-indigo-500/50 bg-indigo-500/5' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={selectedChanges.has(change.id)}
                  onChange={() => toggleSelectChange(change.id)}
                  className="mt-1 w-4 h-4 rounded border-zinc-700 bg-zinc-900 text-indigo-600 focus:ring-indigo-500/50"
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-sm font-medium text-zinc-100">{change.entity}</span>
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium border ${getTypeColor(change.type)}`}
                        >
                          {change.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-zinc-500">{change.jobName}</span>
                        <span className="text-zinc-700">•</span>
                        <span className="text-zinc-600">{change.id}</span>
                        <span className="text-zinc-700">•</span>
                        <span className="text-zinc-600">{change.timestamp}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <div className="text-right">
                        <div className="text-xs text-zinc-500 mb-0.5">Confidence</div>
                        <div className={`text-sm font-bold ${getConfidenceColor(change.confidence)}`}>
                          {change.confidence}%
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Change Details */}
                  <div className="bg-zinc-950/50 rounded-lg p-3 mb-3">
                    <div className="grid grid-cols-2 gap-3">
                      {change.oldValue && (
                        <div>
                          <div className="text-xs text-zinc-500 mb-1.5 flex items-center gap-1">
                            <XCircle className="w-3 h-3" />
                            Old Value
                          </div>
                          <div className="text-sm text-red-400/80 line-through">{change.oldValue}</div>
                        </div>
                      )}
                      <div className={change.oldValue ? '' : 'col-span-2'}>
                        <div className="text-xs text-zinc-500 mb-1.5 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          New Value
                        </div>
                        <div className="text-sm text-green-400 font-medium">{change.newValue}</div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApprove(change.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600/10 text-green-400 border border-green-500/20 rounded-md hover:bg-green-600/20 transition-colors text-sm font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(change.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600/10 text-red-400 border border-red-500/20 rounded-md hover:bg-red-600/20 transition-colors text-sm font-medium"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 rounded-md hover:bg-zinc-800 transition-colors text-sm font-medium ml-auto">
                      <Eye className="w-4 h-4" />
                      View Details
                    </button>
                  </div>
                </div>
              </div>

              {/* Confidence Warning */}
              {change.confidence < 90 && (
                <div className="mt-3 pt-3 border-t border-zinc-800/40">
                  <div className="flex items-start gap-2 text-xs text-yellow-400/80">
                    <AlertCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    <span>
                      Low confidence score. Please verify this change manually before approving.
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
