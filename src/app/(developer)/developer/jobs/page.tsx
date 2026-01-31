'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Server,
  Play,
  X,
  Search,
  Filter,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { jobsService, Job } from '@/services/developer/jobs.service';

interface JobLog {
  timestamp: string;
  level: string;
  message: string;
  stage?: string;
}

export default function JobsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [detailPanelOpen, setDetailPanelOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [jobLogs, setJobLogs] = useState<JobLog[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await jobsService.getJobs(1, 50);
      const transformedJobs = response.jobs.map((apiJob) => jobsService.transformJob(apiJob));
      setJobs(transformedJobs);
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteJob = async (jobId: string) => {
    try {
      await jobsService.executeJob(jobId);
      await fetchJobs(); // Refresh the list
    } catch (error) {
      console.error('Failed to execute job:', error);
    }
  };

  const handleCancelJob = async (jobId: string) => {
    try {
      await jobsService.cancelJob(jobId);
      await fetchJobs(); // Refresh the list
    } catch (error) {
      console.error('Failed to cancel job:', error);
    }
  };

  const handleRetryJob = async (jobId: string) => {
    try {
      await jobsService.retryJob(jobId);
      await fetchJobs(); // Refresh the list
    } catch (error) {
      console.error('Failed to retry job:', error);
    }
  };

  const handleReviewChanges = (jobId: string) => {
    // Navigate to changes page with job filter
    router.push(`/developer/changes?job=${jobId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Running':
        return 'text-blue-400 bg-blue-500/10';
      case 'Success':
      case 'Completed':
        return 'text-green-400 bg-green-500/10';
      case 'Failed':
        return 'text-red-400 bg-red-500/10';
      case 'Pending':
        return 'text-yellow-400 bg-yellow-500/10';
      default:
        return 'text-zinc-400 bg-zinc-500/10';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Running':
        return <Clock className="w-3.5 h-3.5 text-blue-400 animate-pulse" />;
      case 'Success':
      case 'Completed':
        return <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />;
      case 'Failed':
        return <XCircle className="w-3.5 h-3.5 text-red-400" />;
      case 'Pending':
        return <AlertCircle className="w-3.5 h-3.5 text-yellow-400" />;
      default:
        return null;
    }
  };

  const fetchJobLogs = async (jobId: string) => {
    try {
      setLogsLoading(true);
      const response = await jobsService.getJobLogs(jobId);

      // Handle different response formats
      let logs = [];
      if (Array.isArray(response)) {
        logs = response;
      } else if (response?.data?.logs && Array.isArray(response.data.logs)) {
        logs = response.data.logs;
      } else if (response?.logs && Array.isArray(response.logs)) {
        logs = response.logs;
      }

      setJobLogs(logs);
    } catch (error) {
      console.error('Failed to fetch job logs:', error);
      setJobLogs([]);
    } finally {
      setLogsLoading(false);
    }
  };

  const handleJobClick = (job: Job) => {
    setSelectedJob(job);
    setDetailPanelOpen(true);
    fetchJobLogs(job.id);
  };

  const formatLogTimestamp = (timestamp: string) => {
    try {
      const date = new Date(timestamp);
      return date.toLocaleTimeString('en-US', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch {
      return timestamp;
    }
  };

  const getLogLevelColor = (level: string) => {
    switch (level.toUpperCase()) {
      case 'SUCCESS':
        return 'text-green-400';
      case 'ERROR':
        return 'text-red-400';
      case 'WARNING':
        return 'text-yellow-400';
      case 'INFO':
        return 'text-zinc-500';
      default:
        return 'text-zinc-500';
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="h-full flex overflow-hidden">
      {/* Job List */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <div className="h-14 flex items-center justify-between px-5 border-b border-zinc-800/60 bg-zinc-925/50 flex-shrink-0">
          <div>
            <h1 className="text-sm font-semibold text-zinc-100">
              Jobs & Queue {!loading && <span className="text-zinc-600">({jobs.length})</span>}
            </h1>
            <p className="text-xs text-zinc-500">Manage collection jobs and monitor progress</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={fetchJobs}
              disabled={loading}
              className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 text-zinc-300 rounded-md hover:bg-zinc-700 transition-colors text-sm font-medium disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Create Job
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-zinc-800/40 bg-zinc-925/30 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-zinc-500" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
              >
                <option>All</option>
                <option>Running</option>
                <option>Success</option>
                <option>Failed</option>
                <option>Pending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Job List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mx-auto mb-3" />
                <p className="text-sm text-zinc-400">Loading jobs...</p>
              </div>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Server className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
                <p className="text-sm text-zinc-400">No jobs found</p>
                <p className="text-xs text-zinc-600 mt-1">
                  {searchQuery || statusFilter !== 'All'
                    ? 'Try adjusting your filters'
                    : 'Create a new job to get started'}
                </p>
              </div>
            </div>
          ) : (
            filteredJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => handleJobClick(job)}
              className={`linear-panel rounded-lg p-4 cursor-pointer transition-all hover:border-indigo-500/30 ${
                selectedJob?.id === job.id ? 'border-indigo-500/50 bg-indigo-500/5' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-zinc-100 truncate">{job.name}</span>
                    <span className="text-xs text-zinc-600">{job.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-500">{job.type}</span>
                    <span className="text-zinc-700">•</span>
                    <span className="text-xs text-zinc-600">{job.startedAt}</span>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1.5 ${getStatusColor(job.status)}`}>
                  {getStatusIcon(job.status)}
                  {job.status}
                </div>
              </div>

              {/* Progress */}
              {job.status === 'Running' && (
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-zinc-500">
                      {job.itemsProcessed} / {job.totalItems} items
                    </span>
                    <span className="text-xs font-medium text-zinc-400">{job.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all duration-500"
                      style={{ width: `${job.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-zinc-500">Changes:</span>
                  <span className="text-zinc-300 font-medium">{job.changes}</span>
                </div>
                {job.errors > 0 && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-zinc-500">Errors:</span>
                    <span className="text-red-400 font-medium">{job.errors}</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 ml-auto">
                  <span className="text-zinc-600">{job.duration}</span>
                </div>
              </div>
            </div>
          ))
        )}
        </div>
      </div>

      {/* Detail Panel */}
      {detailPanelOpen && selectedJob && (
        <div className="w-[450px] border-l border-zinc-800/60 bg-zinc-925/50 flex flex-col h-full overflow-hidden flex-shrink-0">
          {/* Header */}
          <div className="p-4 border-b border-zinc-800/40 flex items-center justify-between flex-shrink-0">
            <h2 className="text-sm font-semibold text-zinc-100">Job Details</h2>
            <button
              onClick={() => setDetailPanelOpen(false)}
              className="p-1 hover:bg-white/5 rounded transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-zinc-400" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Job Info */}
            <div className="linear-panel rounded-lg p-4">
              <div className="text-xs text-zinc-500 mb-2">Job Name</div>
              <div className="text-sm font-medium text-zinc-100 mb-3">{selectedJob.name}</div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Status</div>
                  <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedJob.status)}`}>
                    {getStatusIcon(selectedJob.status)}
                    {selectedJob.status}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Type</div>
                  <div className="text-sm text-zinc-300">{selectedJob.type}</div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2">
              <div className="linear-panel rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-zinc-100">{selectedJob.itemsProcessed}</div>
                <div className="text-xs text-zinc-500">Items</div>
              </div>
              <div className="linear-panel rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-green-400">{selectedJob.changes}</div>
                <div className="text-xs text-zinc-500">Changes</div>
              </div>
              <div className="linear-panel rounded-lg p-3 text-center">
                <div className={`text-lg font-bold ${selectedJob.errors > 0 ? 'text-red-400' : 'text-zinc-400'}`}>
                  {selectedJob.errors}
                </div>
                <div className="text-xs text-zinc-500">Errors</div>
              </div>
            </div>

            {/* Progress */}
            {selectedJob.status === 'Running' && (
              <div className="linear-panel rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-zinc-300">Progress</span>
                  <span className="text-xs font-medium text-indigo-400">{selectedJob.progress}%</span>
                </div>
                <div className="h-2 bg-zinc-900 rounded-full overflow-hidden mb-3">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all duration-500"
                    style={{ width: `${selectedJob.progress}%` }}
                  />
                </div>
                <div className="text-xs text-zinc-500">
                  {selectedJob.itemsProcessed} / {selectedJob.totalItems} items processed
                </div>
              </div>
            )}

            {/* Live Logs */}
            <div className="linear-panel rounded-lg overflow-hidden">
              <div className="p-3 border-b border-zinc-800/40 flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-300">Job Logs</span>
                {logsLoading ? (
                  <RefreshCw className="w-3 h-3 text-zinc-500 animate-spin" />
                ) : (
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${selectedJob?.status === 'Running' ? 'bg-green-500 animate-pulse' : 'bg-zinc-600'} shadow-glow`} />
                    <span className="text-xs text-zinc-500">{jobLogs.length} logs</span>
                  </div>
                )}
              </div>
              <div className="p-3 bg-zinc-950/50 font-mono text-xs max-h-64 overflow-y-auto space-y-0.5">
                {logsLoading ? (
                  <div className="text-center py-8 text-zinc-500">
                    <RefreshCw className="w-4 h-4 animate-spin mx-auto mb-2" />
                    Loading logs...
                  </div>
                ) : jobLogs.length === 0 ? (
                  <div className="text-center py-8 text-zinc-600">
                    No logs available for this job
                  </div>
                ) : (
                  jobLogs.map((log, index) => (
                    <div key={index} className={getLogLevelColor(log.level)}>
                      <span className="text-zinc-600">[{formatLogTimestamp(log.timestamp)}]</span>{' '}
                      {log.level === 'SUCCESS' && '✓ '}
                      {log.level === 'ERROR' && '✗ '}
                      {log.level === 'WARNING' && '⚠ '}
                      {log.message}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              {selectedJob.status === 'Running' && (
                <button
                  onClick={() => handleCancelJob(selectedJob.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-600/10 text-red-400 border border-red-500/20 rounded-md hover:bg-red-600/20 transition-colors text-sm font-medium"
                >
                  <X className="w-4 h-4" />
                  Stop Job
                </button>
              )}
              {selectedJob.status === 'Failed' && (
                <button
                  onClick={() => handleRetryJob(selectedJob.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium"
                >
                  <Play className="w-4 h-4" />
                  Retry
                </button>
              )}
              {selectedJob.status === 'Pending' && (
                <button
                  onClick={() => handleExecuteJob(selectedJob.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium"
                >
                  <Play className="w-4 h-4" />
                  Start Job
                </button>
              )}
              {selectedJob.changes > 0 && (
                <button
                  onClick={() => handleReviewChanges(selectedJob.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600/10 text-green-400 border border-green-500/20 rounded-md hover:bg-green-600/20 transition-colors text-sm font-medium"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Review Changes
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toggle button when panel is closed */}
      {!detailPanelOpen && selectedJob && (
        <button
          onClick={() => setDetailPanelOpen(true)}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-zinc-900 border border-zinc-800 rounded-l-md hover:bg-zinc-800 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-zinc-400" />
        </button>
      )}
    </div>
  );
}
