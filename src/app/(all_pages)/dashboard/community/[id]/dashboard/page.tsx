'use client';

/**
 * COMMUNITY ADMIN DASHBOARD
 *
 * Overview page showing:
 * - Key metrics and stats
 * - Recent activity feed
 * - Quick actions
 * - Pending approvals
 */

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { communitiesService } from '@/services/api';

interface DashboardStats {
  totalMembers: number;
  pendingApprovals: number;
  upcomingEvents: number;
  unreadThreads: number;
  monthlyRevenue: number;
  paymentsDue: number;
}

export default function CommunityAdminDashboard() {
  const params = useParams();
  const communityId = params.id as string;

  const [stats, setStats] = useState<DashboardStats>({
    totalMembers: 542,
    pendingApprovals: 5,
    upcomingEvents: 3,
    unreadThreads: 12,
    monthlyRevenue: 12450,
    paymentsDue: 8,
  });

  const [recentActivity] = useState([
    { id: 1, type: 'member', user: 'Sarah Johnson', action: 'joined the community', time: '5 min ago', avatar: 'SJ' },
    { id: 2, type: 'thread', user: 'Mike Ross', action: 'posted in General Discussion', time: '12 min ago', avatar: 'MR' },
    { id: 3, type: 'payment', user: 'Jessica Pearson', action: 'paid HOA dues', time: '1 hour ago', avatar: 'JP' },
    { id: 4, type: 'event', user: 'Admin', action: 'created Pool Party Event', time: '2 hours ago', avatar: 'A' },
  ]);

  const statCards = [
    {
      label: 'Total Members',
      value: stats.totalMembers,
      change: '+12',
      changeType: 'positive' as const,
      icon: 'users',
      href: `/dashboard/community/${communityId}/members`,
      color: 'emerald',
    },
    {
      label: 'Pending Approvals',
      value: stats.pendingApprovals,
      change: 'Needs review',
      changeType: 'warning' as const,
      icon: 'clock',
      href: `/dashboard/community/${communityId}/members`,
      color: 'amber',
    },
    {
      label: 'Upcoming Events',
      value: stats.upcomingEvents,
      change: 'This month',
      changeType: 'neutral' as const,
      icon: 'calendar',
      href: `/dashboard/community/${communityId}/events`,
      color: 'blue',
    },
    {
      label: 'Unread Threads',
      value: stats.unreadThreads,
      change: '+3 today',
      changeType: 'neutral' as const,
      icon: 'message',
      href: `/dashboard/community/${communityId}/threads`,
      color: 'purple',
    },
  ];

  const quickActions = [
    { label: 'Create Event', icon: 'calendar-plus', href: `/dashboard/community/${communityId}/events` },
    { label: 'Send Announcement', icon: 'megaphone', href: `/dashboard/community/${communityId}/messages` },
    { label: 'Add Member', icon: 'user-plus', href: `/dashboard/community/${communityId}/members` },
    { label: 'View Finances', icon: 'dollar-sign', href: `/dashboard/community/${communityId}/finances` },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1 font-light">Overview of your community management</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="h-9 px-4 text-xs font-medium text-gray-600 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-700 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800 hover:border-gray-300 dark:hover:border-zinc-600 transition-all shadow-sm">
            Export Report
          </button>
          <Link
            href={`/dashboard/community/${communityId}/settings`}
            className="h-9 px-4 text-xs font-medium text-white dark:text-zinc-100 bg-slate-900 dark:bg-zinc-800 rounded-md hover:bg-slate-800 dark:hover:bg-zinc-700 transition-all shadow-lg shadow-slate-900/10 dark:shadow-zinc-900/20 flex items-center gap-2"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 p-5 shadow-sm hover:shadow-md transition-all hover:border-gray-300 dark:hover:border-zinc-700 group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg bg-${stat.color}-50 flex items-center justify-center`}>
                <svg
                  className={`w-5 h-5 text-${stat.color}-600`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  {stat.icon === 'users' && <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />}
                  {stat.icon === 'clock' && <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />}
                  {stat.icon === 'calendar' && <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />}
                  {stat.icon === 'message' && <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />}
                </svg>
              </div>
              <svg
                className="w-4 h-4 text-gray-400 dark:text-zinc-600 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stat.value.toLocaleString()}</p>
              <p className="text-xs text-gray-500 dark:text-zinc-400 font-medium mb-2">{stat.label}</p>
              <div className={`inline-flex items-center gap-1 text-[10px] font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' :
                stat.changeType === 'warning' ? 'text-amber-600' :
                'text-gray-500'
              }`}>
                {stat.changeType === 'positive' && (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                )}
                {stat.change}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm">
          <div className="p-5 border-b border-gray-100 dark:border-zinc-800">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Activity</h3>
            <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">Latest updates from your community</p>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-zinc-800">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="p-4 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                  {activity.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-900 dark:text-white">
                    <span className="font-medium">{activity.user}</span>{' '}
                    <span className="text-gray-600 dark:text-zinc-400">{activity.action}</span>
                  </p>
                  <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">{activity.time}</p>
                </div>
                <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${
                  activity.type === 'member' ? 'bg-green-500' :
                  activity.type === 'thread' ? 'bg-blue-500' :
                  activity.type === 'payment' ? 'bg-emerald-500' :
                  'bg-purple-500'
                }`} />
              </div>
            ))}
          </div>
          <div className="p-3 bg-gray-50/50 dark:bg-zinc-800/50 border-t border-gray-100 dark:border-zinc-800">
            <button className="w-full text-xs text-gray-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white font-medium transition-colors">
              View All Activity
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors group border border-transparent hover:border-gray-200 dark:hover:border-zinc-700"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-zinc-800 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950 flex items-center justify-center transition-colors">
                    <svg
                      className="w-4 h-4 text-gray-600 dark:text-zinc-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                    >
                      {action.icon === 'calendar-plus' && <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />}
                      {action.icon === 'megaphone' && <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />}
                      {action.icon === 'user-plus' && <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />}
                      {action.icon === 'dollar-sign' && <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-zinc-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                    {action.label}
                  </span>
                  <svg
                    className="w-4 h-4 text-gray-400 dark:text-zinc-600 ml-auto group-hover:text-gray-600 dark:group-hover:text-zinc-400 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Financial Overview */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 rounded-xl border border-emerald-200/50 dark:border-emerald-900/50 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
                <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-emerald-900 dark:text-emerald-300">Financial Summary</h3>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 mb-1">Monthly Revenue</p>
                <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-200">${stats.monthlyRevenue.toLocaleString()}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-emerald-200/50 dark:border-emerald-800/50">
                <div>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400">Payments Due</p>
                  <p className="text-lg font-bold text-emerald-900 dark:text-emerald-200">{stats.paymentsDue}</p>
                </div>
                <Link
                  href={`/dashboard/community/${communityId}/finances`}
                  className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors flex items-center gap-1"
                >
                  View Details
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Spacer */}
      <div className="h-12"></div>
    </div>
  );
}
