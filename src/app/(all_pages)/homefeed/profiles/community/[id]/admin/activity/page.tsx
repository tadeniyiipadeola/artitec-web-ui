'use client';

import { useState } from 'react';
import { useCommunityData, AdminActivity } from '../context/CommunityDataContext';

export default function AdminActivityPage() {
  const { activities } = useCommunityData();
  const [filterAction, setFilterAction] = useState<'all' | AdminActivity['action']>('all');
  const [filterAdmin, setFilterAdmin] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const uniqueAdmins = Array.from(new Set(activities.map(a => a.adminName)));

  const filteredActivities = activities.filter(activity => {
    const matchesAction = filterAction === 'all' || activity.action === filterAction;
    const matchesAdmin = filterAdmin === 'all' || activity.adminName === filterAdmin;
    const matchesSearch = searchTerm === '' ||
      activity.targetTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.details?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.adminName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesAction && matchesAdmin && matchesSearch;
  });

  const getActionBadgeColor = (action: AdminActivity['action']) => {
    const colors = {
      thread_created: 'bg-emerald-50 text-emerald-700 border-emerald-100/50',
      thread_updated: 'bg-blue-50 text-blue-700 border-blue-100/50',
      thread_pinned: 'bg-purple-50 text-purple-700 border-purple-100/50',
      thread_unpinned: 'bg-gray-50 text-gray-700 border-gray-100/50',
      thread_closed: 'bg-red-50 text-red-700 border-red-100/50',
      thread_opened: 'bg-emerald-50 text-emerald-700 border-emerald-100/50',
      reply_added: 'bg-blue-50 text-blue-700 border-blue-100/50',
      report_dismissed: 'bg-gray-50 text-gray-700 border-gray-100/50',
      report_reviewed: 'bg-yellow-50 text-yellow-700 border-yellow-100/50',
      comment_deleted: 'bg-red-50 text-red-700 border-red-100/50',
      user_warned: 'bg-orange-50 text-orange-700 border-orange-100/50',
      user_banned: 'bg-red-50 text-red-700 border-red-100/50'
    };
    return colors[action] || 'bg-gray-50 text-gray-700 border-gray-100/50';
  };

  const getActionIcon = (action: AdminActivity['action']) => {
    const icons = {
      thread_created: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      ),
      thread_updated: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      thread_pinned: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      ),
      thread_unpinned: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      ),
      thread_closed: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      thread_opened: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
        </svg>
      ),
      reply_added: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      report_dismissed: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
      report_reviewed: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      comment_deleted: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      ),
      user_warned: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      user_banned: (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
        </svg>
      )
    };
    return icons[action] || (
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    );
  };

  const formatActionLabel = (action: AdminActivity['action']) => {
    return action.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }) + ' at ' + date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const stats = {
    total: activities.length,
    admins: uniqueAdmins.length,
    last24h: activities.filter(a => {
      const date = new Date(a.timestamp);
      const now = new Date();
      const diffInHours = (now.getTime() - date.getTime()) / 3600000;
      return diffInHours < 24;
    }).length
  };

  const handleClearFilters = () => {
    setFilterAction('all');
    setFilterAdmin('all');
    setSearchTerm('');
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Admin Activity Log</h1>
        <p className="text-sm text-gray-500">Track all administrative actions and changes across the community</p>
      </div>

      {/* Filter & Search Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Search */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-700">Search</label>
            <input
              type="text"
              placeholder="Search activities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-slate-900 placeholder:text-gray-300 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/10 transition-all"
            />
          </div>

          {/* Filter by Action */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-700">Filter by Action</label>
            <div className="relative">
              <select
                value={filterAction}
                onChange={(e) => setFilterAction(e.target.value as typeof filterAction)}
                className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-slate-900 appearance-none cursor-pointer hover:bg-gray-100 transition-colors outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/10"
              >
                <option value="all">All Actions</option>
                <option value="thread_created">Thread Created</option>
                <option value="thread_pinned">Thread Pinned</option>
                <option value="thread_closed">Thread Closed</option>
                <option value="report_dismissed">Report Dismissed</option>
                <option value="comment_deleted">Comment Deleted</option>
                <option value="user_warned">User Warned</option>
              </select>
              <svg className="absolute right-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Filter by Admin */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-700">Filter by Admin</label>
            <div className="relative">
              <select
                value={filterAdmin}
                onChange={(e) => setFilterAdmin(e.target.value)}
                className="w-full px-3 py-2.5 bg-blue-50/50 border border-blue-200 rounded-lg text-sm text-slate-900 appearance-none cursor-pointer hover:bg-blue-50 transition-colors outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/10"
              >
                <option value="all">All Admins</option>
                {uniqueAdmins.map(admin => (
                  <option key={admin} value={admin}>{admin}</option>
                ))}
              </select>
              <svg className="absolute right-3 top-3 w-4 h-4 text-blue-300 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Filter Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-8 pt-6 border-t border-gray-100/80">
          <span className="text-sm text-gray-500">
            Showing {filteredActivities.length} of {activities.length} activities
          </span>
          <button
            onClick={handleClearFilters}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline mt-4 sm:mt-0 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="space-y-4">
        {filteredActivities.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-16 text-center">
            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 className="text-base font-semibold text-slate-900 mb-1">No activities found</h3>
            <p className="text-sm text-gray-500">Try adjusting your filters</p>
          </div>
        ) : (
          filteredActivities.map((activity) => (
            <div key={activity.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col sm:flex-row gap-5 hover:shadow-md transition-shadow group/item">
              {/* Profile Picture */}
              {activity.adminAvatar && activity.adminAvatar.startsWith('http') ? (
                <img
                  src={activity.adminAvatar}
                  alt={`${activity.adminName} Profile`}
                  className="w-10 h-10 rounded-full object-cover shadow-sm ring-2 ring-white shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white text-sm font-semibold shadow-sm ring-2 ring-white shrink-0">
                  {activity.adminAvatar || activity.adminName.split(' ').map(n => n[0]).join('')}
                </div>
              )}

              {/* Content */}
              <div className="flex-1 w-full">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-semibold text-slate-900">{activity.adminName}</h3>
                    <span className="text-xs text-gray-300">•</span>
                    <span className="text-xs text-gray-500 font-medium">{formatTimestamp(activity.timestamp)}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium self-start sm:self-auto ${getActionBadgeColor(activity.action)}`}>
                    {getActionIcon(activity.action)}
                    {formatActionLabel(activity.action)}
                  </div>
                </div>

                {activity.targetTitle && (
                  <p className="text-sm font-medium text-slate-900 mb-1">{activity.targetTitle}</p>
                )}

                {activity.details && (
                  <p className="text-sm text-gray-500 mb-3">{activity.details}</p>
                )}

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 text-gray-500 text-[10px] font-medium rounded border border-gray-200">
                    <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                    </svg>
                    {activity.targetType.charAt(0).toUpperCase() + activity.targetType.slice(1)} #{activity.targetId}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Stats Summary */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
        <div className="flex flex-col items-center justify-center p-2">
          <span className="text-4xl font-bold text-blue-600 tracking-tight mb-2">{stats.total}</span>
          <span className="text-sm font-medium text-gray-500">Total Activities</span>
        </div>

        <div className="flex flex-col items-center justify-center p-2 pt-4 md:pt-2">
          <span className="text-4xl font-bold text-emerald-500 tracking-tight mb-2">{stats.admins}</span>
          <span className="text-sm font-medium text-gray-500">Active Admins</span>
        </div>

        <div className="flex flex-col items-center justify-center p-2 pt-4 md:pt-2">
          <span className="text-4xl font-bold text-purple-600 tracking-tight mb-2">{stats.last24h}</span>
          <span className="text-sm font-medium text-gray-500">Last 24 Hours</span>
        </div>
      </div>
    </div>
  );
}
