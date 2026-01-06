'use client';

/**
 * COMMUNITY ADMIN LAYOUT
 *
 * Shared layout for all community admin pages with:
 * - Collapsible sidebar navigation
 * - Top header with breadcrumbs and search
 * - Responsive mobile design
 */

import { useState, useEffect } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import Image from 'next/image';
import { LayoutGrid, Palette } from 'lucide-react';
import { CommunityDataProvider } from './context/CommunityDataContext';
import ThemeDropdown from '@/components/ThemeDropdown';

interface NavItem {
  label: string;
  icon: string;
  href: string;
  badge?: number;
}

export default function CommunityAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const { user, adminMode } = useAuth();
  const communityId = params.id as string;

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [communityName, setCommunityName] = useState('The Highlands');

  // Check if user has access to community admin
  // Auto-enable admin mode if user is a community_admin
  useEffect(() => {
    if (!user || user.role !== 'community_admin') {
      // Not a community admin, redirect to community page
      router.push(`/homefeed/profiles/community/${communityId}`);
    }
    // Admin mode will be automatically enabled when accessing admin pages
  }, [user, communityId, router]);

  const navigationItems: NavItem[] = [
    { label: 'Dashboard', icon: 'layout-grid', href: `/homefeed/profiles/community/${communityId}/admin/dashboard` },
    { label: 'Threads', icon: 'messages-square', href: `/homefeed/profiles/community/${communityId}/admin/threads`, badge: 3 },
    { label: 'Events', icon: 'calendar', href: `/homefeed/profiles/community/${communityId}/admin/events` },
    { label: 'Phase', icon: 'map', href: `/homefeed/profiles/community/${communityId}/admin/phase` },
    { label: 'Reported', icon: 'alert-triangle', href: `/homefeed/profiles/community/${communityId}/admin/reported-comments`, badge: 1 },
    { label: 'Messages', icon: 'send', href: `/homefeed/profiles/community/${communityId}/admin/messages` },
    { label: 'Members', icon: 'users', href: `/homefeed/profiles/community/${communityId}/admin/members`, badge: 5 },
  ];

  const managementItems: NavItem[] = [
    { label: 'Finances', icon: 'credit-card', href: `/homefeed/profiles/community/${communityId}/admin/finances` },
    { label: 'Admin Team', icon: 'shield-check', href: `/homefeed/profiles/community/${communityId}/admin/team` },
    { label: 'Activity Log', icon: 'activity', href: `/homefeed/profiles/community/${communityId}/admin/activity` },
    { label: 'Settings', icon: 'settings', href: `/homefeed/profiles/community/${communityId}/admin/settings` },
  ];

  const isActive = (href: string) => pathname === href;

  const getPageTitle = () => {
    const path = pathname.split('/').pop();
    if (!path) return 'Dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  if (!user || user.role !== 'community_admin') {
    return null; // Will redirect in useEffect
  }

  return (
    <CommunityDataProvider communityId={communityId}>
      <div className="flex h-screen overflow-hidden bg-gray-50 antialiased">

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          group/sidebar relative flex-shrink-0 bg-[#0F1117] text-gray-400 border-r border-gray-800 flex flex-col h-full z-50 transition-all duration-300
          ${sidebarCollapsed ? 'w-[70px]' : 'w-64'}
          md:relative fixed
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >

        {/* Sidebar Header */}
        <div className="h-16 flex items-center border-b border-gray-800/50 flex-shrink-0">
          <Link href="/homefeed" className={`flex items-center text-white overflow-hidden w-full ${sidebarCollapsed ? 'justify-center px-2' : 'gap-3 px-5'}`}>
            <div className={`flex-shrink-0 relative ${sidebarCollapsed ? 'w-10 h-10' : 'w-8 h-8'}`}>
              <Image
                src="/artitec_logo.png"
                alt="Artitec Logo"
                width={sidebarCollapsed ? 40 : 32}
                height={sidebarCollapsed ? 40 : 32}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            {!sidebarCollapsed && (
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-tight">Artitec</span>
                <span className="text-[10px] text-gray-500 font-medium">Admin Dashboard</span>
              </div>
            )}
          </Link>
        </div>

        {/* Collapse Button - Positioned at edge */}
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

        {/* Sidebar Content */}
        <div className="flex flex-col h-full overflow-y-auto overflow-x-hidden px-3 py-4">

          {/* Mobile Close Button */}
          <div className="md:hidden flex justify-end mb-4">
            <button onClick={toggleMobileMenu} className="text-gray-400 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Main Navigation */}
          <nav className="space-y-0.5 flex-1">
            <div className="mb-3">
              {!sidebarCollapsed && (
                <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
                  Admin Tools
                </p>
              )}
            </div>
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-all group/nav
                  ${sidebarCollapsed ? 'justify-center' : ''}
                  ${isActive(item.href)
                    ? 'text-white bg-white/10 shadow-sm border border-white/5'
                    : 'hover:text-white hover:bg-white/5'
                  }
                `}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <svg
                  className={`w-[18px] h-[18px] flex-shrink-0 transition-colors ${
                    isActive(item.href) ? 'text-amber-500' : 'group-hover/nav:text-white'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  {item.icon === 'layout-grid' && <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h7v11H3V10zm11 0h7v11h-7V10zM3 3h7v5H3V3zm11 0h7v5h-7V3z" />}
                  {item.icon === 'messages-square' && <path strokeLinecap="round" strokeLinejoin="round" d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />}
                  {item.icon === 'calendar' && <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />}
                  {item.icon === 'map' && <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />}
                  {item.icon === 'alert-triangle' && <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />}
                  {item.icon === 'send' && <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />}
                  {item.icon === 'users' && <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />}
                </svg>
                {!sidebarCollapsed && (
                  <>
                    <span className="flex-1">{item.label}</span>
                    {item.badge && item.badge > 0 && (
                      <span className={`ml-auto py-0.5 px-1.5 rounded text-[10px] font-semibold ${
                        item.label === 'Threads' ? 'bg-amber-500/10 text-amber-500' :
                        item.label === 'Reported' ? 'bg-red-500/10 text-red-400' :
                        'bg-white/10 text-gray-400'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            ))}

            {/* Management Section */}
            <div className="mt-6 mb-2">
              {!sidebarCollapsed && (
                <p className="px-3 text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
                  Management
                </p>
              )}
              <div className="space-y-0.5">
                {managementItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                      flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-all group/nav
                      ${sidebarCollapsed ? 'justify-center' : ''}
                      ${isActive(item.href)
                        ? 'text-white bg-white/10 shadow-sm border border-white/5'
                        : 'hover:text-white hover:bg-white/5'
                      }
                    `}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    <svg
                      className={`w-[18px] h-[18px] flex-shrink-0 transition-colors ${
                        isActive(item.href) ? 'text-amber-500' : 'group-hover/nav:text-white'
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                    >
                      {item.icon === 'credit-card' && <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />}
                      {item.icon === 'shield-check' && <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />}
                      {item.icon === 'activity' && <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />}
                      {item.icon === 'settings' && <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />}
                    </svg>
                    {!sidebarCollapsed && <span className="flex-1">{item.label}</span>}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* User Profile at Bottom */}
          <div className="p-4 border-t border-gray-800/50 mt-auto flex-shrink-0">
            <Link
              href={`/profile/${user.id}`}
              className={`flex items-center gap-3 w-full p-2 rounded-md hover:bg-white/5 transition-colors text-left group ${
                sidebarCollapsed ? 'justify-center' : ''
              }`}
              title={sidebarCollapsed ? user.email : undefined}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] shadow-lg flex-shrink-0">
                <div className="w-full h-full rounded-full overflow-hidden bg-white">
                  {user.avatar ? (
                    <Image
                      src={user.avatar}
                      alt={user.first_name || user.email || 'User'}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-brand-400 to-brand-500 text-black font-semibold text-sm">
                      {user.first_name?.charAt(0)?.toUpperCase() || user.email?.charAt(0).toUpperCase()}
                      {user.last_name?.charAt(0)?.toUpperCase() || ''}
                    </div>
                  )}
                </div>
              </div>
              {!sidebarCollapsed && (
                <div className="flex flex-col overflow-hidden flex-1 min-w-0">
                  <span className="text-sm font-semibold text-white truncate">
                    {user.first_name && user.last_name ? `${user.first_name} ${user.last_name}` : user.email}
                  </span>
                  <span className="text-xs text-gray-500 truncate">Community Admin</span>
                </div>
              )}
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full bg-white md:bg-gray-50 relative overflow-hidden">

        {/* Mobile Header */}
        <header className="md:hidden h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 z-30 flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 flex-shrink-0 relative">
              <Image
                src="/artitec_logo.png"
                alt="Artitec Logo"
                width={24}
                height={24}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-serif font-semibold text-sm text-slate-900">Artitec</span>
          </div>
          <button className="text-gray-500 hover:text-gray-900 transition-colors" onClick={toggleMobileMenu}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </header>

        {/* Desktop Top Bar */}
        <header className="hidden md:flex h-14 bg-white border-b border-gray-200 sticky top-0 z-30 px-6 items-center justify-between flex-shrink-0">

          <div className="flex items-center gap-4">
            {/* Text Only - Only visible when sidebar is collapsed */}
            {sidebarCollapsed && (
              <>
                <span className="font-serif font-semibold text-sm tracking-tight text-slate-900">Artitec</span>
                {/* Divider */}
                <div className="h-5 w-[1px] bg-gray-200"></div>
              </>
            )}

            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="hover:text-slate-900 cursor-pointer transition-colors">Admin</span>
              <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="font-medium text-slate-900">{getPageTitle()}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative group">
              <div className="absolute left-2.5 top-2 text-gray-400 group-focus-within:text-amber-500 transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="h-8 pl-8 pr-3 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 transition-all w-48 placeholder:text-gray-400"
              />
            </div>

            {/* Notifications */}
            <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-50 hover:text-slate-900 transition-colors relative">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full border border-white"></span>
            </button>

            {/* Theme Dropdown - styled for light background */}
            <div className="[&_button]:bg-gray-50 [&_button]:hover:bg-gray-100 [&_button]:border-gray-200 [&_button]:text-gray-600 [&_button]:hover:text-slate-900">
              <ThemeDropdown />
            </div>

            {/* Exit Admin Mode */}
            <Link
              href={`/homefeed/profiles/community/${communityId}`}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 hover:text-slate-900 bg-gray-50 hover:bg-gray-100 rounded-lg transition-all"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Exit Admin
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          {children}
        </div>
      </main>
    </div>
    </CommunityDataProvider>
  );
}
