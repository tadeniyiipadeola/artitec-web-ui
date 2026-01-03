'use client';

import { Bell, Settings, Search, Menu, MessageSquare, Heart, UserPlus, TrendingUp, User, Shield, LogOut, HelpCircle, Palette } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ReactNode, useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface ArtitecHeaderProps {
  children?: ReactNode;
  showSearch?: boolean;
  searchPlaceholder?: string;
  settingsHref?: string;
  largeSearch?: boolean;
  communityId?: string;
}

export default function ArtitecHeader({
  children,
  showSearch = true,
  searchPlaceholder = "Search...",
  settingsHref = "/settings/account",
  largeSearch = false,
  communityId
}: ArtitecHeaderProps) {
  const router = useRouter();
  const { user } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);

  // Sample notifications
  const notifications = [
    {
      id: '1',
      type: 'comment',
      icon: <MessageSquare size={16} className="text-blue-600" />,
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      },
      title: 'New comment on Phase 2',
      message: 'Sarah Johnson commented on "Phase 2 - Riverbend"',
      time: '5m ago',
      unread: true,
    },
    {
      id: '2',
      type: 'like',
      icon: <Heart size={16} className="text-red-500" />,
      user: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      },
      title: 'Someone liked your post',
      message: 'Michael Chen and 12 others liked your update',
      time: '1h ago',
      unread: true,
    },
    {
      id: '3',
      type: 'follow',
      icon: <UserPlus size={16} className="text-green-600" />,
      user: {
        name: 'Emma Wilson',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      },
      title: 'New follower',
      message: 'Emma Wilson started following you',
      time: '2h ago',
      unread: false,
    },
    {
      id: '4',
      type: 'trending',
      icon: <TrendingUp size={16} className="text-amber-600" />,
      user: {
        name: 'System',
        avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
      },
      title: 'Phase update',
      message: 'Phase 3 is now 75% sold out',
      time: '3h ago',
      unread: false,
    },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setShowSettings(false);
      }
    }

    if (showNotifications || showSettings) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications, showSettings]);

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
      {/* Left Side - Custom Content or Large Search */}
      <div className={`flex items-center gap-4 ${largeSearch ? 'flex-1 max-w-xl' : 'flex-1'}`}>
        {largeSearch && showSearch ? (
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm text-gray-900 placeholder:text-gray-400"
            />
          </div>
        ) : (
          <>
            {children}

            {/* Mobile Menu Button */}
            <button className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-md ml-auto sm:ml-0">
              <Menu size={20} />
            </button>
          </>
        )}
      </div>

      {/* Right Side - Consistent Actions */}
      <div className="flex items-center gap-3">
        {/* Small Search Bar (non-explore pages) */}
        {showSearch && !largeSearch && (
          <>
            <div className="hidden sm:flex relative group">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                className="pl-9 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-300 w-48 transition-all focus:w-64 placeholder:text-gray-400 text-slate-700"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <span className="text-[10px] text-gray-400 border border-gray-200 rounded px-1.5 py-0.5">
                  ⌘K
                </span>
              </div>
            </div>

            <div className="h-5 w-px bg-gray-200 mx-1 hidden sm:block" />
          </>
        )}

        {/* Notifications */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="text-gray-400 hover:text-slate-900 transition-colors relative p-1.5 hover:bg-gray-100 rounded-md"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
              {/* Header */}
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </div>

              {/* Notifications List */}
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100 last:border-b-0 ${
                      notification.unread ? 'bg-blue-50/30' : ''
                    }`}
                  >
                    <div className="flex gap-3">
                      {/* User Avatar with Notification Icon Badge */}
                      <div className="flex-shrink-0 relative">
                        <Image
                          src={notification.user.avatar}
                          alt={notification.user.name}
                          width={40}
                          height={40}
                          className="rounded-full object-cover"
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100">
                          {notification.icon}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900 mb-0.5">
                          {notification.title}
                        </p>
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {notification.time}
                        </p>
                      </div>
                      {notification.unread && (
                        <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-1.5" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-4 py-3 bg-gray-50/50 border-t border-gray-100">
                <button
                  onClick={() => {
                    setShowNotifications(false);
                    router.push('/activity');
                  }}
                  className="w-full text-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                >
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Settings Dropdown */}
        <div className="relative" ref={settingsRef}>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="text-gray-400 hover:text-slate-900 transition-colors p-1.5 hover:bg-gray-100 rounded-md"
          >
            <Settings size={18} />
          </button>

          {/* Settings Dropdown Menu */}
          {showSettings && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
              <div className="py-2">
                {/* Admin Dashboard Link (conditionally shown) */}
                {communityId && (
                  <>
                    <Link
                      href={`/homefeed/profiles/community/${communityId}/admin/dashboard`}
                      onClick={() => setShowSettings(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-gray-50 transition-colors"
                    >
                      <Shield size={18} className="text-amber-500" />
                      <div>
                        <p className="font-medium">Admin Dashboard</p>
                        <p className="text-xs text-gray-500">Manage community</p>
                      </div>
                    </Link>
                    <div className="border-t border-gray-100 my-1" />
                  </>
                )}

                {/* Your Profile */}
                {user && (
                  <Link
                    href={`/profile/${user.id}`}
                    onClick={() => setShowSettings(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-gray-50 transition-colors"
                  >
                    <User size={18} className="text-gray-500" />
                    <span className="font-medium">Your Profile</span>
                  </Link>
                )}

                {/* Account Settings */}
                <Link
                  href={settingsHref}
                  onClick={() => setShowSettings(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-gray-50 transition-colors"
                >
                  <Settings size={18} className="text-gray-500" />
                  <span className="font-medium">Account Settings</span>
                </Link>

                {/* Appearance */}
                <Link
                  href="/settings/appearance"
                  onClick={() => setShowSettings(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-gray-50 transition-colors"
                >
                  <Palette size={18} className="text-gray-500" />
                  <span className="font-medium">Appearance</span>
                </Link>

                {/* Help & Support */}
                <Link
                  href="/help"
                  onClick={() => setShowSettings(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-gray-50 transition-colors"
                >
                  <HelpCircle size={18} className="text-gray-500" />
                  <span className="font-medium">Help & Support</span>
                </Link>

                <div className="border-t border-gray-100 my-1" />

                {/* Logout */}
                <button
                  onClick={() => {
                    setShowSettings(false);
                    router.push('/login');
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={18} />
                  <span className="font-medium">Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
