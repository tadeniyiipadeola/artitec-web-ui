'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/customer/AuthContext';
import { dashboardService, SalesDashboardStats, Lead, Showing, SalesPerformance } from '@/services/customer/dashboard.service';

export default function SalesRepHomefeedPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [salesStats, setSalesStats] = useState<SalesDashboardStats | null>(null);
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [upcomingShowings, setUpcomingShowings] = useState<Showing[]>([]);
  const [performance, setPerformance] = useState<SalesPerformance | null>(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'sales_rep')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user) return;

      try {
        const [stats, leads, showings, perf] = await Promise.all([
          dashboardService.getSalesDashboardStats(),
          dashboardService.getRecentLeads(),
          dashboardService.getUpcomingShowings(),
          dashboardService.getSalesPerformance(),
        ]);

        setSalesStats(stats);
        setRecentLeads(leads);
        setUpcomingShowings(showings);
        setPerformance(perf);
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

  // Format sales stats for display
  const salesStatsDisplay = salesStats ? [
    { label: 'Active Leads', value: salesStats.activeLeads.toString(), change: salesStats.leadsChange, color: 'blue' },
    { label: 'Showings Scheduled', value: salesStats.showingsScheduled.toString(), change: salesStats.showingsChange, color: 'green' },
    { label: 'Pending Offers', value: salesStats.pendingOffers.toString(), change: salesStats.offersChange, color: 'purple' },
    { label: 'Closed This Month', value: salesStats.closedThisMonth.toString(), change: salesStats.closedVolume, color: 'gold-mid' },
  ] : [];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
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
                  Sales Dashboard
                </h1>
                <p className="text-xs text-gray-500">Lead Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500"></span>
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {(user.firstName?.[0] || 'S').toUpperCase()}
                </span>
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
            Good morning, {user.firstName || 'Sales Rep'}!
          </h2>
          <p className="text-gray-600">
            You have 3 showings scheduled for today. Let's close some deals!
          </p>
        </div>

        {/* Sales Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {salesStatsDisplay.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <p className="text-sm font-medium text-gray-600 mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Showings */}
          <div className="lg:col-span-2 space-y-6">
            {/* Showings Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Today's Showings</h3>
                  <p className="text-sm text-gray-500">3 appointments scheduled</p>
                </div>
                <Link
                  href="/feed/sales/calendar"
                  className="text-sm font-medium text-gold-mid hover:text-gold-deep"
                >
                  View Calendar →
                </Link>
              </div>
              <div className="divide-y divide-gray-200">
                {upcomingShowings.map((showing, index) => (
                  <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center flex-shrink-0">
                        <div className="text-white text-center">
                          <div className="text-lg font-bold">{showing.time.split(':')[0]}</div>
                          <div className="text-xs">{showing.time.split(' ')[1]}</div>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900">{showing.client}</p>
                        <p className="text-sm text-gray-700">{showing.property}</p>
                        <p className="text-xs text-gray-500 mt-1">{showing.address}</p>
                      </div>
                      <button className="p-2 rounded-lg hover:bg-gray-100">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Leads */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">Recent Leads</h3>
                <Link
                  href="/feed/sales/leads"
                  className="text-sm font-medium text-gold-mid hover:text-gold-deep"
                >
                  View All →
                </Link>
              </div>
              <div className="divide-y divide-gray-200">
                {recentLeads.map((lead, index) => (
                  <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                        <span className="text-gray-700 font-semibold text-sm">
                          {lead.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                            lead.status === 'hot' ? 'bg-red-100 text-red-700' :
                            lead.status === 'warm' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {lead.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{lead.property}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <p className="text-xs text-gray-500">{lead.time}</p>
                          <p className="text-xs font-medium text-gold-mid">Next: {lead.nextAction}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-gold-mid to-gold-deep text-white font-semibold hover:from-gold-deep hover:to-gold-deep transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Lead
                </button>
                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-gray-200 text-gray-700 font-semibold hover:border-gold-light hover:bg-gold-mid/5 transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Schedule Showing
                </button>
                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-gray-200 text-gray-700 font-semibold hover:border-gold-light hover:bg-gold-mid/5 transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Create Proposal
                </button>
              </div>
            </div>

            {/* Performance */}
            {performance && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">This Month</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Goal Progress</span>
                      <span className="text-sm font-bold text-gray-900">{performance.goalProgress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-gold-mid to-gold-deep rounded-full" style={{ width: `${performance.goalProgress}%` }}></div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Sales Volume</span>
                      <span className="text-sm font-bold text-gray-900">{performance.salesVolume}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Commission</span>
                      <span className="text-sm font-bold text-green-600">{performance.commission}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Top Properties */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Top Properties</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-16 h-16 rounded-lg bg-gray-200 flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">Property {item}</p>
                      <p className="text-xs text-gray-500">$450,000</p>
                      <p className="text-xs text-gray-400 mt-1">12 views today</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden">
        <div className="grid grid-cols-5 h-16">
          <button className="flex flex-col items-center justify-center text-gold-mid">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span className="text-xs font-semibold mt-1">Home</span>
          </button>
          <Link href="/feed/sales/leads" className="flex flex-col items-center justify-center text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="text-xs mt-1">Leads</span>
          </Link>
          <Link href="/feed/sales/properties" className="flex flex-col items-center justify-center text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-xs mt-1">Properties</span>
          </Link>
          <Link href="/feed/sales/calendar" className="flex flex-col items-center justify-center text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs mt-1">Calendar</span>
          </Link>
          <Link href="/feed/sales/profile" className="flex flex-col items-center justify-center text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs mt-1">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
