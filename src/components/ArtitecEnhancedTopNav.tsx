'use client';

/**
 * ARTITEC ENHANCED TOP NAVIGATION
 *
 * Premium glassmorphic top navigation bar matching HomeFeed design
 * - Logo with enhanced glassmorphic container and corner accents
 * - Search bar in center (desktop only)
 * - Action buttons: Notifications, Messages, Profile
 * - Active indicator on profile
 */

import { useAuth } from '@/contexts/AuthContext';

export default function ArtitecEnhancedTopNav() {
  const { user } = useAuth();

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
            <div className="relative ml-2 group/profile cursor-pointer">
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
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
