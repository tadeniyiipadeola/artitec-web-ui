'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/customer/AuthContext';

type TimeRange = '7d' | '30d' | '90d' | '1y' | 'all';
type MetricType = 'views' | 'inquiries' | 'saves' | 'conversions';

interface PropertyPerformance {
  id: string;
  title: string;
  address: string;
  image: string;
  views: number;
  inquiries: number;
  saves: number;
  conversions: number;
  averageTimeOnPage: number;
  bounceRate: number;
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
}

interface TimeSeriesData {
  date: string;
  views: number;
  inquiries: number;
  saves: number;
  conversions: number;
}

interface GeographicData {
  city: string;
  state: string;
  views: number;
  inquiries: number;
  percentage: number;
}

export default function BuilderAnalyticsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');
  const [selectedMetric, setSelectedMetric] = useState<MetricType>('views');

  // Mock time series data
  const timeSeriesData: TimeSeriesData[] = [
    { date: '2024-11-13', views: 245, inquiries: 12, saves: 34, conversions: 2 },
    { date: '2024-11-14', views: 289, inquiries: 15, saves: 41, conversions: 3 },
    { date: '2024-11-15', views: 312, inquiries: 18, saves: 38, conversions: 2 },
    { date: '2024-11-16', views: 278, inquiries: 14, saves: 29, conversions: 1 },
    { date: '2024-11-17', views: 334, inquiries: 20, saves: 45, conversions: 4 },
    { date: '2024-11-18', views: 401, inquiries: 25, saves: 52, conversions: 5 },
    { date: '2024-11-19', views: 378, inquiries: 22, saves: 48, conversions: 3 },
    { date: '2024-11-20', views: 356, inquiries: 19, saves: 44, conversions: 4 },
    { date: '2024-11-21', views: 423, inquiries: 28, saves: 58, conversions: 6 },
    { date: '2024-11-22', views: 445, inquiries: 31, saves: 61, conversions: 5 },
    { date: '2024-11-23', views: 398, inquiries: 24, saves: 53, conversions: 4 },
    { date: '2024-11-24', views: 367, inquiries: 21, saves: 47, conversions: 3 },
    { date: '2024-11-25', views: 412, inquiries: 26, saves: 55, conversions: 5 },
    { date: '2024-11-26', views: 456, inquiries: 29, saves: 62, conversions: 6 },
    { date: '2024-11-27', views: 489, inquiries: 33, saves: 68, conversions: 7 },
    { date: '2024-11-28', views: 512, inquiries: 35, saves: 71, conversions: 8 },
    { date: '2024-11-29', views: 534, inquiries: 38, saves: 75, conversions: 7 },
    { date: '2024-11-30', views: 498, inquiries: 32, saves: 69, conversions: 6 },
    { date: '2024-12-01', views: 521, inquiries: 36, saves: 73, conversions: 8 },
    { date: '2024-12-02', views: 567, inquiries: 41, saves: 79, conversions: 9 },
    { date: '2024-12-03', views: 589, inquiries: 43, saves: 82, conversions: 10 },
    { date: '2024-12-04', views: 612, inquiries: 45, saves: 86, conversions: 9 },
    { date: '2024-12-05', views: 645, inquiries: 48, saves: 91, conversions: 11 },
    { date: '2024-12-06', views: 678, inquiries: 52, saves: 95, conversions: 12 },
    { date: '2024-12-07', views: 701, inquiries: 54, saves: 98, conversions: 13 },
    { date: '2024-12-08', views: 723, inquiries: 57, saves: 102, conversions: 14 },
    { date: '2024-12-09', views: 756, inquiries: 61, saves: 107, conversions: 15 },
    { date: '2024-12-10', views: 789, inquiries: 64, saves: 112, conversions: 16 },
    { date: '2024-12-11', views: 812, inquiries: 67, saves: 116, conversions: 17 },
    { date: '2024-12-12', views: 845, inquiries: 71, saves: 121, conversions: 18 },
  ];

  // Mock property performance data
  const propertyPerformance: PropertyPerformance[] = [
    {
      id: '1',
      title: 'The Madison - Plan 2847',
      address: '2847 Highland Ridge Pkwy, Frisco, TX',
      image: '/placeholder-home.jpg',
      views: 2847,
      inquiries: 142,
      saves: 312,
      conversions: 8,
      averageTimeOnPage: 245,
      bounceRate: 32,
      trend: 'up',
      trendPercentage: 23.5
    },
    {
      id: '2',
      title: 'The Savannah - Plan 3124',
      address: '3124 Oak Meadow Ln, Plano, TX',
      image: '/placeholder-home.jpg',
      views: 2134,
      inquiries: 98,
      saves: 245,
      conversions: 6,
      averageTimeOnPage: 198,
      bounceRate: 38,
      trend: 'up',
      trendPercentage: 15.2
    },
    {
      id: '3',
      title: 'The Ashton - Plan 2965',
      address: '2965 Willow Creek Dr, McKinney, TX',
      image: '/placeholder-home.jpg',
      views: 1923,
      inquiries: 87,
      saves: 198,
      conversions: 5,
      averageTimeOnPage: 212,
      bounceRate: 35,
      trend: 'stable',
      trendPercentage: 2.1
    },
    {
      id: '4',
      title: 'The Preston - Plan 3456',
      address: '3456 Maple Valley Rd, Allen, TX',
      image: '/placeholder-home.jpg',
      views: 1756,
      inquiries: 76,
      saves: 167,
      conversions: 4,
      averageTimeOnPage: 189,
      bounceRate: 41,
      trend: 'down',
      trendPercentage: -8.3
    },
    {
      id: '5',
      title: 'The Charleston - Plan 2734',
      address: '2734 Cedar Ridge Way, Prosper, TX',
      image: '/placeholder-home.jpg',
      views: 1645,
      inquiries: 71,
      saves: 154,
      conversions: 4,
      averageTimeOnPage: 176,
      bounceRate: 44,
      trend: 'up',
      trendPercentage: 11.7
    }
  ];

  // Mock geographic data
  const geographicData: GeographicData[] = [
    { city: 'Frisco', state: 'TX', views: 3245, inquiries: 178, percentage: 28.5 },
    { city: 'Plano', state: 'TX', views: 2867, inquiries: 145, percentage: 25.2 },
    { city: 'McKinney', state: 'TX', views: 2134, inquiries: 112, percentage: 18.7 },
    { city: 'Allen', state: 'TX', views: 1756, inquiries: 89, percentage: 15.4 },
    { city: 'Prosper', state: 'TX', views: 1389, inquiries: 67, percentage: 12.2 }
  ];

  // Calculate total metrics
  const totalMetrics = {
    views: timeSeriesData.reduce((sum, d) => sum + d.views, 0),
    inquiries: timeSeriesData.reduce((sum, d) => sum + d.inquiries, 0),
    saves: timeSeriesData.reduce((sum, d) => sum + d.saves, 0),
    conversions: timeSeriesData.reduce((sum, d) => sum + d.conversions, 0)
  };

  // Calculate conversion rate
  const conversionRate = totalMetrics.inquiries > 0
    ? ((totalMetrics.conversions / totalMetrics.inquiries) * 100).toFixed(1)
    : '0.0';

  // Calculate average engagement
  const averageEngagement = totalMetrics.views > 0
    ? (((totalMetrics.inquiries + totalMetrics.saves) / totalMetrics.views) * 100).toFixed(1)
    : '0.0';

  // Get max value for chart scaling
  const maxValue = Math.max(...timeSeriesData.map(d => d[selectedMetric]));

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getTimeRangeLabel = () => {
    switch (timeRange) {
      case '7d': return 'Last 7 Days';
      case '30d': return 'Last 30 Days';
      case '90d': return 'Last 90 Days';
      case '1y': return 'Last Year';
      case 'all': return 'All Time';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/feed/builder')}
                className="text-gray-600 hover:text-gray-900"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
                <p className="text-sm text-gray-600">Performance insights and metrics</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                <svg className="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export Report
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Time Range Selector */}
        <div className="mb-6 flex justify-between items-center">
          <div className="flex items-center space-x-2 bg-white rounded-lg p-1 border border-gray-200">
            {(['7d', '30d', '90d', '1y', 'all'] as TimeRange[]).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  timeRange === range
                    ? 'bg-gold-mid text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {range === '7d' && 'Last 7 Days'}
                {range === '30d' && 'Last 30 Days'}
                {range === '90d' && 'Last 90 Days'}
                {range === '1y' && 'Last Year'}
                {range === 'all' && 'All Time'}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Views */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                +24.5%
              </span>
            </div>
            <h3 className="text-sm text-gray-600 mb-1">Total Views</h3>
            <p className="text-3xl font-bold text-gray-900">{formatNumber(totalMetrics.views)}</p>
            <p className="text-xs text-gray-500 mt-2">{getTimeRangeLabel()}</p>
          </div>

          {/* Total Inquiries */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                +31.2%
              </span>
            </div>
            <h3 className="text-sm text-gray-600 mb-1">Total Inquiries</h3>
            <p className="text-3xl font-bold text-gray-900">{formatNumber(totalMetrics.inquiries)}</p>
            <p className="text-xs text-gray-500 mt-2">{getTimeRangeLabel()}</p>
          </div>

          {/* Conversion Rate */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                +12.8%
              </span>
            </div>
            <h3 className="text-sm text-gray-600 mb-1">Conversion Rate</h3>
            <p className="text-3xl font-bold text-gray-900">{conversionRate}%</p>
            <p className="text-xs text-gray-500 mt-2">Inquiry to Sale</p>
          </div>

          {/* Engagement Rate */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-gold-mid/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-gold-mid" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-green-600 text-sm font-semibold flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                </svg>
                +18.4%
              </span>
            </div>
            <h3 className="text-sm text-gray-600 mb-1">Engagement Rate</h3>
            <p className="text-3xl font-bold text-gray-900">{averageEngagement}%</p>
            <p className="text-xs text-gray-500 mt-2">Saves + Inquiries / Views</p>
          </div>
        </div>

        {/* Trend Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Performance Trends</h3>
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              {(['views', 'inquiries', 'saves', 'conversions'] as MetricType[]).map((metric) => (
                <button
                  key={metric}
                  onClick={() => setSelectedMetric(metric)}
                  className={`px-3 py-1 rounded-md text-sm font-medium capitalize transition-colors ${
                    selectedMetric === metric
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {metric}
                </button>
              ))}
            </div>
          </div>

          {/* Simple Bar Chart */}
          <div className="space-y-1">
            {timeSeriesData.map((data, index) => (
              <div key={data.date} className="flex items-center space-x-3">
                <div className="w-16 text-xs text-gray-500 text-right">
                  {formatDate(data.date)}
                </div>
                <div className="flex-1 bg-gray-100 rounded-full h-8 relative overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-gold-mid to-gold-deep rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                    style={{ width: `${(data[selectedMetric] / maxValue) * 100}%` }}
                  >
                    <span className="text-xs font-semibold text-white">
                      {formatNumber(data[selectedMetric])}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Property Performance Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-900">Top Performing Properties</h3>
            <p className="text-sm text-gray-600 mt-1">Properties ranked by total engagement</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Property
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Views
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Inquiries
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Saves
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Conversions
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Avg. Time
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Bounce Rate
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Trend
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {propertyPerformance.map((property, index) => (
                  <tr key={property.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-gold-mid to-gold-deep rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm font-bold">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{property.title}</p>
                          <p className="text-xs text-gray-500">{property.address}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-sm font-semibold text-gray-900">{formatNumber(property.views)}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-sm font-semibold text-gray-900">{formatNumber(property.inquiries)}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-sm font-semibold text-gray-900">{formatNumber(property.saves)}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-sm font-semibold text-gray-900">{property.conversions}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-sm text-gray-600">{property.averageTimeOnPage}s</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-sm text-gray-600">{property.bounceRate}%</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        {property.trend === 'up' && (
                          <>
                            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm font-semibold text-green-600">+{property.trendPercentage}%</span>
                          </>
                        )}
                        {property.trend === 'down' && (
                          <>
                            <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1V9a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586 3.707 5.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm font-semibold text-red-600">{property.trendPercentage}%</span>
                          </>
                        )}
                        {property.trend === 'stable' && (
                          <>
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
                            </svg>
                            <span className="text-sm font-semibold text-gray-600">{property.trendPercentage}%</span>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Geographic Distribution</h3>
          <div className="space-y-4">
            {geographicData.map((location) => (
              <div key={`${location.city}-${location.state}`}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm font-semibold text-gray-900">{location.city}, {location.state}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Views</p>
                      <p className="text-sm font-semibold text-gray-900">{formatNumber(location.views)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Inquiries</p>
                      <p className="text-sm font-semibold text-gray-900">{formatNumber(location.inquiries)}</p>
                    </div>
                    <div className="text-right w-16">
                      <p className="text-sm font-semibold text-gold-mid">{location.percentage}%</p>
                    </div>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-gold-mid to-gold-deep h-2 rounded-full transition-all duration-500"
                    style={{ width: `${location.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
