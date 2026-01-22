'use client';

import { useState } from 'react';
import { useCommunityData, Thread, Reply } from '../context/CommunityDataContext';

export default function ThreadsPage() {
  const { threads, addThread, updateThread, addReply, reportComment, reports, updateReport } = useCommunityData();

  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'closed' | 'pinned' | 'reported'>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedThread, setSelectedThread] = useState<Thread | null>(null);
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showReportDetailsModal, setShowReportDetailsModal] = useState(false);
  const [selectedReportDetails, setSelectedReportDetails] = useState<any>(null);
  const [reportingReply, setReportingReply] = useState<{threadId: number; reply: Reply} | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [newThreadForm, setNewThreadForm] = useState({
    title: '',
    category: 'general' as Thread['category'],
    content: ''
  });
  const [reportForm, setReportForm] = useState({
    reason: 'spam' as 'spam' | 'harassment' | 'hate_speech' | 'inappropriate' | 'misinformation' | 'other',
    details: ''
  });

  const categories = [
    { key: 'general', label: 'General', color: 'blue' },
    { key: 'maintenance', label: 'Maintenance', color: 'orange' },
    { key: 'events', label: 'Events', color: 'purple' },
    { key: 'complaints', label: 'Complaints', color: 'red' },
    { key: 'suggestions', label: 'Suggestions', color: 'emerald' }
  ];

  const reportReasons = [
    { key: 'spam', label: 'Spam' },
    { key: 'harassment', label: 'Harassment' },
    { key: 'hate_speech', label: 'Hate Speech' },
    { key: 'inappropriate', label: 'Inappropriate Content' },
    { key: 'misinformation', label: 'Misinformation' },
    { key: 'other', label: 'Other' }
  ];

  const getCategoryColor = (category: string) => {
    const colorMap: Record<string, string> = {
      'suggestions': 'emerald',
      'maintenance': 'orange',
      'events': 'purple',
      'complaints': 'red',
      'general': 'blue'
    };
    return colorMap[category] || 'gray';
  };

  // Helper to get reports for a specific reply
  const getReportsForReply = (threadId: number, replyId: number) => {
    return reports.filter(r => r.threadId === threadId && r.replyId === replyId && r.status === 'pending');
  };

  // Helper to check if thread has reported replies
  const threadHasReportedReplies = (thread: Thread) => {
    return thread.replies.some(reply => getReportsForReply(thread.id, reply.id).length > 0);
  };

  const filteredThreads = threads.filter(thread => {
    if (filterStatus === 'reported') return threadHasReportedReplies(thread);
    if (filterStatus === 'pinned') return thread.isPinned;
    if (filterStatus !== 'all' && thread.status !== filterStatus) return false;
    if (filterCategory !== 'all' && thread.category !== filterCategory) return false;
    return true;
  });

  const stats = {
    total: threads.length,
    active: threads.filter(t => t.status === 'open').length,
    closed: threads.filter(t => t.status === 'closed').length,
    totalReplies: threads.reduce((sum, t) => sum + t.replies.length, 0)
  };

  const handleCreateThread = () => {
    if (!newThreadForm.title.trim() || !newThreadForm.content.trim()) return;

    const newThread: Thread = {
      id: threads.length + 1,
      title: newThreadForm.title,
      content: newThreadForm.content,
      author: 'Current User',
      authorAvatar: 'CU',
      category: newThreadForm.category,
      status: 'open',
      replies: [],
      views: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    addThread(newThread, 'Current User');
    setNewThreadForm({ title: '', category: 'general', content: '' });
    setShowNewThreadModal(false);
  };

  const handleReply = () => {
    if (!selectedThread || !replyContent.trim()) return;

    const newReply: Reply = {
      id: selectedThread.replies.length + 1,
      author: 'Current User',
      authorAvatar: 'CU',
      content: replyContent,
      createdAt: new Date().toISOString(),
      likes: 0
    };

    addReply(selectedThread.id, newReply, 'Current User');

    // Update selectedThread to reflect the new reply
    const updatedThread = {
      ...selectedThread,
      replies: [...selectedThread.replies, newReply],
      updatedAt: new Date().toISOString()
    };
    setSelectedThread(updatedThread);
    setReplyContent('');
  };

  const handleReportReply = (thread: Thread, reply: Reply) => {
    setReportingReply({ threadId: thread.id, reply });
    setShowReportModal(true);
  };

  const handleSubmitReport = () => {
    if (!reportingReply) return;

    reportComment({
      commentId: `c${reportingReply.reply.id}`,
      threadId: reportingReply.threadId,
      replyId: reportingReply.reply.id,
      commentContent: reportingReply.reply.content,
      commentAuthor: {
        id: `u${reportingReply.reply.id}`,
        name: reportingReply.reply.author,
        avatar: reportingReply.reply.authorAvatar
      },
      postTitle: threads.find(t => t.id === reportingReply.threadId)?.title || '',
      postType: 'thread',
      reporter: {
        id: 'current-user',
        name: 'Current User',
        avatar: 'CU'
      },
      reportReason: reportForm.reason,
      reportDetails: reportForm.details
    });

    setShowReportModal(false);
    setReportingReply(null);
    setReportForm({ reason: 'spam', details: '' });

    // Show success message (you could add a toast notification here)
    alert('Report submitted successfully!');
  };

  const toggleThreadStatus = (threadId: number) => {
    const thread = threads.find(t => t.id === threadId);
    if (thread) {
      const newStatus = thread.status === 'open' ? 'closed' : 'open';
      updateThread(threadId, { status: newStatus as Thread['status'] }, 'Current User');
      if (selectedThread?.id === threadId) {
        setSelectedThread({ ...selectedThread, status: newStatus as Thread['status'] });
      }
    }
  };

  const togglePinThread = (threadId: number) => {
    const thread = threads.find(t => t.id === threadId);
    if (thread) {
      updateThread(threadId, { isPinned: !thread.isPinned }, 'Current User');
      if (selectedThread?.id === threadId) {
        setSelectedThread({ ...selectedThread, isPinned: !selectedThread.isPinned });
      }
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric'
    });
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

  const reportedCount = reports.filter(r => r.status === 'pending').length;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 mb-1">Thread Management</h1>
          <p className="text-sm text-gray-500">Moderate and manage community discussions</p>
        </div>
        <button
          onClick={() => setShowNewThreadModal(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Thread
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center">
          <p className="text-3xl font-semibold text-slate-900 tracking-tight mb-1">{stats.total}</p>
          <h3 className="text-xs text-gray-500 font-medium">Total Threads</h3>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center">
          <p className="text-3xl font-semibold text-emerald-600 tracking-tight mb-1">{stats.active}</p>
          <h3 className="text-xs text-gray-500 font-medium">Active Threads</h3>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center">
          <p className="text-3xl font-semibold text-slate-900 tracking-tight mb-1">{stats.closed}</p>
          <h3 className="text-xs text-gray-500 font-medium">Closed Threads</h3>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center">
          <p className="text-3xl font-semibold text-purple-600 tracking-tight mb-1">{stats.totalReplies}</p>
          <h3 className="text-xs text-gray-500 font-medium">Total Replies</h3>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          {/* Status Group */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-semibold text-gray-900 mr-1">Status</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md shadow-sm transition-all ${
                  filterStatus === 'all'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:text-slate-900 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('open')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  filterStatus === 'open'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:text-slate-900 hover:bg-gray-200'
                }`}
              >
                Open
              </button>
              <button
                onClick={() => setFilterStatus('closed')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  filterStatus === 'closed'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:text-slate-900 hover:bg-gray-200'
                }`}
              >
                Closed
              </button>
              <button
                onClick={() => setFilterStatus('pinned')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  filterStatus === 'pinned'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:text-slate-900 hover:bg-gray-200'
                }`}
              >
                Pinned
              </button>
              <button
                onClick={() => setFilterStatus('reported')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
                  filterStatus === 'reported'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:text-slate-900 hover:bg-gray-200'
                }`}
              >
                Reported
                {reportedCount > 0 && (
                  <span className="bg-red-100 text-red-600 px-1 rounded text-[10px] font-bold">
                    {reportedCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block h-6 w-px bg-gray-200"></div>

          {/* Category Group */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-xs font-semibold text-gray-900 mr-1">Category</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterCategory('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md shadow-sm transition-all ${
                  filterCategory === 'all'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:text-slate-900 hover:bg-gray-200'
                }`}
              >
                All Categories
              </button>
              {categories.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setFilterCategory(cat.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                    filterCategory === cat.key
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:text-slate-900 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Thread List or Detail View */}
      {!selectedThread ? (
        <div className="space-y-4">
          {filteredThreads.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No threads found</h3>
              <p className="text-sm text-gray-500">Try adjusting your filters or create a new thread</p>
            </div>
          ) : (
            filteredThreads.map(thread => (
              <div
                key={thread.id}
                onClick={() => setSelectedThread(thread)}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex gap-4">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 text-sm font-medium shrink-0">
                    {thread.authorAvatar}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-base font-semibold text-slate-900 truncate">{thread.title}</h3>
                      {thread.isPinned && (
                        <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                      )}
                    </div>

                    <div className="text-xs text-gray-500 mb-3 flex items-center gap-2">
                      <span>{thread.author}</span>
                      <span className="w-0.5 h-0.5 rounded-full bg-gray-400"></span>
                      <span>{formatDate(thread.createdAt)}</span>
                    </div>

                    <p className="text-sm text-gray-600 mb-4 max-w-3xl">{thread.content}</p>

                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex gap-2">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-medium bg-${getCategoryColor(thread.category)}-100 text-${getCategoryColor(thread.category)}-800`}>
                          {categories.find(c => c.key === thread.category)?.label}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-medium ${
                          thread.status === 'open'
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            : 'bg-gray-100 text-gray-600 border border-gray-200'
                        }`}>
                          {thread.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                          <span>{thread.replies.length} replies</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          <span>{thread.views} views</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Thread Detail View */
        <div className="space-y-4">
          <button
            onClick={() => setSelectedThread(null)}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to threads
          </button>

          {/* Thread Header Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-semibold shrink-0">
                {selectedThread.authorAvatar}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-slate-900 mb-2">{selectedThread.title}</h2>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <span className="font-medium">{selectedThread.author}</span>
                  <span>•</span>
                  <span>{formatRelativeTime(selectedThread.createdAt)}</span>
                  <span>•</span>
                  <span>{selectedThread.views} views</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium bg-${getCategoryColor(selectedThread.category)}-100 text-${getCategoryColor(selectedThread.category)}-700`}>
                    {categories.find(c => c.key === selectedThread.category)?.label}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    selectedThread.status === 'open'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {selectedThread.status}
                  </span>
                  {selectedThread.isPinned && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
                      Pinned
                    </span>
                  )}
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">{selectedThread.content}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleThreadStatus(selectedThread.id)}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                  >
                    {selectedThread.status === 'open' ? 'Close Thread' : 'Reopen Thread'}
                  </button>
                  <button
                    onClick={() => togglePinThread(selectedThread.id)}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                  >
                    {selectedThread.isPinned ? 'Unpin Thread' : 'Pin Thread'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Replies */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              {selectedThread.replies.length} {selectedThread.replies.length === 1 ? 'Reply' : 'Replies'}
            </h3>
            <div className="space-y-4 mb-6">
              {selectedThread.replies.map(reply => {
                const replyReports = getReportsForReply(selectedThread.id, reply.id);
                const hasReports = replyReports.length > 0;

                return (
                <div
                  key={reply.id}
                  className={`flex items-start gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0 ${hasReports ? 'bg-red-50 border-2 border-red-200 rounded-lg p-4' : ''}`}
                >
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-sm shrink-0">
                    {reply.authorAvatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-slate-900">{reply.author}</span>
                        <span className="text-xs text-gray-500">{formatRelativeTime(reply.createdAt)}</span>
                        {hasReports && (
                          <button
                            onClick={() => {
                              setSelectedReportDetails(replyReports);
                              setShowReportDetailsModal(true);
                            }}
                            className="px-2 py-1 bg-red-600 text-white rounded-full text-xs font-medium hover:bg-red-700 transition-colors flex items-center gap-1"
                          >
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {replyReports.length} {replyReports.length === 1 ? 'Report' : 'Reports'}
                          </button>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReportReply(selectedThread, reply);
                        }}
                        className="text-xs text-gray-400 hover:text-red-600 transition-colors flex items-center gap-1"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                        </svg>
                        Report
                      </button>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-2">{reply.content}</p>
                    <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-purple-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                      </svg>
                      <span>{reply.likes} likes</span>
                    </button>
                  </div>
                </div>
              );
              })}
            </div>

            {/* Reply Form */}
            {selectedThread.status === 'open' && (
              <div className="border-t border-gray-200 pt-4">
                <textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder="Write a reply..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-sm"
                  rows={3}
                />
                <div className="flex justify-end mt-3">
                  <button
                    onClick={handleReply}
                    disabled={!replyContent.trim()}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                  >
                    Post Reply
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* New Thread Modal */}
      {showNewThreadModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">Create New Thread</h3>
              <button
                onClick={() => setShowNewThreadModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={newThreadForm.title}
                  onChange={(e) => setNewThreadForm({ ...newThreadForm, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter thread title..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={newThreadForm.category}
                  onChange={(e) => setNewThreadForm({ ...newThreadForm, category: e.target.value as Thread['category'] })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {categories.map(cat => (
                    <option key={cat.key} value={cat.key}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                <textarea
                  value={newThreadForm.content}
                  onChange={(e) => setNewThreadForm({ ...newThreadForm, content: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  rows={6}
                  placeholder="Describe your topic in detail..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowNewThreadModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateThread}
                disabled={!newThreadForm.title.trim() || !newThreadForm.content.trim()}
                className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                Create Thread
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Comment Modal */}
      {showReportModal && reportingReply && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">Report Comment</h3>
              <button
                onClick={() => {
                  setShowReportModal(false);
                  setReportingReply(null);
                  setReportForm({ reason: 'spam', details: '' });
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Comment Preview */}
            <div className="bg-gray-50 border border-gray-200 p-4 mb-4 rounded-lg">
              <div className="text-xs text-gray-500 mb-2">Reporting this comment</div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-xs shrink-0">
                  {reportingReply.reply.authorAvatar}
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-900 mb-1">{reportingReply.reply.author}</div>
                  <p className="text-sm text-gray-700">"{reportingReply.reply.content}"</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Report</label>
                <select
                  value={reportForm.reason}
                  onChange={(e) => setReportForm({ ...reportForm, reason: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {reportReasons.map(reason => (
                    <option key={reason.key} value={reason.key}>{reason.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Details (Optional)</label>
                <textarea
                  value={reportForm.details}
                  onChange={(e) => setReportForm({ ...reportForm, details: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  rows={4}
                  placeholder="Provide any additional context about why you're reporting this comment..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowReportModal(false);
                  setReportingReply(null);
                  setReportForm({ reason: 'spam', details: '' });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitReport}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors shadow-sm"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Details Modal */}
      {showReportDetailsModal && selectedReportDetails && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">
                Report Details ({selectedReportDetails.length} {selectedReportDetails.length === 1 ? 'Report' : 'Reports'})
              </h3>
              <button
                onClick={() => {
                  setShowReportDetailsModal(false);
                  setSelectedReportDetails(null);
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              {selectedReportDetails.map((report: any) => (
                <div key={report.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  {/* Reporter Info */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-sm shrink-0">
                      {report.reporter.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm text-slate-900">{report.reporter.name}</div>
                      <div className="text-xs text-gray-500">Reported {formatRelativeTime(report.reportedAt)}</div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.reportReason === 'spam' ? 'bg-yellow-100 text-yellow-700' :
                      report.reportReason === 'harassment' || report.reportReason === 'hate_speech' ? 'bg-red-100 text-red-700' :
                      report.reportReason === 'inappropriate' ? 'bg-orange-100 text-orange-700' :
                      report.reportReason === 'misinformation' ? 'bg-purple-100 text-purple-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {reportReasons.find(r => r.key === report.reportReason)?.label}
                    </span>
                  </div>

                  {/* Report Details */}
                  {report.reportDetails && (
                    <div className="bg-white border border-gray-200 rounded p-3 mb-3">
                      <div className="text-xs text-gray-500 mb-1">Report Details</div>
                      <p className="text-sm text-gray-700">"{report.reportDetails}"</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        updateReport(report.id, {
                          status: 'dismissed',
                          adminNotes: 'Report dismissed by admin'
                        }, 'Current User');
                        setShowReportDetailsModal(false);
                        setSelectedReportDetails(null);
                      }}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                    >
                      Dismiss
                    </button>
                    <button
                      onClick={() => {
                        updateReport(report.id, {
                          status: 'action_taken',
                          actionTaken: 'deleted',
                          adminNotes: 'Comment deleted by admin'
                        }, 'Current User');
                        setShowReportDetailsModal(false);
                        setSelectedReportDetails(null);
                      }}
                      className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700 transition-colors"
                    >
                      Delete Comment
                    </button>
                    <button
                      onClick={() => {
                        updateReport(report.id, {
                          status: 'action_taken',
                          actionTaken: 'warned',
                          adminNotes: 'User warned by admin'
                        }, 'Current User');
                        setShowReportDetailsModal(false);
                        setSelectedReportDetails(null);
                      }}
                      className="px-3 py-1.5 bg-orange-600 text-white rounded-lg text-xs font-medium hover:bg-orange-700 transition-colors"
                    >
                      Warn User
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => {
                  setShowReportDetailsModal(false);
                  setSelectedReportDetails(null);
                }}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
