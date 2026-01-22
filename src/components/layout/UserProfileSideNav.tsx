'use client';

/**
 * USER PROFILE SIDEBAR NAVIGATION
 *
 * Dark sidebar for user profiles (Corporate Management, Sales Rep, etc.)
 * - Shows user profile info
 * - Profile-specific navigation
 * - Standard platform navigation
 * - User menu at bottom
 */

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/customer/AuthContext';
import {
  Home,
  Search,
  BarChart2,
  Mail,
  Clock,
  Info,
  Image as ImageIcon,
  Calendar,
  Settings,
  LogOut,
  Award,
  Briefcase,
  Users as UsersIcon,
  ChevronsUpDown,
  MapPin,
  Hammer,
} from 'lucide-react';

export type ActivePage = 'homefeed' | 'explore' | 'activity' | 'settings';

interface UserProfile {
  id: string;
  name: string;
  title?: string;
  avatar?: string;
  email?: string;
}

interface BuilderLocation {
  id: string;
  name: string;
  location: string;
  avatar?: string;
}

interface UserProfileSideNavProps {
  user: any;
  activePage?: ActivePage;
  currentProfile: UserProfile;
  profileActive?: boolean;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  builderLocations?: BuilderLocation[];
}

export default function UserProfileSideNav({
  user,
  activePage,
  currentProfile,
  profileActive,
  collapsed = false,
  onToggleCollapse,
  builderLocations: propBuilderLocations
}: UserProfileSideNavProps) {
  const { logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showBuilderSwitcher, setShowBuilderSwitcher] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const builderSwitcherRef = useRef<HTMLDivElement>(null);

  const sidebarCollapsed = collapsed;

  // Use provided builder locations or fallback to mock data
  const builderLocations: BuilderLocation[] = propBuilderLocations || [
    { id: 'BLD-1', name: 'Perry Homes', location: 'Greater Houston Area', avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop' },
    { id: 'BLD-1-DFW', name: 'Perry Homes', location: 'Dallas-Fort Worth', avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop' },
    { id: 'BLD-1-AUS', name: 'Perry Homes', location: 'Austin', avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop' },
    { id: 'BLD-1-SAT', name: 'Perry Homes', location: 'San Antonio', avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop' },
  ];

  // Default to first location (Greater Houston Area)
  const currentBuilder = builderLocations.length > 0 ? builderLocations[0] : null;

  const toggleSidebar = () => {
    if (onToggleCollapse) {
      onToggleCollapse();
    }
    // Close menus when collapsing
    if (!sidebarCollapsed) {
      setShowProfileMenu(false);
      setShowBuilderSwitcher(false);
    }
  };

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
      if (builderSwitcherRef.current && !builderSwitcherRef.current.contains(event.target as Node)) {
        setShowBuilderSwitcher(false);
      }
    }

    if (showProfileMenu || showBuilderSwitcher) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu, showBuilderSwitcher]);

  return (
    <aside className={`${sidebarCollapsed ? 'w-20' : 'w-64'} bg-[#0F1117] text-gray-400 hidden lg:flex flex-col flex-shrink-0 z-20 border-r border-gray-800 sticky top-0 h-screen transition-all duration-300`}>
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
        <Link href="/feed" className="flex items-center gap-3 text-white overflow-hidden">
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
      <nav className="flex-1 px-3 py-6 space-y-0.5 overflow-hidden">
        <div className="mb-6 px-3">
          {!sidebarCollapsed && (
            <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
              Platform
            </p>
          )}
          <NavLink href="/feed" icon={<Home size={18} />} active={activePage === 'homefeed'} collapsed={sidebarCollapsed}>
            Home Feed
          </NavLink>
          <NavLink href="/explore" icon={<Search size={18} />} active={activePage === 'explore'} collapsed={sidebarCollapsed}>
            Explore
          </NavLink>
          <NavLink href="/activity" icon={<BarChart2 size={18} />} active={activePage === 'activity'} collapsed={sidebarCollapsed}>
            Activity
          </NavLink>
        </div>

        {/* Builder Section (for corporate_management) */}
        {user?.role === 'corporate_management' && currentBuilder && (
          <div className="mb-6 px-3">
            {!sidebarCollapsed && (
              <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
                Builder Profile
              </p>
            )}
            <div className="relative" ref={builderSwitcherRef}>
              <button
                onClick={() => !sidebarCollapsed && setShowBuilderSwitcher(!showBuilderSwitcher)}
                className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all group border border-white/5`}
                title={sidebarCollapsed ? currentBuilder.name : undefined}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                      {currentBuilder.avatar ? (
                        <Image
                          src={currentBuilder.avatar}
                          alt={currentBuilder.name}
                          width={32}
                          height={32}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100">
                          <Hammer size={16} className="text-gray-600" />
                        </div>
                      )}
                    </div>
                  </div>
                  {!sidebarCollapsed && (
                    <div className="flex-1 min-w-0 text-left">
                      <p className="text-sm font-semibold text-white truncate">{currentBuilder.name}</p>
                      <p className="text-xs text-gray-500 truncate">{currentBuilder.location}</p>
                    </div>
                  )}
                </div>
                {!sidebarCollapsed && (
                  <ChevronsUpDown size={16} className="text-gray-500 group-hover:text-gray-400 flex-shrink-0" />
                )}
              </button>

              {/* Location Switcher Dropdown */}
              {showBuilderSwitcher && !sidebarCollapsed && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
                  <div className="p-2 border-b border-gray-700">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 py-1">
                      Switch Location
                    </p>
                  </div>
                  <div className="p-2 max-h-64 overflow-y-auto">
                    {builderLocations.map((location) => (
                      <Link
                        key={location.id}
                        href={`/profile/builder/${location.id}`}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                          location.id === currentBuilder.id
                            ? 'bg-brand-400/20 text-brand-400'
                            : 'text-gray-300 hover:bg-white/5'
                        }`}
                        onClick={() => setShowBuilderSwitcher(false)}
                      >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                          <div className="w-full h-full rounded-full overflow-hidden bg-white">
                            {location.avatar ? (
                              <Image
                                src={location.avatar}
                                alt={location.name}
                                width={32}
                                height={32}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                <Hammer size={16} className="text-gray-600" />
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{location.location}</p>
                          <p className="text-xs text-gray-500 truncate">{location.name}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </nav>

      {/* User Profile Section with Dropdown - At Bottom */}
      <div className="p-3 border-t border-gray-800/50 flex-shrink-0" ref={profileMenuRef}>
        {!sidebarCollapsed && (
          <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
            My Profile
          </p>
        )}
        <div className="relative">
            <button
              onClick={() => !sidebarCollapsed && setShowProfileMenu(!showProfileMenu)}
              className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center px-2' : 'justify-between px-3'} py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all group border border-white/5`}
              title={sidebarCollapsed ? currentProfile.name : undefined}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-white">
                    {currentProfile.avatar ? (
                      <Image
                        src={currentProfile.avatar}
                        alt={currentProfile.name}
                        width={32}
                        height={32}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-brand-400 to-brand-500 text-white text-sm font-semibold">
                        {currentProfile.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                </div>
                {!sidebarCollapsed && (
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-semibold text-white truncate">{currentProfile.name}</p>
                    <p className="text-xs text-gray-500 truncate">Corporate Management</p>
                  </div>
                )}
              </div>
              {!sidebarCollapsed && (
                <ChevronsUpDown size={16} className="text-gray-500 group-hover:text-gray-400 flex-shrink-0" />
              )}
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && !sidebarCollapsed && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
                <div className="p-2">
                  <Link
                    href={`/profile/corporate-management/${currentProfile.id}`}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      profileActive
                        ? 'bg-brand-400/20 text-brand-400'
                        : 'text-gray-300 hover:bg-white/5'
                    }`}
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Info size={18} />
                    <span className="text-sm">About</span>
                  </Link>
                  <Link
                    href={`/profile/corporate-management/${currentProfile.id}?tab=experience`}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Briefcase size={18} />
                    <span className="text-sm">Experience</span>
                  </Link>
                  <Link
                    href={`/profile/corporate-management/${currentProfile.id}?tab=contact`}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Mail size={18} />
                    <span className="text-sm">Contact</span>
                  </Link>
                  <Link
                    href={`/messages`}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Mail size={18} />
                    <span className="text-sm">Messages</span>
                  </Link>
                  <div className="my-1 border-t border-gray-700"></div>
                  <Link
                    href="/settings"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 transition-colors"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <Settings size={18} />
                    <span className="text-sm">Settings</span>
                  </Link>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      logout();
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut size={18} />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
        </div>
      </div>
    </aside>
  );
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
