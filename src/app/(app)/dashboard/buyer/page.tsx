'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/customer/AuthContext';
import { useRecentProperties, useSavedProperties } from '@/hooks/useProperties';
import { useRecommendedBuilders } from '@/hooks/useBuilders';
import { logger, createLogContext } from '@/utils/logger';

export default function BuyerDashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  // Fetch data using React Query hooks
  const { data: recentProperties, isLoading: loadingRecent, error: errorRecent } = useRecentProperties(10);
  const { data: savedProperties, isLoading: loadingSaved, error: errorSaved } = useSavedProperties();
  const { data: recommendedBuilders, isLoading: loadingBuilders, error: errorBuilders } = useRecommendedBuilders(3);

  useEffect(() => {
    const context = createLogContext('BuyerDashboardPage', {
      userId: user?.id,
      userRole: user?.role,
    });

    if (!loading && (!user || user.role !== 'buyer')) {
      logger.warn('Unauthorized access attempt to buyer dashboard', {
        ...context,
        metadata: {
          hasUser: !!user,
          userRole: user?.role,
          expectedRole: 'buyer',
        },
      });

      logger.navigation('/feed/buyer', '/login', context);
      router.push('/login');
    } else if (!loading && user && user.role === 'buyer') {
      logger.info('Buyer dashboard page loaded', {
        ...context,
        metadata: {
          hasRecentProperties: !!recentProperties,
          hasSavedProperties: !!savedProperties,
          hasRecommendedBuilders: !!recommendedBuilders,
        },
      });
    }
  }, [user, loading, router, recentProperties, savedProperties, recommendedBuilders]);

  // Log data fetching errors
  useEffect(() => {
    const context = createLogContext('BuyerDashboardPage', {
      userId: user?.id,
      userRole: user?.role,
    });

    if (errorRecent) {
      logger.error('Failed to fetch recent properties', errorRecent as Error, {
        ...context,
        action: 'data_fetch',
      });
    }

    if (errorSaved) {
      logger.error('Failed to fetch saved properties', errorSaved as Error, {
        ...context,
        action: 'data_fetch',
      });
    }

    if (errorBuilders) {
      logger.error('Failed to fetch recommended builders', errorBuilders as Error, {
        ...context,
        action: 'data_fetch',
      });
    }
  }, [errorRecent, errorSaved, errorBuilders, user]);

  if (loading || !user) {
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-gold-mid to-gold-deep">
                <span className="text-xl font-bold text-white">A</span>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gold-deep to-gold-deep bg-clip-text text-transparent">
                Artitec
              </h1>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search properties, builders, communities..."
                  className="w-full px-4 py-2 pl-10 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-mid focus:border-transparent"
                />
                <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
                <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-gold-mid"></span>
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <svg className="h-6 w-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <div className="flex items-center space-x-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold text-gray-900">{user.firstName || 'Buyer'} {user.lastName || ''}</p>
                  <p className="text-xs text-gray-500">Home Buyer</p>
                </div>
                <button className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {(user.firstName?.[0] || 'B').toUpperCase()}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.firstName || 'there'}!
          </h2>
          <p className="text-gray-600">
            Discover your dream home from verified builders and exclusive communities
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Saved Properties</p>
                {loadingSaved ? (
                  <div className="h-8 w-12 bg-gray-200 animate-pulse rounded"></div>
                ) : (
                  <p className="text-2xl font-bold text-gray-900">{savedProperties?.length || 0}</p>
                )}
              </div>
              <div className="w-12 h-12 rounded-lg bg-gold-mid/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-gold-mid" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Following</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Tours Scheduled</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">New Listings</p>
                {loadingRecent ? (
                  <div className="h-8 w-12 bg-gray-200 animate-pulse rounded"></div>
                ) : (
                  <p className="text-2xl font-bold text-gray-900">{recentProperties?.length || 0}</p>
                )}
              </div>
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Feed Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Your Feed</h3>
              <div className="flex space-x-2">
                <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-gold-mid to-gold-deep text-white text-sm font-semibold">
                  For You
                </button>
                <button className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 text-sm font-semibold hover:bg-gray-200 transition-colors">
                  Following
                </button>
              </div>
            </div>

            {/* Feed Cards */}
            {loadingRecent ? (
              // Loading skeleton
              [1, 2, 3].map((item) => (
                <div key={item} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="h-96 bg-gray-200 animate-pulse"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-gray-200 animate-pulse rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-full"></div>
                    <div className="h-4 bg-gray-200 animate-pulse rounded w-2/3"></div>
                  </div>
                </div>
              ))
            ) : errorRecent ? (
              // Error state
              <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                <svg className="w-12 h-12 text-red-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-700 font-semibold mb-1">Failed to load properties</p>
                <p className="text-red-600 text-sm">Please try refreshing the page</p>
              </div>
            ) : recentProperties && recentProperties.length > 0 ? (
              // Real property data
              recentProperties.map((property) => (
                <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  {/* Property Image */}
                  <div className="relative h-96 bg-gradient-to-br from-gray-200 to-gray-300">
                    {property.images && property.images.length > 0 && (
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-gray-900">
                        {property.status || 'New Listing'}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors">
                        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Property Info */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {property.builderName?.[0]?.toUpperCase() || 'B'}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{property.builderName || 'Builder'}</p>
                          <p className="text-sm text-gray-500">
                            {property.createdAt ? new Date(property.createdAt).toLocaleDateString() : 'Recently posted'}
                          </p>
                        </div>
                      </div>
                      <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-gold-mid to-gold-deep text-white text-sm font-semibold hover:from-gold-deep hover:to-gold-deep transition-all">
                        Follow
                      </button>
                    </div>

                    <h4 className="text-xl font-bold text-gray-900 mb-2">{property.title}</h4>
                    <p className="text-gray-600 mb-4">{property.description || 'No description available'}</p>

                    <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                      {property.bedrooms && (
                        <span className="flex items-center">
                          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                          </svg>
                          {property.bedrooms} beds
                        </span>
                      )}
                      {property.bathrooms && (
                        <span className="flex items-center">
                          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                          </svg>
                          {property.bathrooms} baths
                        </span>
                      )}
                      {property.squareFeet && (
                        <span className="flex items-center">
                          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                          {property.squareFeet.toLocaleString()} sqft
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <p className="text-2xl font-bold bg-gradient-to-r from-gold-deep to-gold-deep bg-clip-text text-transparent">
                        ${property.price?.toLocaleString() || 'N/A'}
                      </p>
                      <div className="flex space-x-2">
                        <button className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                          <span className="text-sm font-semibold text-gray-600">0</span>
                        </button>
                        <button className="flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Empty state
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center col-span-full">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No properties found</h3>
                <p className="text-gray-600">Check back later for new listings</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recommended Builders */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recommended Builders</h3>
              <div className="space-y-4">
                {loadingBuilders ? (
                  // Loading skeleton
                  [1, 2, 3].map((item) => (
                    <div key={item} className="flex items-center justify-between animate-pulse">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                        <div className="space-y-2">
                          <div className="h-3 w-24 bg-gray-200 rounded"></div>
                          <div className="h-2 w-16 bg-gray-200 rounded"></div>
                        </div>
                      </div>
                      <div className="h-7 w-14 bg-gray-200 rounded"></div>
                    </div>
                  ))
                ) : recommendedBuilders && recommendedBuilders.length > 0 ? (
                  // Real builder data
                  recommendedBuilders.map((builder) => (
                    <div key={builder.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center">
                          {builder.profileImage ? (
                            <img
                              src={builder.profileImage}
                              alt={builder.companyName}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          ) : (
                            <span className="text-white font-bold text-sm">
                              {builder.companyName?.[0]?.toUpperCase() || 'B'}
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{builder.companyName || 'Builder'}</p>
                          <p className="text-xs text-gray-500">{builder.propertyCount || 0} properties</p>
                        </div>
                      </div>
                      <button className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-gold-mid to-gold-deep text-white text-xs font-semibold hover:from-gold-deep hover:to-gold-deep transition-all">
                        Follow
                      </button>
                    </div>
                  ))
                ) : (
                  // Empty state
                  <p className="text-sm text-gray-500 text-center py-4">No builders to show</p>
                )}
              </div>
            </div>

            {/* Upcoming Tours */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Upcoming Tours</h3>
              <div className="space-y-4">
                {[1, 2].map((item) => (
                  <div key={item} className="p-4 rounded-lg bg-gold-mid/5 border border-gold-mid/20">
                    <p className="text-sm font-semibold text-gray-900 mb-1">Modern Home Tour</p>
                    <p className="text-xs text-gray-600 mb-2">Tomorrow, 2:00 PM</p>
                    <p className="text-xs text-gold-deep font-medium">Oakwood Community</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="grid grid-cols-5 h-16">
          <button className="flex flex-col items-center justify-center text-gold-mid">
            <svg className="w-6 h-6 mb-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
            </svg>
            <span className="text-xs font-semibold">Home</span>
          </button>
          <Link href="/feed/explore" className="flex flex-col items-center justify-center text-gray-600">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-xs">Explore</span>
          </Link>
          <button className="flex flex-col items-center justify-center -mt-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-gold-mid to-gold-deep flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </button>
          <button className="flex flex-col items-center justify-center text-gray-600">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="text-xs">Saved</span>
          </button>
          <button className="flex flex-col items-center justify-center text-gray-600">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
