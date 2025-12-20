'use client';

/**
 * ARTITEC ENHANCED TOP NAVIGATION
 *
 * Premium glassmorphic top navigation bar matching HomeFeed design
 * - Logo with enhanced glassmorphic container and corner accents
 * - Search bar in center (desktop only)
 * - Action buttons: Notifications, Messages, Profile
 * - Active indicator on profile
 * - Profile dropdown menu
 */

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function ArtitecEnhancedTopNav() {
  const { user, logout, adminMode, toggleAdminMode } = useAuth();
  const router = useRouter();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    };

    if (showProfileDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileDropdown]);

  const handleSignOut = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-gray-200/50 shadow-sm supports-[backdrop-filter]:bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left: Logo with enhanced glassmorphic container */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative p-2 rounded-xl bg-gradient-to-br from-gold-400/10 to-gold-500/5 backdrop-blur-sm border border-gold-400/20 shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
              <svg className="h-6 w-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
              </svg>
              {/* Corner accents */}
              <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-gold-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-gold-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <span className="text-2xl font-semibold tracking-tight text-gray-900 group-hover:text-gold-600 transition-colors">Artitec</span>
          </div>

          {/* Center: Enhanced Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400 group-focus-within:text-gold-500 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                className="block w-full pl-11 pr-4 py-2.5 border border-gray-200/50 rounded-full text-sm leading-5 bg-white/50 backdrop-blur-md text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400/50 focus:bg-white/70 hover:bg-white/60 transition-all duration-200 shadow-sm"
                placeholder="Search projects, builders, or locations..."
              />
            </div>
          </div>

          {/* Right: Enhanced Icon Buttons */}
          <div className="flex items-center gap-2">
            {/* Notifications with glassmorphic hover */}
            <button className="relative p-2.5 rounded-xl text-gray-500 hover:text-rose-500 hover:bg-rose-50/80 hover:backdrop-blur-sm transition-all duration-200 group/notif">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {/* Notification badge */}
              <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white opacity-0 group-hover/notif:opacity-100 transition-opacity"></div>
            </button>

            {/* Messages with glassmorphic hover */}
            <button className="p-2.5 rounded-xl text-gray-500 hover:text-blue-500 hover:bg-blue-50/80 hover:backdrop-blur-sm transition-all duration-200">
              <svg className="h-5 w-5 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>

            {/* Profile with enhanced glassmorphic ring */}
            <div ref={dropdownRef} className="relative ml-2">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="group/profile cursor-pointer focus:outline-none"
              >
                <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-white/80 ring-2 ring-gray-200/50 group-hover/profile:ring-gold-400/50 group-hover/profile:scale-105 transition-all duration-300 shadow-md">
                  {user?.profileImage ? (
                    <img src={user.profileImage} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{user?.name?.[0] || 'U'}</span>
                    </div>
                  )}
                </div>
                {/* Active indicator */}
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow-sm"></div>
              </button>

              {/* Profile Dropdown Menu */}
              {showProfileDropdown && (
                <div className="absolute right-0 mt-3 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden animate-fadeIn origin-top-right">
                  <style jsx>{`
                    @keyframes fadeIn {
                      from {
                        opacity: 0;
                        transform: scale(0.95) translateY(-10px);
                      }
                      to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                      }
                    }
                    .animate-fadeIn {
                      animation: fadeIn 0.2s ease-out;
                    }
                  `}</style>
                  {/* User Info Header */}
                  <div className="bg-gradient-to-br from-gold-400/10 to-gold-500/5 p-4 border-b border-gray-200/50">
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-white ring-2 ring-gold-400/30 shadow-md flex-shrink-0">
                        {user?.profileImage ? (
                          <img src={user.profileImage} alt="Profile" className="h-full w-full object-cover" />
                        ) : (
                          <div className="h-full w-full bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 flex items-center justify-center">
                            <span className="text-white font-bold text-lg">{user?.name?.[0] || 'U'}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{user?.name || 'User'}</p>
                        <p className="text-xs text-gray-500 truncate">{user?.email || 'user@example.com'}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 bg-gradient-to-r from-gold-400 to-gold-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
                          {user?.role || 'Member'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Community Admin Dashboard Link - Only show for community admin users */}
                  {user?.role === 'community_admin' && (
                    <>
                      <div className="px-4 py-3 bg-gradient-to-r from-emerald-50 to-teal-50 border-y border-emerald-100/50">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="p-1.5 rounded-lg bg-emerald-100">
                            <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-emerald-900">Community Admin</p>
                            <p className="text-xs text-emerald-600">Manage your communities</p>
                          </div>
                        </div>

                        {/* Admin Dashboard Button */}
                        <button
                          onClick={() => {
                            toggleAdminMode(); // Enable admin mode
                            router.push('/homefeed/profiles/community/highlands/admin/dashboard');
                            setShowProfileDropdown(false);
                          }}
                          className="w-full px-3 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 group"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h7v11H3V10zm11 0h7v11h-7V10zM3 3h7v5H3V3zm11 0h7v5h-7V3z" />
                          </svg>
                          <span className="text-sm font-semibold">Admin Dashboard</span>
                          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </button>

                        {adminMode && (
                          <div className="mt-2 px-2 py-1.5 bg-emerald-100/50 rounded-lg border border-emerald-200/50">
                            <p className="text-xs text-emerald-700 font-medium flex items-center gap-1.5">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              Admin mode active
                            </p>
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {/* Quick Navigation */}
                  <div className="py-2">
                    <button
                      onClick={() => router.push('/homefeed/profiles/community/highlands')}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left group"
                    >
                      <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">My Community</p>
                        <p className="text-xs text-gray-500">View community page</p>
                      </div>
                    </button>
                    <button
                      onClick={() => router.push('/homefeed')}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left group"
                    >
                      <div className="p-2 rounded-lg bg-violet-50 text-violet-600 group-hover:bg-violet-100 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">My Properties</p>
                        <p className="text-xs text-gray-500">Listed properties</p>
                      </div>
                    </button>
                    <button
                      onClick={() => console.log('Saved items')}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left group"
                    >
                      <div className="p-2 rounded-lg bg-rose-50 text-rose-600 group-hover:bg-rose-100 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">Saved Items</p>
                        <p className="text-xs text-gray-500">Favorites & bookmarks</p>
                      </div>
                    </button>
                    <button
                      onClick={() => router.push('/homefeed/activity')}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left group"
                    >
                      <div className="p-2 rounded-lg bg-amber-50 text-amber-600 group-hover:bg-amber-100 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">My Activity</p>
                        <p className="text-xs text-gray-500">Likes, comments, views</p>
                      </div>
                    </button>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gray-200/50 mx-2"></div>

                  {/* Settings Section */}
                  <div className="py-2">
                    <button
                      onClick={() => {
                        if (user?.role === 'community_admin') {
                          router.push('/homefeed/profiles/community/highlands/admin/settings');
                        } else {
                          router.push('/homefeed/settings/account');
                        }
                        setShowProfileDropdown(false);
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left group"
                    >
                      <svg className="w-4 h-4 text-gray-600 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-sm font-medium text-gray-900">
                        {user?.role === 'community_admin' ? 'Admin Settings' : 'Account Settings'}
                      </span>
                    </button>
                    <button
                      onClick={() => console.log('Notifications')}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left group"
                    >
                      <svg className="w-4 h-4 text-gray-600 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                      <span className="text-sm font-medium text-gray-900">Notification Settings</span>
                    </button>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gray-200/50 mx-2"></div>

                  {/* Support & Sign Out */}
                  <div className="py-2">
                    <button
                      onClick={() => console.log('Help')}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left group"
                    >
                      <svg className="w-4 h-4 text-gray-600 group-hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-medium text-gray-900">Help & Support</span>
                    </button>
                    <button
                      onClick={handleSignOut}
                      className="w-full px-4 py-2.5 flex items-center gap-3 hover:bg-red-50 transition-colors text-left group"
                    >
                      <svg className="w-4 h-4 text-gray-600 group-hover:text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span className="text-sm font-medium text-gray-900 group-hover:text-red-600">Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
