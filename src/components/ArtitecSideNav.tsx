'use client';

/**
 * ARTITEC MODERN SIDEBAR NAVIGATION
 *
 * Dark sidebar with amber accents matching the new design system
 * - Dark background (#0F1117)
 * - Amber accent colors for active states
 * - Consistent navigation across all platform pages
 * - User profile section at bottom
 */

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getAllCommunities, getCommunityById } from '@/data/communities';
import {
  Home,
  Search,
  BarChart2,
  Users,
  PlusCircle,
  ChevronsUpDown,
  UserCircle,
  Shield,
  Clock,
  Info,
  Image as ImageIcon,
  Calendar,
  Mail,
  LayoutGrid,
} from 'lucide-react';

export type ActivePage = 'homefeed' | 'explore' | 'activity' | 'settings';

interface Community {
  id: string;
  name: string;
}

interface ArtitecSideNavProps {
  user: any;
  activePage?: ActivePage;
  currentCommunity?: Community;
  profileActive?: boolean;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export default function ArtitecSideNav({
  user,
  activePage,
  currentCommunity,
  profileActive,
  collapsed = false,
  onToggleCollapse
}: ArtitecSideNavProps) {
  const [showCommunitySwitcher, setShowCommunitySwitcher] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const sidebarCollapsed = collapsed;

  const toggleSidebar = () => {
    if (onToggleCollapse) {
      onToggleCollapse();
    }
    // Close menus when collapsing
    if (!sidebarCollapsed) {
      setShowCommunitySwitcher(false);
      setShowProfileMenu(false);
    }
  };

  const allCommunities = getAllCommunities();

  // Close profile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    }

    if (showProfileMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu]);

  return (
    <aside className={`${sidebarCollapsed ? 'w-20' : 'w-64'} bg-[#0F1117] text-gray-400 hidden lg:flex flex-col flex-shrink-0 z-20 border-r border-gray-800 relative transition-all duration-300`}>
      {/* Collapse Button */}
      <button
        onClick={toggleSidebar}
        className="hidden md:flex absolute top-20 -right-3 w-6 h-6 rounded-full border border-gray-700 bg-[#0F1117] items-center justify-center text-gray-500 hover:text-white hover:bg-white/5 transition-colors z-10 shadow-lg"
      >
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-300 ${sidebarCollapsed ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-gray-800/50 flex-shrink-0">
        <Link href="/homefeed" className="flex items-center gap-3 text-white overflow-hidden">
          <div className="w-8 h-8 flex-shrink-0 relative">
            <Image
              src="/artitec_logo.png"
              alt="Artitec Logo"
              width={32}
              height={32}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          {!sidebarCollapsed && <span className="font-serif text-xl font-bold tracking-tight">Artitec</span>}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-0.5 overflow-y-auto custom-scrollbar">
        <div className="mb-6 px-3">
          {!sidebarCollapsed && (
            <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
              Platform
            </p>
          )}
          <NavLink href="/homefeed" icon={<Home size={18} />} active={activePage === 'homefeed'} collapsed={sidebarCollapsed}>
            Home Feed
          </NavLink>
          <NavLink href="/explore" icon={<Search size={18} />} active={activePage === 'explore'} collapsed={sidebarCollapsed}>
            Explore
          </NavLink>
          <NavLink href="/activity" icon={<BarChart2 size={18} />} active={activePage === 'activity'} collapsed={sidebarCollapsed}>
            Activity
          </NavLink>
        </div>

        {currentCommunity ? (
          // Community Switcher - shown when viewing a community
          <div className="mb-6 px-3">
            <div className="relative">
              <button
                onClick={() => !sidebarCollapsed && setShowCommunitySwitcher(!showCommunitySwitcher)}
                className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center px-2' : 'justify-between px-3'} py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all group border border-white/5`}
                title={sidebarCollapsed ? currentCommunity.name : undefined}
              >
                {sidebarCollapsed ? (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                      {currentCommunity.avatar ? (
                        <Image
                          src={currentCommunity.avatar}
                          alt={currentCommunity.name}
                          width={32}
                          height={32}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100">
                          <LayoutGrid size={16} className="text-gray-600" />
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                        <div className="w-full h-full rounded-full overflow-hidden bg-white">
                          {currentCommunity.avatar ? (
                            <Image
                              src={currentCommunity.avatar}
                              alt={currentCommunity.name}
                              width={32}
                              height={32}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100">
                              <LayoutGrid size={16} className="text-gray-600" />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-left min-w-0">
                        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Community</p>
                        <p className="text-sm font-semibold text-white truncate">{currentCommunity.name}</p>
                      </div>
                    </div>
                    <ChevronsUpDown size={16} className="text-gray-500 flex-shrink-0" />
                  </>
                )}
              </button>

              {/* Dropdown */}
              {showCommunitySwitcher && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1f2e] border border-gray-700 rounded-lg shadow-xl z-30 overflow-hidden">
                  <div className="p-2">
                    <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest px-3 py-2">
                      Switch Community
                    </p>
                    {allCommunities.map((community) => (
                      <Link
                        key={community.id}
                        href={`/homefeed/profiles/community/${community.id}`}
                        onClick={() => setShowCommunitySwitcher(false)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                          currentCommunity.id === community.id
                            ? 'bg-brand-400/10 text-brand-400'
                            : 'text-gray-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                          <div className="w-full h-full rounded-full overflow-hidden bg-white">
                            {community.avatar ? (
                              <Image
                                src={community.avatar}
                                alt={community.name}
                                width={24}
                                height={24}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                <LayoutGrid size={12} className="text-gray-600" />
                              </div>
                            )}
                          </div>
                        </div>
                        {community.name}
                      </Link>
                    ))}
                  </div>
                  <div className="border-t border-gray-700 p-2">
                    <Link
                      href="/homefeed"
                      onClick={() => setShowCommunitySwitcher(false)}
                      className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                    >
                      <Home size={16} />
                      Back to Platform
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          // Communities List - shown on platform pages
          <div className="mb-6 px-3">
            {!sidebarCollapsed && (
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest pl-2">
                  Communities
                </p>
                <button className="text-gray-500 hover:text-brand-400 transition-colors">
                  <PlusCircle size={14} />
                </button>
              </div>
            )}
            {allCommunities.map((community) => (
              <Link
                key={community.id}
                href={`/homefeed/profiles/community/${community.id}`}
                className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2 text-sm font-medium rounded-md transition-all group hover:text-white hover:bg-white/5`}
                title={sidebarCollapsed ? community.name : undefined}
              >
                <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-white">
                    {community.avatar ? (
                      <Image
                        src={community.avatar}
                        alt={community.name}
                        width={20}
                        height={20}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100">
                        <LayoutGrid size={10} className="text-gray-600" />
                      </div>
                    )}
                  </div>
                </div>
                {!sidebarCollapsed && <span>{community.name}</span>}
              </Link>
            ))}
          </div>
        )}

        {/* Administrator Profile Section */}
        {user?.role === 'community_admin' && (
          <div className="px-3">
            {!sidebarCollapsed && (
              <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
                Administrator Profile
              </p>
            )}
            {currentCommunity && (
              <NavLink
                href={`/homefeed/profiles/community/${currentCommunity.id}/messages`}
                icon={<Mail size={18} />}
                collapsed={sidebarCollapsed}
              >
                Messages
              </NavLink>
            )}
            <NavLink
              href={`/profile/${user?.id || user?.public_id}?tab=timeline`}
              icon={<Clock size={18} />}
              collapsed={sidebarCollapsed}
            >
              Timeline
            </NavLink>
            <NavLink
              href={`/profile/${user?.id || user?.public_id}?tab=about`}
              icon={<Info size={18} />}
              collapsed={sidebarCollapsed}
            >
              About
            </NavLink>
            <NavLink
              href={`/profile/${user?.id || user?.public_id}?tab=photos`}
              icon={<ImageIcon size={18} />}
              collapsed={sidebarCollapsed}
            >
              Photos
            </NavLink>
            <NavLink
              href={`/profile/${user?.id || user?.public_id}?tab=events`}
              icon={<Calendar size={18} />}
              collapsed={sidebarCollapsed}
            >
              Community Events
            </NavLink>
          </div>
        )}
      </nav>

      {/* Profile Section */}
      <div className="p-4 border-t border-gray-800/50 relative" ref={profileMenuRef}>
        <button
          onClick={() => !sidebarCollapsed && setShowProfileMenu(!showProfileMenu)}
          className={`flex items-center ${sidebarCollapsed ? 'justify-center' : 'gap-3'} w-full p-2 rounded-md transition-colors text-left group ${
            profileActive
              ? 'bg-white/10 shadow-sm border border-white/5'
              : 'hover:bg-white/5'
          }`}
          title={sidebarCollapsed ? (user?.name || user?.firstName || 'User') : undefined}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] shadow-lg flex-shrink-0">
            <div className="w-full h-full rounded-full overflow-hidden bg-white">
              {user?.avatar ? (
                <Image
                  src={user.avatar}
                  alt={user?.name || user?.firstName || 'User'}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-brand-400 to-brand-500 text-black font-semibold text-sm">
                  {user?.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) ||
                   user?.firstName?.[0]?.toUpperCase() + (user?.lastName?.[0]?.toUpperCase() || '') ||
                   'U'}
                </div>
              )}
            </div>
          </div>
          {!sidebarCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {user?.name || (user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.firstName || 'User')}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user?.role ? formatRole(user.role) : 'Community Member'}
                </p>
              </div>
              <ChevronsUpDown size={14} className="text-gray-500 flex-shrink-0" />
            </>
          )}
        </button>

        {/* Profile Dropdown Menu */}
        {showProfileMenu && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-[#1a1f2e] border border-gray-700 rounded-lg shadow-xl overflow-hidden">
            <div className="p-2">
              {/* User's Profile Page */}
              {user?.id && (
                <Link
                  href={`/profile/${user.id}`}
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                >
                  <UserCircle size={18} />
                  <span>Your Profile</span>
                </Link>
              )}

              {/* Admin Dashboard - only for community_admin */}
              {user?.role === 'community_admin' && currentCommunity?.id && (
                <Link
                  href={`/homefeed/profiles/community/${currentCommunity.id}/admin/dashboard`}
                  onClick={(e) => {
                    console.log('Admin Dashboard clicked, navigating to:', `/homefeed/profiles/community/${currentCommunity.id}/admin/dashboard`);
                    console.log('currentCommunity:', currentCommunity);
                    setShowProfileMenu(false);
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                >
                  <Shield size={18} className="text-brand-400" />
                  <span>Admin Dashboard</span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

// Helper function to format role names
function formatRole(role: string): string {
  const roleMap: Record<string, string> = {
    'buyer': 'Buyer',
    'builder': 'Builder',
    'community': 'Community',
    'community_admin': 'Community Admin',
    'sales_rep': 'Sales Representative',
    'admin': 'Administrator',
  };
  return roleMap[role] || role.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// NavLink Component
function NavLink({ href, icon, children, active = false, collapsed = false }: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  active?: boolean;
  collapsed?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'} px-3 py-2 text-sm font-medium rounded-md transition-all group ${
        active
          ? 'text-white bg-white/10 shadow-sm border border-white/5'
          : 'hover:text-white hover:bg-white/5'
      }`}
      title={collapsed ? children?.toString() : undefined}
    >
      <span className={active ? 'text-brand-400' : 'group-hover:text-white transition-colors'}>
        {icon}
      </span>
      {!collapsed && children}
    </Link>
  );
}
