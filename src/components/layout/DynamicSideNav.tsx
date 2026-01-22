'use client';

/**
 * DYNAMIC SIDEBAR NAVIGATION - Component Composition
 *
 * Exactly matches ArtitecSideNav design with dynamic role-based switching:
 * - Community Switcher for community_admin/admin
 * - Builder Switcher for sales_rep/corporate_management
 * - Communities List for buyers and general users
 */

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { NavigationContext, ProfileData } from '@/types/navigation';
import { getNavigationSections } from '@/config/navigationConfig';
import { getAllCommunities } from '@/data/communities';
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
  Building2,
  Hammer,
  MapPin,
  FileText,
  Briefcase,
  Settings,
  LogOut,
} from 'lucide-react';

interface Community {
  id: string;
  name: string;
  avatar?: string;
}

interface Builder {
  id: string;
  name: string;
  logo?: string;
  company_name?: string;
}

interface BuilderLocation {
  id: string;
  name: string;
  location: string;
  avatar?: string;
}

interface DynamicSideNavProps {
  user: any;
  activePage?: string;
  context: NavigationContext;

  // Community-related
  communities?: Community[];
  currentCommunity?: Community;
  onCommunityChange?: (community: Community) => void;

  // Builder-related (for sales_rep and corporate_management)
  builders?: Builder[];
  currentBuilder?: Builder;
  onBuilderChange?: (builder: Builder) => void;
  builderLocations?: BuilderLocation[];
  currentBuilderLocation?: string; // Current location for the builder (e.g., "Greater Houston Area")
  activeTab?: string; // Active tab for builder profile pages

  // Profile-related
  profileData?: ProfileData;
  profileActive?: boolean;

  // Callbacks
  onLogout?: () => void;

  // UI State
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  initialCollapsed?: boolean;
}

export function DynamicSideNav({
  user,
  activePage,
  context,
  communities = [],
  currentCommunity,
  onCommunityChange,
  builders = [],
  currentBuilder,
  onBuilderChange,
  builderLocations = [],
  currentBuilderLocation,
  activeTab,
  profileData,
  profileActive,
  onLogout,
  collapsed: controlledCollapsed,
  onToggleCollapse,
  initialCollapsed = false,
}: DynamicSideNavProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(initialCollapsed);
  const [showSwitcher, setShowSwitcher] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const sidebarCollapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;

  const toggleSidebar = () => {
    if (onToggleCollapse) {
      onToggleCollapse();
    } else {
      setInternalCollapsed(!internalCollapsed);
    }
    // Close menus when collapsing
    if (!sidebarCollapsed) {
      setShowSwitcher(false);
      setShowProfileMenu(false);
    }
  };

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

  // Determine if user is builder-related (sales_rep or corporate_management)
  const isBuilderRole = user?.role === 'sales_rep' || user?.role === 'corporate_management';

  // Determine if user can see admin section
  const isAdmin = user?.role === 'community_admin' || user?.role === 'admin';

  // Get navigation sections
  const sections = getNavigationSections(context, user?.role);

  // Fetch all communities if not provided (exactly like ArtitecSideNav)
  const allCommunities = communities.length > 0 ? communities : getAllCommunities();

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
      <nav className="flex-1 px-3 py-6 space-y-0.5 overflow-y-auto custom-scrollbar">
        {/* Platform Navigation */}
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

        {/* Community Switcher (for community_admin) */}
        {(currentCommunity || (isAdmin && communities.length > 0)) ? (
          <div className="mb-6 px-3">
            <div className="relative">
              <button
                onClick={() => !sidebarCollapsed && setShowSwitcher(!showSwitcher)}
                className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center px-2' : 'justify-between px-3'} py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all group border border-white/5`}
                title={sidebarCollapsed ? (currentCommunity?.name || communities[0]?.name) : undefined}
              >
                {sidebarCollapsed ? (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                      {(currentCommunity?.avatar || communities[0]?.avatar) ? (
                        <Image
                          src={currentCommunity?.avatar || communities[0]?.avatar || ''}
                          alt={currentCommunity?.name || communities[0]?.name || 'Community'}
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
                          {(currentCommunity?.avatar || communities[0]?.avatar) ? (
                            <Image
                              src={currentCommunity?.avatar || communities[0]?.avatar || ''}
                              alt={currentCommunity?.name || communities[0]?.name || 'Community'}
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
                        <p className="text-sm font-semibold text-white truncate">{currentCommunity?.name || communities[0]?.name}</p>
                      </div>
                    </div>
                    <ChevronsUpDown size={16} className="text-gray-500 flex-shrink-0" />
                  </>
                )}
              </button>

              {/* Community Switcher Dropdown */}
              {showSwitcher && !sidebarCollapsed && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1f2e] border border-gray-700 rounded-lg shadow-xl z-30 overflow-hidden">
                  <div className="p-2">
                    <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest px-3 py-2">
                      Switch Community
                    </p>
                    {(currentCommunity ? allCommunities : communities).map((community) => (
                      currentCommunity ? (
                        <button
                          key={community.id}
                          onClick={() => {
                            onCommunityChange?.(community);
                            setShowSwitcher(false);
                          }}
                          className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm transition-colors ${
                            currentCommunity?.id === community.id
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
                        </button>
                      ) : (
                        <Link
                          key={community.id}
                          href={`/profile/community/${community.id}`}
                          onClick={() => setShowSwitcher(false)}
                          className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm transition-colors ${
                            community.id === communities[0]?.id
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
                      )
                    ))}
                  </div>
                  <div className="border-t border-gray-700 p-2">
                    <Link
                      href="/feed"
                      onClick={() => setShowSwitcher(false)}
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
        ) : isBuilderRole && builderLocations.length > 0 ? (
          /* Builder Section (for sales_rep and corporate_management) */
          <>
            {/* Builder Location Switcher */}
            {(
              <div className="mb-6 px-3">
                {!sidebarCollapsed && (
                  <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
                    {builderLocations.length === 1 ? 'Builder Profile' : 'Builders Profile'}
                  </p>
                )}
                <div className="relative">
                  <button
                    onClick={() => !sidebarCollapsed && setShowSwitcher(!showSwitcher)}
                    className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all group border border-white/5`}
                    title={sidebarCollapsed ? (currentBuilder?.company_name || currentBuilder?.name || builderLocations[0]?.name) : undefined}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                        <div className="w-full h-full rounded-full overflow-hidden bg-white">
                          {(currentBuilder?.logo || builderLocations[0]?.avatar) ? (
                            <Image
                              src={currentBuilder?.logo || builderLocations[0]?.avatar || ''}
                              alt={currentBuilder?.company_name || currentBuilder?.name || builderLocations[0]?.name || 'Builder'}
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
                          <p className="text-sm font-semibold text-white truncate">{currentBuilder?.company_name || currentBuilder?.name || builderLocations[0]?.name}</p>
                          <p className="text-xs text-gray-500 truncate">{currentBuilderLocation || builderLocations[0]?.location || 'Location'}</p>
                        </div>
                      )}
                    </div>
                    {!sidebarCollapsed && (
                      <ChevronsUpDown size={16} className="text-gray-500 group-hover:text-gray-400 flex-shrink-0" />
                    )}
                  </button>

                  {/* Location Switcher Dropdown */}
                  {showSwitcher && !sidebarCollapsed && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
                      <div className="p-2 border-b border-gray-700">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-2 py-1">
                          Switch Location
                        </p>
                      </div>
                      <div className="p-2 max-h-64 overflow-y-auto">
                        {builderLocations.map((location, index) => (
                          <Link
                            key={location.id}
                            href={`/profile/builder/${location.id}`}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                              location.id === (currentBuilder?.id || builderLocations[0]?.id)
                                ? 'bg-brand-400/20 text-brand-400'
                                : 'text-gray-300 hover:bg-white/5'
                            }`}
                            onClick={() => setShowSwitcher(false)}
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

            {/* Builder Profile Navigation (when currentBuilder is set) */}
            {currentBuilder && (
              <div className="px-3">
                {!sidebarCollapsed && (
                  <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
                    Builder Profile
                  </p>
                )}
                <NavLink
                  href={`/profile/builder/${currentBuilder.id}`}
                  icon={<Home size={18} />}
                  collapsed={sidebarCollapsed}
                  active={activeTab === 'feed'}
                >
                  Feed
                </NavLink>
                <NavLink
                  href={`/profile/builder/${currentBuilder.id}?tab=home-plans`}
                  icon={<Building2 size={18} />}
                  collapsed={sidebarCollapsed}
                  active={activeTab === 'home-plans'}
                >
                  Home Plans
                </NavLink>
                <NavLink
                  href={`/profile/builder/${currentBuilder.id}?tab=available-homes`}
                  icon={<MapPin size={18} />}
                  collapsed={sidebarCollapsed}
                  active={activeTab === 'available-homes'}
                >
                  Available Homes
                </NavLink>
                <NavLink
                  href={`/profile/builder/${currentBuilder.id}?tab=communities`}
                  icon={<Users size={18} />}
                  collapsed={sidebarCollapsed}
                  active={activeTab === 'communities'}
                >
                  Communities
                </NavLink>
                <NavLink
                  href={`/profile/builder/${currentBuilder.id}?tab=about`}
                  icon={<Info size={18} />}
                  collapsed={sidebarCollapsed}
                  active={activeTab === 'about'}
                >
                  About
                </NavLink>
              </div>
            )}
          </>
        ) : (
          /* Communities List (for buyers and general platform pages) */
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
                href={`/profile/community/${community.id}`}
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
        {isAdmin && (
          <div className="px-3">
            {!sidebarCollapsed && (
              <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
                Administrator Profile
              </p>
            )}
            {currentCommunity && (
              <NavLink
                href={`/profile/community/${currentCommunity.id}/messages`}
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
        {showProfileMenu && !sidebarCollapsed && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-[#1a1f2e] border border-gray-700 rounded-lg shadow-xl overflow-hidden">
            <div className="p-2">
              {/* Profile Section Label */}
              <div className="px-3 pt-1 pb-2">
                <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">
                  My Profile
                </p>
              </div>

              {/* About */}
              {user?.id && (
                <Link
                  href={
                    user.role === 'corporate_management'
                      ? `/profile/corporate-management/${user.id}`
                      : user.role === 'sales_rep'
                      ? `/profile/builder/sales-rep/${user.id}`
                      : `/profile/${user.id}`
                  }
                  onClick={() => setShowProfileMenu(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    profileActive
                      ? 'bg-brand-400/20 text-brand-400'
                      : 'text-gray-300 hover:bg-white/5'
                  }`}
                >
                  <Info size={18} />
                  <span className="text-sm">About</span>
                </Link>
              )}

              {/* Experience */}
              {user?.id && (
                <Link
                  href={
                    user.role === 'corporate_management'
                      ? `/profile/corporate-management/${user.id}?tab=experience`
                      : user.role === 'sales_rep'
                      ? `/profile/builder/sales-rep/${user.id}?tab=experience`
                      : `/profile/${user.id}?tab=experience`
                  }
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 transition-colors"
                >
                  <Briefcase size={18} />
                  <span className="text-sm">Experience</span>
                </Link>
              )}

              {/* Contact */}
              {user?.id && (
                <Link
                  href={
                    user.role === 'corporate_management'
                      ? `/profile/corporate-management/${user.id}?tab=contact`
                      : user.role === 'sales_rep'
                      ? `/profile/builder/sales-rep/${user.id}?tab=contact`
                      : `/profile/${user.id}?tab=contact`
                  }
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 transition-colors"
                >
                  <Mail size={18} />
                  <span className="text-sm">Contact</span>
                </Link>
              )}

              {/* Messages */}
              <Link
                href="/messages"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 transition-colors"
              >
                <Mail size={18} />
                <span className="text-sm">Messages</span>
              </Link>

              {/* Divider */}
              <div className="my-1 border-t border-gray-700"></div>

              {/* Admin Dashboard - only for community_admin */}
              {isAdmin && currentCommunity?.id && (
                <Link
                  href={`/profile/community/${currentCommunity.id}/admin/dashboard`}
                  onClick={() => setShowProfileMenu(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 transition-colors"
                >
                  <Shield size={18} className="text-brand-400" />
                  <span className="text-sm">Admin Dashboard</span>
                </Link>
              )}

              {/* Settings */}
              <Link
                href="/settings"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-white/5 transition-colors"
              >
                <Settings size={18} />
                <span className="text-sm">Settings</span>
              </Link>

              {/* Sign Out */}
              {onLogout && (
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={18} />
                  <span className="text-sm">Sign Out</span>
                </button>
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
    'corporate_management': 'Corporate Management',
  };
  return roleMap[role] || role.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// NavLink Component - Exactly matches ArtitecSideNav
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
