'use client';

/**
 * BUYER SIDEBAR NAVIGATION
 *
 * Dark sidebar for buyer profiles with personalized navigation
 * - Shows buyer name and profile
 * - Standard platform navigation
 * - Buyer-specific tools (Saved Homes, Tours, Messages)
 * - User profile section at bottom
 */

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Home,
  Search,
  BarChart2,
  Heart,
  Calendar,
  MessageSquare,
  Settings,
  LogOut,
  User,
  FileText,
  Bookmark,
} from 'lucide-react';

export type ActivePage = 'posts' | 'boards' | 'my-properties' | 'tours' | 'messages' | 'settings';

interface Buyer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar?: string;
  profileImage?: string;
}

interface BuyerSideNavProps {
  user: any;
  activePage?: ActivePage;
  currentBuyer: Buyer;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

interface NavLinkProps {
  href: string;
  icon: React.ReactNode;
  active?: boolean;
  collapsed?: boolean;
  children: React.ReactNode;
}

function NavLink({ href, icon, active = false, collapsed = false, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'} px-3 py-2 text-sm font-medium rounded-md transition-all group ${
        active
          ? 'text-white bg-white/10 shadow-sm border border-white/5'
          : 'hover:text-white hover:bg-white/5'
      }`}
      title={collapsed ? children as string : undefined}
    >
      <span className={active ? 'text-brand-400' : 'group-hover:text-white transition-colors'}>
        {icon}
      </span>
      {!collapsed && children}
    </Link>
  );
}

export default function BuyerSideNav({
  user,
  activePage,
  currentBuyer,
  collapsed = false,
  onToggleCollapse
}: BuyerSideNavProps) {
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
          <NavLink href="/homefeed" icon={<Home size={18} />} collapsed={sidebarCollapsed}>
            Home Feed
          </NavLink>
          <NavLink href="/explore" icon={<Search size={18} />} collapsed={sidebarCollapsed}>
            Explore
          </NavLink>
          <NavLink href="/activity" icon={<BarChart2 size={18} />} collapsed={sidebarCollapsed}>
            Activity
          </NavLink>
        </div>

        {/* Buyer Profile Section */}
        <div className="mb-6 px-3">
          {!sidebarCollapsed && (
            <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
              My Profile
            </p>
          )}
          <NavLink
            href={`/homefeed/profiles/buyer/${currentBuyer.id}`}
            icon={<FileText size={18} />}
            active={activePage === 'posts'}
            collapsed={sidebarCollapsed}
          >
            Posts
          </NavLink>
          <NavLink
            href={`/homefeed/profiles/buyer/${currentBuyer.id}#boards`}
            icon={<Bookmark size={18} />}
            active={activePage === 'boards'}
            collapsed={sidebarCollapsed}
          >
            Boards
          </NavLink>
          <NavLink
            href={`/homefeed/profiles/buyer/${currentBuyer.id}#my-properties`}
            icon={<Home size={18} />}
            active={activePage === 'my-properties'}
            collapsed={sidebarCollapsed}
          >
            My Properties
          </NavLink>
          <NavLink
            href={`/homefeed/profiles/buyer/${currentBuyer.id}#tours`}
            icon={<Calendar size={18} />}
            active={activePage === 'tours'}
            collapsed={sidebarCollapsed}
          >
            Tours
          </NavLink>
          <NavLink
            href={`/homefeed/profiles/buyer/${currentBuyer.id}#messages`}
            icon={<MessageSquare size={18} />}
            active={activePage === 'messages'}
            collapsed={sidebarCollapsed}
          >
            Messages
          </NavLink>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-3 border-t border-gray-800/50 flex-shrink-0" ref={profileMenuRef}>
        <div className="relative">
          <button
            onClick={() => !sidebarCollapsed && setShowProfileMenu(!showProfileMenu)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-all ${
              sidebarCollapsed ? 'justify-center' : ''
            }`}
            title={sidebarCollapsed ? `${currentBuyer.firstName} ${currentBuyer.lastName}` : undefined}
          >
            {currentBuyer.profileImage || currentBuyer.avatar ? (
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <Image
                    src={currentBuyer.profileImage || currentBuyer.avatar || ''}
                    alt={`${currentBuyer.firstName} ${currentBuyer.lastName}`}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 flex-shrink-0 flex items-center justify-center text-white text-sm font-semibold">
                {currentBuyer.firstName?.charAt(0)}{currentBuyer.lastName?.charAt(0)}
              </div>
            )}
            {!sidebarCollapsed && (
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-white truncate">
                  {currentBuyer.firstName} {currentBuyer.lastName}
                </p>
                <p className="text-xs text-gray-500 truncate">{currentBuyer.email}</p>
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
