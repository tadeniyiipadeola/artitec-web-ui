'use client';

/**
 * ARTITEC BOTTOM NAVIGATION - iOS IGTabBar Match
 *
 * Instagram-style bottom tab bar matching iOS IGTabBar exactly
 * - 5 tabs total: Home, Search (Explore), Create (center +), Activity (Heart), Profile
 * - Center floating + button with gold gradient circle
 * - Active tabs use gold gradient
 * - SF Symbols-style icons
 */

import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export type IGTab = 'home' | 'search' | 'activity' | 'profile';

interface TabConfig {
  id: IGTab;
  label: string;
  path: string;
  icon: (isActive: boolean) => React.ReactElement;
}

interface ArtitecBottomNavProps {
  onCreateClick?: () => void;
}

export default function ArtitecBottomNav({ onCreateClick }: ArtitecBottomNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  // Get profile path based on user role
  const getProfilePath = () => {
    if (!user) return '/homefeed';

    switch (user.role) {
      case 'community':
        return `/homefeed/profiles/community/${user.id}`;
      default:
        // For now, other roles go to home until their profile pages are created
        return '/homefeed';
    }
  };

  const tabs: TabConfig[] = [
    {
      id: 'home',
      label: 'Home',
      path: '/homefeed',
      icon: (isActive) => (
        <svg className="w-7 h-7" fill={isActive ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={isActive ? 0 : 2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
    },
    {
      id: 'search',
      label: 'Explore',
      path: '/homefeed/explore',
      icon: (isActive) => (
        <svg className="w-7 h-7" fill={isActive ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      ),
    },
    {
      id: 'activity',
      label: 'Activity',
      path: '/homefeed/activity',
      icon: (isActive) => (
        <svg className="w-7 h-7" fill={isActive ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={isActive ? 0 : 2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
    },
    {
      id: 'profile',
      label: 'Community',
      path: getProfilePath(),
      icon: (isActive) => (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
  ];

  const isTabActive = (tab: TabConfig) => {
    // Special handling for home tab - exact match only
    if (tab.path === '/homefeed') {
      return pathname === tab.path;
    }

    // Special handling for profile tab - check if viewing any profile
    if (tab.id === 'profile') {
      return pathname?.includes('/profiles/');
    }

    return pathname?.startsWith(tab.path);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/70 backdrop-blur-xl border-t border-gray-100 z-50 shadow-lg supports-[backdrop-filter]:bg-white/50">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {/* Home tab */}
          <button
            onClick={() => router.push(tabs[0].path)}
            className={`flex flex-col items-center p-2 transition-colors ${
              isTabActive(tabs[0]) ? 'text-gold-mid' : 'text-gray-600 hover:text-gray-900'
            }`}
            aria-label={tabs[0].label}
          >
            {tabs[0].icon(isTabActive(tabs[0]))}
          </button>

          {/* Search tab */}
          <button
            onClick={() => router.push(tabs[1].path)}
            className={`flex flex-col items-center p-2 transition-colors ${
              isTabActive(tabs[1]) ? 'text-gold-mid' : 'text-gray-600 hover:text-gray-900'
            }`}
            aria-label={tabs[1].label}
          >
            {tabs[1].icon(isTabActive(tabs[1]))}
          </button>

          {/* Center floating + button */}
          <button
            onClick={onCreateClick}
            className="flex flex-col items-center p-2"
            aria-label="Create"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-gold-mid to-gold-deep rounded-full flex items-center justify-center -mt-6 shadow-lg hover:shadow-xl transition-shadow">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </button>

          {/* Activity tab */}
          <button
            onClick={() => router.push(tabs[2].path)}
            className={`flex flex-col items-center p-2 transition-colors ${
              isTabActive(tabs[2]) ? 'text-gold-mid' : 'text-gray-600 hover:text-gray-900'
            }`}
            aria-label={tabs[2].label}
          >
            {tabs[2].icon(isTabActive(tabs[2]))}
          </button>

          {/* Profile tab */}
          <button
            onClick={() => router.push(tabs[3].path)}
            className={`flex flex-col items-center p-2 transition-colors ${
              isTabActive(tabs[3]) ? 'text-gold-mid' : 'text-gray-600 hover:text-gray-900'
            }`}
            aria-label={tabs[3].label}
          >
            {tabs[3].icon(isTabActive(tabs[3]))}
          </button>
        </div>
      </div>
    </div>
  );
}
