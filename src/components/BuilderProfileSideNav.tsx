'use client';

/**
 * BUILDER PROFILE SIDEBAR NAVIGATION
 *
 * Dark sidebar for builder profiles
 * - Shows builder company info and logo
 * - Builder-specific navigation
 * - Standard platform navigation
 * - User menu at bottom
 */

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Home,
  Search,
  BarChart2,
  Mail,
  Info,
  Image as ImageIcon,
  Settings,
  LogOut,
  Building2,
  MapPin,
  Users as UsersIcon,
  FileText,
} from 'lucide-react';

export type ActivePage = 'homefeed' | 'explore' | 'activity' | 'settings';

interface BuilderProfile {
  id: string;
  companyName: string;
  displayName?: string;
  logo?: string;
  email?: string;
}

interface BuilderProfileSideNavProps {
  user: any;
  activePage?: ActivePage;
  currentBuilder: BuilderProfile;
  activeTab?: string;
  profileActive?: boolean;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export default function BuilderProfileSideNav({
  user,
  activePage,
  currentBuilder,
  activeTab,
  profileActive,
  collapsed = false,
  onToggleCollapse
}: BuilderProfileSideNavProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const sidebarCollapsed = collapsed;

  const toggleSidebar = () => {
    if (onToggleCollapse) {
      onToggleCollapse();
    }
    // Close menus when collapsing
    if (!sidebarCollapsed) {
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

        {/* Builder Profile Section */}
        <div className="mb-6 px-3">
          <div className="relative">
            <div className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center px-2' : 'gap-3 px-3'} py-2.5 rounded-lg bg-white/5 border border-white/5`}>
              {sidebarCollapsed ? (
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-white">
                    {currentBuilder.logo ? (
                      <Image
                        src={currentBuilder.logo}
                        alt={currentBuilder.companyName}
                        width={32}
                        height={32}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-brand-400 to-brand-500 text-white text-sm font-semibold">
                        {currentBuilder.companyName.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                      {currentBuilder.logo ? (
                        <Image
                          src={currentBuilder.logo}
                          alt={currentBuilder.companyName}
                          width={32}
                          height={32}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-brand-400 to-brand-500 text-white text-sm font-semibold">
                          {currentBuilder.companyName.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-semibold text-white truncate">{currentBuilder.companyName}</p>
                    <p className="text-xs text-gray-500 truncate">Builder Profile</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Builder Profile Navigation */}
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
            icon={<UsersIcon size={18} />}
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
          <NavLink
            href={`/messages`}
            icon={<Mail size={18} />}
            collapsed={sidebarCollapsed}
          >
            Messages
          </NavLink>
        </div>
      </nav>

      {/* User Menu */}
      <div className="p-3 border-t border-gray-800/50 flex-shrink-0" ref={profileMenuRef}>
        <div className="relative">
          <button
            onClick={() => !sidebarCollapsed && setShowProfileMenu(!showProfileMenu)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-all ${
              sidebarCollapsed ? 'justify-center' : ''
            }`}
            title={sidebarCollapsed ? user?.name || 'User Menu' : undefined}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden bg-white">
                {user?.avatar ? (
                  <Image
                    src={user.avatar}
                    alt={user?.name || 'User'}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-brand-400 to-brand-500 text-white text-sm font-semibold">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                )}
              </div>
            </div>
            {!sidebarCollapsed && (
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-white truncate">{user?.name || 'User'}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
            )}
          </button>

          {/* Profile Menu Dropdown */}
          {showProfileMenu && !sidebarCollapsed && (
            <div className="absolute bottom-full left-0 right-0 mb-2 bg-gray-900 border border-gray-700 rounded-lg shadow-xl overflow-hidden">
              <div className="p-2">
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
                    // Add logout logic here
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={18} />
                  <span className="text-sm">Logout</span>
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
