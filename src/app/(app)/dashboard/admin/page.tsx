'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/customer/AuthContext';
import { dashboardService, AdminDashboardStats, AdminQuickStats, AdminActivity, AdminSystemStatus } from '@/services/customer/dashboard.service';

export default function AdminHomefeedPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [platformStats, setPlatformStats] = useState<AdminDashboardStats | null>(null);
  const [quickStats, setQuickStats] = useState<AdminQuickStats | null>(null);
  const [recentActivity, setRecentActivity] = useState<AdminActivity[]>([]);
  const [systemStatus, setSystemStatus] = useState<AdminSystemStatus | null>(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user) return;

      try {
        const [stats, quick, activity, status] = await Promise.all([
          dashboardService.getAdminDashboardStats(),
          dashboardService.getAdminQuickStats(),
          dashboardService.getAdminRecentActivity(),
          dashboardService.getAdminSystemStatus(),
        ]);

        setPlatformStats(stats);
        setQuickStats(quick);
        setRecentActivity(activity);
        setSystemStatus(status);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setDashboardLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  if (loading || !user || dashboardLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gold-mid/5 to-gold-mid/10">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-mid to-gold-deep mb-6 animate-pulse">
            <span className="text-4xl font-bold text-white">A</span>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Loading...</h2>
        </div>
      </div>
    );
  }

  // Format platform stats for display
  const platformStatsDisplay = platformStats ? [
    { label: 'Total Users', value: platformStats.totalUsers.toLocaleString(), change: platformStats.usersChange, color: 'blue' },
    { label: 'Active Listings', value: platformStats.activeListings.toLocaleString(), change: platformStats.listingsChange, color: 'green' },
    { label: 'Total Builders', value: platformStats.totalBuilders.toLocaleString(), change: platformStats.buildersChange, color: 'purple' },
    { label: 'Communities', value: platformStats.communities.toString(), change: platformStats.communitiesChange, color: 'gold-mid' },
  ] : [];

  const quickStatsDisplay = quickStats ? [
    { label: 'Revenue Today', value: quickStats.revenueToday, icon: '💰' },
    { label: 'Active Sessions', value: quickStats.activeSessions.toLocaleString(), icon: '👥' },
    { label: 'Pending Reviews', value: quickStats.pendingReviews.toString(), icon: '📋' },
    { label: 'Support Tickets', value: quickStats.supportTickets.toString(), icon: '🎫' },
  ] : [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-gold-mid to-gold-deep">
                <span className="text-xl font-bold text-white">A</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gold-deep to-gold-deep bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-xs text-gray-500">Platform Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500"></span>
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {(user.firstName?.[0] || 'A').toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back, Admin
          </h2>
          <p className="text-gray-600">
            Here's what's happening with your platform today
          </p>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {platformStatsDisplay.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <p className="text-sm font-medium text-gray-600 mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {quickStatsDisplay.map((stat, index) => (
            <div key={index} className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <p className="text-xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        activity.type === 'user' ? 'bg-blue-100' :
                        activity.type === 'listing' ? 'bg-green-100' :
                        activity.type === 'report' ? 'bg-red-100' : 'bg-purple-100'
                      }`}>
                        {activity.type === 'user' && <span className="text-lg">👤</span>}
                        {activity.type === 'listing' && <span className="text-lg">🏠</span>}
                        {activity.type === 'report' && <span className="text-lg">⚠️</span>}
                        {activity.type === 'payment' && <span className="text-lg">💳</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                        <p className="text-sm text-gray-600">{activity.name}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  href="/feed/admin/users"
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-gold-light hover:bg-gold-mid/5 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Manage Users</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>

                <Link
                  href="/feed/admin/properties"
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-gold-light hover:bg-gold-mid/5 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-200">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Moderate Properties</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>

                <Link
                  href="/feed/admin/analytics"
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-gold-light hover:bg-gold-mid/5 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center group-hover:bg-purple-200">
                      <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">View Analytics</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>

                <Link
                  href="/feed/admin/settings"
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-gold-light hover:bg-gold-mid/5 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-gray-200">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Platform Settings</span>
                  </div>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* System Status */}
            {systemStatus && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">System Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">API Status</span>
                    <span className={`flex items-center text-sm ${
                      systemStatus.apiStatus === 'operational' ? 'text-green-600' :
                      systemStatus.apiStatus === 'degraded' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      <span className={`w-2 h-2 rounded-full mr-2 ${
                        systemStatus.apiStatus === 'operational' ? 'bg-green-500' :
                        systemStatus.apiStatus === 'degraded' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></span>
                      {systemStatus.apiStatus.charAt(0).toUpperCase() + systemStatus.apiStatus.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Database</span>
                    <span className={`flex items-center text-sm ${
                      systemStatus.databaseStatus === 'healthy' ? 'text-green-600' :
                      systemStatus.databaseStatus === 'warning' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      <span className={`w-2 h-2 rounded-full mr-2 ${
                        systemStatus.databaseStatus === 'healthy' ? 'bg-green-500' :
                        systemStatus.databaseStatus === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></span>
                      {systemStatus.databaseStatus.charAt(0).toUpperCase() + systemStatus.databaseStatus.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Storage</span>
                    <span className={`flex items-center text-sm ${
                      systemStatus.storageUsed < 70 ? 'text-green-600' :
                      systemStatus.storageUsed < 90 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      <span className={`w-2 h-2 rounded-full mr-2 ${
                        systemStatus.storageUsed < 70 ? 'bg-green-500' :
                        systemStatus.storageUsed < 90 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></span>
                      {systemStatus.storageUsed}% Used
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Uptime</span>
                    <span className="text-sm text-gray-900 font-medium">{systemStatus.uptime}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
