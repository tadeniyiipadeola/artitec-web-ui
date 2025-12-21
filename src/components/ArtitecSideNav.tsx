'use client';

/**
 * ARTITEC SIDE NAVIGATION
 *
 * Clean minimal sidebar navigation with edge collapse button
 * - Edge collapse button (floating outside sidebar)
 * - Clean white background
 * - Gold accent for active states
 * - Simple hover effects
 * - Navigation: Home Feed, Explore, Activity, Profile
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export type SideNavTab = 'home' | 'explore' | 'activity' | 'profile';

interface ArtitecSideNavProps {
  activeTab: SideNavTab;
}

export default function ArtitecSideNav({ activeTab }: ArtitecSideNavProps) {
  const [navCollapsed, setNavCollapsed] = useState(false);
  const router = useRouter();
  const { user } = useAuth();

  return (
    <aside className={`group/sidebar relative ${navCollapsed ? 'w-[70px]' : 'w-64'} bg-white border-r border-gray-100 flex flex-col flex-shrink-0 h-full z-40 transition-all duration-300 ease-in-out hidden lg:flex`}>

      {/* Edge Collapse Button */}
      <button
        onClick={() => setNavCollapsed(!navCollapsed)}
        className="absolute -right-3 top-3.5 z-50 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-slate-900 shadow-sm hover:shadow hover:scale-110 transition-all focus:outline-none"
      >
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-300 ${navCollapsed ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Sidebar Content Container */}
      <div className="flex flex-col h-full overflow-y-auto overflow-x-hidden pt-2 px-2 pb-2">

        {/* Main Navigation */}
        <nav className="space-y-1 flex-1">

          {/* Home Feed */}
          <button
            onClick={() => router.push('/homefeed')}
            className={`nav-item w-full flex items-center gap-3 px-3 py-3 text-base font-semibold rounded-lg transition-all duration-200 group ${
              activeTab === 'home'
                ? 'bg-gradient-to-r from-blue-50 to-blue-50/50 text-blue-700 shadow-sm'
                : 'text-gray-600 hover:bg-blue-50/50 hover:text-blue-700'
            }`}
            title={navCollapsed ? 'Home Feed' : ''}
          >
            <div className={`p-2 rounded-md transition-colors ${
              activeTab === 'home'
                ? 'bg-blue-100 text-blue-600'
                : 'bg-gray-100 text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-600'
            }`}>
              <svg
                className="w-6 h-6 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            {!navCollapsed && <span className="sidebar-text">Home Feed</span>}
          </button>

          {/* Explore */}
          <button
            onClick={() => router.push('/homefeed/explore')}
            className={`nav-item w-full flex items-center gap-3 px-3 py-3 text-base font-semibold rounded-lg transition-all duration-200 group ${
              activeTab === 'explore'
                ? 'bg-gradient-to-r from-violet-50 to-violet-50/50 text-violet-700 shadow-sm'
                : 'text-gray-600 hover:bg-violet-50/50 hover:text-violet-700'
            }`}
            title={navCollapsed ? 'Explore' : ''}
          >
            <div className={`p-2 rounded-md transition-colors ${
              activeTab === 'explore'
                ? 'bg-violet-100 text-violet-600'
                : 'bg-gray-100 text-gray-500 group-hover:bg-violet-100 group-hover:text-violet-600'
            }`}>
              <svg
                className="w-6 h-6 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            {!navCollapsed && <span className="sidebar-text">Explore</span>}
          </button>

          {/* Activity */}
          <button
            onClick={() => router.push('/homefeed/activity')}
            className={`nav-item w-full flex items-center gap-3 px-3 py-3 text-base font-semibold rounded-lg transition-all duration-200 group ${
              activeTab === 'activity'
                ? 'bg-gradient-to-r from-rose-50 to-rose-50/50 text-rose-700 shadow-sm'
                : 'text-gray-600 hover:bg-rose-50/50 hover:text-rose-700'
            }`}
            title={navCollapsed ? 'Activity' : ''}
          >
            <div className={`p-2 rounded-md transition-colors ${
              activeTab === 'activity'
                ? 'bg-rose-100 text-rose-600'
                : 'bg-gray-100 text-gray-500 group-hover:bg-rose-100 group-hover:text-rose-600'
            }`}>
              <svg
                className="w-6 h-6 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            {!navCollapsed && <span className="sidebar-text">Activity</span>}
          </button>

          {/* Community */}
          <button
            onClick={() => router.push('/homefeed/profiles/community/CMY-1763002158-W1Y12N')}
            className={`nav-item w-full flex items-center gap-3 px-3 py-3 text-base font-semibold rounded-lg transition-all duration-200 group ${
              activeTab === 'profile'
                ? 'bg-gradient-to-r from-amber-50 to-amber-50/50 text-amber-700 shadow-sm'
                : 'text-gray-600 hover:bg-amber-50/50 hover:text-amber-700'
            }`}
            title={navCollapsed ? 'Community' : ''}
          >
            <div className={`p-2 rounded-md transition-colors ${
              activeTab === 'profile'
                ? 'bg-amber-100 text-amber-600'
                : 'bg-gray-100 text-gray-500 group-hover:bg-amber-100 group-hover:text-amber-600'
            }`}>
              <svg
                className="w-6 h-6 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            {!navCollapsed && <span className="sidebar-text">Community</span>}
          </button>
        </nav>

        {/* User Profile */}
        {user && (
          <div className="mt-auto pt-3 border-t border-gray-100 flex-shrink-0">
            <div
              className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors nav-item"
              title={navCollapsed ? user.name : ''}
            >
              <div className="relative flex-shrink-0">
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-sm"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center text-white text-sm font-semibold ring-2 ring-white shadow-sm">
                    {user.name?.[0] || 'U'}
                  </div>
                )}
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              {!navCollapsed && (
                <>
                  <div className="flex-1 overflow-hidden user-details">
                    <p className="text-sm font-semibold text-slate-900 truncate">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  </div>
                  <svg className="w-4 h-4 text-gray-400 user-details" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                  </svg>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Collapsed state styles */}
      <style jsx>{`
        .sidebar-text {
          transition: opacity 0.2s;
          white-space: nowrap;
        }
        ${navCollapsed ? `
          .sidebar-text,
          .user-details {
            opacity: 0;
            width: 0;
            display: none;
          }
          .nav-item {
            justify-content: center;
            padding-left: 0;
            padding-right: 0;
          }
        ` : ''}
      `}</style>
    </aside>
  );
}
