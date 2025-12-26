'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useCommunityData, ReportedComment } from '../context/CommunityDataContext';

export default function ReportedCommentsPage() {
  const router = useRouter();
  const params = useParams();
  const communityId = params.id as string;
  const { reports, updateReport, getThreadById } = useCommunityData();

  const [filterStatus, setFilterStatus] = useState<'all' | ReportedComment['status']>('all');
  const [filterReason, setFilterReason] = useState<'all' | ReportedComment['reportReason']>('all');
  const [selectedReport, setSelectedReport] = useState<ReportedComment | null>(null);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionForm, setActionForm] = useState({
    action: 'none' as ReportedComment['actionTaken'],
    adminNotes: ''
  });

  const reportReasons = [
    { key: 'all', label: 'All Reasons', color: 'gray' },
    { key: 'spam', label: 'Spam', color: 'yellow' },
    { key: 'harassment', label: 'Harassment', color: 'red' },
    { key: 'hate_speech', label: 'Hate Speech', color: 'red' },
    { key: 'inappropriate', label: 'Inappropriate', color: 'orange' },
    { key: 'misinformation', label: 'Misinformation', color: 'purple' },
    { key: 'other', label: 'Other', color: 'gray' }
  ];

  const getReasonColor = (reason: string) => {
    const r = reportReasons.find(rr => rr.key === reason);
    return r?.color || 'gray';
  };

  const getStatusColor = (status: ReportedComment['status']) => {
    switch (status) {
      case 'pending':
        return 'yellow';
      case 'reviewed':
        return 'blue';
      case 'dismissed':
        return 'gray';
      case 'action_taken':
        return 'green';
      default:
        return 'gray';
    }
  };

  const filteredReports = reports.filter(report => {
    if (filterStatus !== 'all' && report.status !== filterStatus) return false;
    if (filterReason !== 'all' && report.reportReason !== filterReason) return false;
    return true;
  });

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    reviewed: reports.filter(r => r.status === 'reviewed').length,
    actionTaken: reports.filter(r => r.status === 'action_taken').length
  };

  const handleViewInThread = (report: ReportedComment) => {
    if (report.postType === 'thread' && report.threadId) {
      router.push(`/homefeed/profiles/community/${communityId}/admin/threads`);
      // In a real app, you would pass thread ID and scroll to the specific reply
    }
  };

  const handleTakeAction = () => {
    if (!selectedReport) return;

    updateReport(selectedReport.id, {
      status: 'action_taken',
      actionTaken: actionForm.action,
      adminNotes: actionForm.adminNotes
    }, 'Current User');

    setSelectedReport(null);
    setShowActionModal(false);
    setActionForm({ action: 'none', adminNotes: '' });
  };

  const handleDismissReport = (reportId: number) => {
    updateReport(reportId, {
      status: 'dismissed',
      adminNotes: 'Report dismissed - no violation found'
    }, 'Current User');
  };

  const handleMarkReviewed = (reportId: number) => {
    updateReport(reportId, {
      status: 'reviewed'
    }, 'Current User');
  };

  const formatRelativeTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="flex flex-col h-screen bg-[#fafafa] overflow-hidden" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 shrink-0">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Reported Comments</h1>
          <p className="text-sm text-gray-500 mt-1 font-light">Review and moderate flagged comments from community members</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <div className="text-2xl font-bold text-slate-900">{stats.total}</div>
              <div className="text-sm text-gray-500 mt-1">Total Reports</div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
              <div className="text-sm text-gray-500 mt-1">Pending Review</div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <div className="text-2xl font-bold text-blue-600">{stats.reviewed}</div>
              <div className="text-sm text-gray-500 mt-1">Reviewed</div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
              <div className="text-2xl font-bold text-green-600">{stats.actionTaken}</div>
              <div className="text-sm text-gray-500 mt-1">Action Taken</div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex flex-wrap gap-4">
              <div>
                <label className="text-xs font-medium text-gray-700 mb-2 block">Status</label>
                <div className="flex gap-2">
                  {['all', 'pending', 'reviewed', 'dismissed', 'action_taken'].map(status => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status as any)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        filterStatus === status
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {status === 'action_taken' ? 'Action Taken' : status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <label className="text-xs font-medium text-gray-700 mb-2 block">Reason</label>
                <div className="flex gap-2 flex-wrap">
                  {reportReasons.map(reason => (
                    <button
                      key={reason.key}
                      onClick={() => setFilterReason(reason.key as any)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        filterReason === reason.key
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {reason.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Reports List */}
          <div className="space-y-3">
            {filteredReports.length === 0 ? (
              <div className="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No reported comments</h3>
                <p className="text-sm text-gray-500">There are no reports matching your current filters</p>
              </div>
            ) : (
              filteredReports.map(report => (
                <div
                  key={report.id}
                  className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start gap-4">
                    {/* Status Indicator */}
                    <div className={`w-1 h-full rounded-full bg-${getStatusColor(report.status)}-500 shrink-0`}></div>

                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium bg-${getStatusColor(report.status)}-100 text-${getStatusColor(report.status)}-700`}>
                              {report.status.replace('_', ' ').toUpperCase()}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium bg-${getReasonColor(report.reportReason)}-100 text-${getReasonColor(report.reportReason)}-700`}>
                              {reportReasons.find(r => r.key === report.reportReason)?.label}
                            </span>
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                              {report.postType}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 mb-3">
                            Reported {formatRelativeTime(report.reportedAt)} • From: <span className="font-medium">{report.postTitle}</span>
                          </div>
                        </div>
                        {report.postType === 'thread' && report.threadId && (
                          <button
                            onClick={() => handleViewInThread(report)}
                            className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-200 transition-colors flex items-center gap-1"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            View in Thread
                          </button>
                        )}
                      </div>

                      {/* Reported Comment */}
                      <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4 rounded">
                        <div className="flex items-start gap-3 mb-2">
                          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-semibold text-xs shrink-0">
                            {report.commentAuthor.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-slate-900 mb-1">{report.commentAuthor.name}</div>
                            <p className="text-sm text-gray-700 leading-relaxed">{report.commentContent}</p>
                          </div>
                        </div>
                      </div>

                      {/* Reporter Info */}
                      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4 rounded">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-xs shrink-0">
                            {report.reporter.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-blue-700 font-medium mb-1">Reported by {report.reporter.name}</div>
                            {report.reportDetails && (
                              <p className="text-sm text-gray-700 italic">"{report.reportDetails}"</p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Admin Notes (if any) */}
                      {report.adminNotes && (
                        <div className="bg-purple-50 border-l-4 border-purple-400 p-4 mb-4 rounded">
                          <div className="text-xs text-purple-700 font-medium mb-1">Admin Notes</div>
                          <p className="text-sm text-gray-700">{report.adminNotes}</p>
                          {report.actionTaken && report.actionTaken !== 'none' && (
                            <div className="mt-2">
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-200 text-purple-800">
                                Action: {report.actionTaken.replace('_', ' ').toUpperCase()}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Actions */}
                      {report.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedReport(report);
                              setShowActionModal(true);
                            }}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors shadow-sm"
                          >
                            Take Action
                          </button>
                          <button
                            onClick={() => handleMarkReviewed(report.id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                          >
                            Mark Reviewed
                          </button>
                          <button
                            onClick={() => handleDismissReport(report.id)}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                          >
                            Dismiss Report
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Action Modal */}
      {showActionModal && selectedReport && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">Take Moderation Action</h3>
              <button
                onClick={() => {
                  setShowActionModal(false);
                  setActionForm({ action: 'none', adminNotes: '' });
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Reported Comment Preview */}
            <div className="bg-gray-50 border border-gray-200 p-4 mb-4 rounded-lg">
              <div className="text-xs text-gray-500 mb-2">Reported Comment</div>
              <p className="text-sm text-gray-700 font-medium">"{selectedReport.commentContent}"</p>
              <div className="text-xs text-gray-500 mt-2">
                By {selectedReport.commentAuthor.name} • {reportReasons.find(r => r.key === selectedReport.reportReason)?.label}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Action to Take</label>
                <select
                  value={actionForm.action}
                  onChange={(e) => setActionForm({ ...actionForm, action: e.target.value as ReportedComment['actionTaken'] })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="none">No Action (Keep Comment)</option>
                  <option value="deleted">Delete Comment</option>
                  <option value="warned">Warn User</option>
                  <option value="banned">Ban User</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Notes</label>
                <textarea
                  value={actionForm.adminNotes}
                  onChange={(e) => setActionForm({ ...actionForm, adminNotes: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  rows={4}
                  placeholder="Document your decision and reasoning..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowActionModal(false);
                  setActionForm({ action: 'none', adminNotes: '' });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleTakeAction}
                className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors shadow-sm"
              >
                Confirm Action
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
