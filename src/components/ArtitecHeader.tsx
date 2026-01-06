'use client';

import { Bell, Settings, Search, Menu, MessageSquare, Heart, UserPlus, TrendingUp, User, Shield, LogOut, HelpCircle, Palette, Mail, MessageCircle, Sun, Moon, Monitor, Check } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ReactNode, useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';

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
  const { theme: currentTheme, toggleTheme } = useTheme();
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
    <header className="sticky top-0 z-30 h-16 px-8 flex items-center justify-between pointer-events-none bg-transparent">
      {/* Left Side - Custom Content */}
      <div className="flex items-center gap-4 flex-1 pointer-events-auto">
        {children}
      </div>

      {/* Right Side - Actions */}
      <div className="flex items-center gap-3 pointer-events-auto">
        {/* Search Bar */}
        {showSearch && (
          <div className="relative">
            <Search size={16} className="absolute left-3 top-2.5 text-zinc-400" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="bg-black/40 backdrop-blur-md border border-white/10 text-sm text-white rounded-full pl-9 pr-4 py-2 w-64 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all placeholder:text-zinc-400"
            />
          </div>
        )}

        {/* Messages */}
        {communityId && user?.role === 'community_admin' ? (
          <Link
            href={`/homefeed/profiles/community/${communityId}/messages`}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
            title="Messages"
          >
            <MessageCircle size={16} />
          </Link>
        ) : (
          <button
            className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
            title="Messages"
          >
            <MessageCircle size={16} />
          </button>
        )}

        {/* Notifications */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors relative"
            title="Notifications"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-black/40" />
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-[#0F1117] border border-gray-800 rounded-lg shadow-xl overflow-hidden z-50">
              {/* Header */}
              <div className="px-4 py-3 border-b border-gray-800/50 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="text-xs font-medium text-gray-400 bg-white/5 px-2 py-0.5 rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </div>

              {/* Notifications List */}
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`px-4 py-3 hover:bg-white/5 transition-colors cursor-pointer border-b border-gray-800/50 last:border-b-0 ${
                      notification.unread ? 'bg-brand-400/10' : ''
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
                        <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#0F1117] flex items-center justify-center shadow-sm border border-gray-800">
                          {notification.icon}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white mb-0.5">
                          {notification.title}
                        </p>
                        <p className="text-xs text-gray-400 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {notification.time}
                        </p>
                      </div>
                      {notification.unread && (
                        <div className="flex-shrink-0 w-2 h-2 bg-brand-400 rounded-full mt-1.5" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-4 py-3 border-t border-gray-800/50">
                <button
                  onClick={() => {
                    setShowNotifications(false);
                    router.push('/activity');
                  }}
                  className="w-full text-center text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors"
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
            className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
            title="Settings"
          >
            <Settings size={16} />
          </button>

          {/* Settings Dropdown Menu */}
          {showSettings && (
            <div className="absolute right-0 mt-2 w-64 bg-[#0F1117] border border-gray-800 rounded-lg shadow-xl overflow-hidden z-50">
              <div className="p-2">
                {/* Admin Dashboard Link (conditionally shown) */}
                {communityId && user?.role === 'community_admin' && (
                  <Link
                    href={`/homefeed/profiles/community/${communityId}/admin/dashboard`}
                    onClick={() => setShowSettings(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <Shield size={18} className="text-brand-400" />
                    <span>Admin Dashboard</span>
                  </Link>
                )}

                {/* Your Profile */}
                {user && (
                  <Link
                    href={`/profile/${user.id}`}
                    onClick={() => setShowSettings(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <User size={18} />
                    <span>Your Profile</span>
                  </Link>
                )}

                {/* Account Settings */}
                <Link
                  href={settingsHref}
                  onClick={() => setShowSettings(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                >
                  <Settings size={18} />
                  <span>Account Settings</span>
                </Link>

                {/* Appearance / Theme Section */}
                <div className="border-t border-gray-800/50 mt-2 pt-2">
                  <p className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Appearance
                  </p>

                  {/* Light Theme */}
                  <button
                    onClick={() => {
                      if (currentTheme === 'dark') toggleTheme();
                      setShowSettings(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
                      currentTheme === 'light'
                        ? 'bg-brand-400/20 text-brand-400'
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Sun size={18} className={currentTheme === 'light' ? 'text-brand-400' : ''} />
                    <div className="flex-1 text-left">
                      <p className="font-medium">Light</p>
                      <p className="text-xs opacity-75">Clean and bright</p>
                    </div>
                    {currentTheme === 'light' && (
                      <Check size={16} className="text-brand-400 flex-shrink-0" />
                    )}
                  </button>

                  {/* Dark Theme */}
                  <button
                    onClick={() => {
                      if (currentTheme === 'light') toggleTheme();
                      setShowSettings(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
                      currentTheme === 'dark'
                        ? 'bg-brand-400/20 text-brand-400'
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Moon size={18} className={currentTheme === 'dark' ? 'text-brand-400' : ''} />
                    <div className="flex-1 text-left">
                      <p className="font-medium">Dark</p>
                      <p className="text-xs opacity-75">Easy on the eyes</p>
                    </div>
                    {currentTheme === 'dark' && (
                      <Check size={16} className="text-brand-400 flex-shrink-0" />
                    )}
                  </button>
                </div>

                {/* Help & Support */}
                <div className="border-t border-gray-800/50 mt-2 pt-2">
                  <Link
                    href="/help"
                    onClick={() => setShowSettings(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <HelpCircle size={18} />
                    <span>Help & Support</span>
                  </Link>
                </div>
              </div>

              <div className="border-t border-gray-800/50 p-2">
                {/* Logout */}
                <button
                  onClick={() => {
                    setShowSettings(false);
                    router.push('/login');
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
