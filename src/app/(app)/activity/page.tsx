'use client';

/**
 * ACTIVITY PAGE - NOTIFICATIONS & ACTIVITY FEED
 *
 * Instagram-style activity feed showing:
 * - Likes on your posts
 * - Comments on your posts
 * - New followers
 * - Property updates (saved properties, price changes)
 * - Builder/Community updates
 * - Mentions and system notifications
 */

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/customer/AuthContext';
import { DynamicSideNav } from '@/components/DynamicSideNav';
import ArtitecHeader from '@/components/ArtitecHeader';
import MobileBottomNav from '@/components/MobileBottomNav';
import { getCommunityById } from '@/data/communities';
import { useQuery } from '@tanstack/react-query';
import { buildersService } from '@/services/api/builders.service';

type ActivityType = 'like' | 'comment' | 'follow' | 'property_update' | 'mention' | 'trending' | 'invite';
type FilterType = 'all' | 'mentions' | 'likes' | 'system';

interface Activity {
  id: string;
  type: ActivityType;
  user: {
    name: string;
    avatar: string;
    role: string;
  };
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  section: 'new' | 'today' | 'week';
  thumbnail?: string;
  badge?: {
    type: 'like' | 'comment' | 'follow' | 'mention' | 'trending' | 'system';
    color: string;
  };
  actions?: Array<{
    label: string;
    variant: 'primary' | 'secondary';
    onClick: () => void;
  }>;
  additionalInfo?: string;
}

interface BuilderLocation {
  id: string;
  name: string;
  location: string;
  avatar?: string;
}

export default function ActivityPage() {
  const router = useRouter();
  const { user, logout } = useAuth();

  // Fetch all builder profiles for the current user
  const { data: myProfiles = [] } = useQuery({
    queryKey: ['my-builder-profiles'],
    queryFn: async () => {
      try {
        return await buildersService.getMyBuilderProfiles();
      } catch (err: any) {
        console.error('Failed to fetch my builder profiles:', err);
        return [];
      }
    },
    enabled: !!user && (user?.role === 'sales_rep' || user?.role === 'corporate_management' || user?.role === 'builder'),
  });

  // Transform profiles for sidebar locations dropdown
  const builderLocations = useMemo(() => {
    // Group profiles by company name to ensure consistent logo usage
    const companyLogos: Record<string, string> = {};

    // First pass: collect company logos (prefer company_logo, fallback to avatar)
    myProfiles.forEach((profile: any) => {
      const companyName = profile.name || 'Builder';
      if (!companyLogos[companyName] && (profile.company_logo || profile.avatar)) {
        companyLogos[companyName] = profile.company_logo || profile.avatar;
      }
    });

    // Second pass: map profiles with consistent company logos
    return myProfiles.map((profile: any) => {
      const companyName = profile.name || 'Builder';
      return {
        id: profile.builder_id || profile.user_id,
        name: companyName,
        location: profile.city && profile.state ? `${profile.city}, ${profile.state}` : profile.city || 'Location',
        avatar: companyLogos[companyName] || profile.avatar || '/artitec-logo.png',
      };
    });
  }, [myProfiles]);

  // Get managed communities for community admins
  const managedCommunities = useMemo(() => {
    if (user?.role === 'community_admin') {
      const highlands = getCommunityById('CMY-1');
      return highlands ? [{ id: highlands.id, name: highlands.name, avatar: highlands.avatar }] : [];
    }
    return [];
  }, [user?.role]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock activity data - replace with API call
  const mockActivities: Activity[] = [
    {
      id: '1',
      type: 'like',
      user: {
        name: 'amy_design',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100',
        role: 'buyer',
      },
      message: 'and 3 others liked your project Arbor Phase 1',
      timestamp: '2m',
      read: false,
      section: 'new',
      thumbnail: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=200&auto=format&fit=crop',
      badge: {
        type: 'like',
        color: 'rose',
      },
    },
    {
      id: '2',
      type: 'follow',
      user: {
        name: 'Summit Homes',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        role: 'builder',
      },
      message: 'started following you.',
      timestamp: '1h',
      read: false,
      section: 'new',
      badge: {
        type: 'follow',
        color: 'blue',
      },
      actions: [
        {
          label: 'Follow Back',
          variant: 'secondary',
          onClick: () => console.log('Follow back'),
        },
      ],
    },
    {
      id: '3',
      type: 'trending',
      user: {
        name: 'System',
        avatar: '',
        role: 'system',
      },
      message: 'Your project Willow Creek is trending in Austin, TX',
      timestamp: '2h',
      read: true,
      section: 'today',
      badge: {
        type: 'trending',
        color: 'amber',
      },
      additionalInfo: '+24% engagement increase',
    },
    {
      id: '4',
      type: 'comment',
      user: {
        name: 'marcus_arch',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64',
        role: 'builder',
      },
      message: 'commented: "The vaulted ceiling really opens up the space. Great work team 🔥 Love the finishes on the..."',
      timestamp: '5h',
      read: true,
      section: 'today',
      thumbnail: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=200&auto=format&fit=crop',
      badge: {
        type: 'comment',
        color: 'violet',
      },
      actions: [
        {
          label: 'Reply',
          variant: 'secondary',
          onClick: () => console.log('Reply'),
        },
      ],
    },
    {
      id: '5',
      type: 'mention',
      user: {
        name: 'jessica_realtor',
        avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&auto=format&fit=crop&q=60',
        role: 'buyer',
      },
      message: 'mentioned you in a post.',
      timestamp: '8h',
      read: true,
      section: 'today',
      badge: {
        type: 'mention',
        color: 'emerald',
      },
      additionalInfo: '"...collaborating with @Artitec on this upcoming release in Denver."',
    },
    {
      id: '6',
      type: 'invite',
      user: {
        name: 'Modern Architecture Group',
        avatar: '',
        role: 'community',
      },
      message: 'invited you to join.',
      timestamp: '2d',
      read: true,
      section: 'week',
      badge: {
        type: 'system',
        color: 'gray',
      },
      actions: [
        {
          label: 'Accept',
          variant: 'primary',
          onClick: () => console.log('Accept'),
        },
        {
          label: 'Decline',
          variant: 'secondary',
          onClick: () => console.log('Decline'),
        },
      ],
    },
  ];

  const activities = mockActivities;
  const unreadCount = mockActivities.filter((a) => !a.read).length;

  const getBadgeIcon = (type: string) => {
    switch (type) {
      case 'like':
        return (
          <svg className="h-2.5 w-2.5 text-rose-500 fill-rose-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        );
      case 'comment':
        return (
          <svg className="h-2.5 w-2.5 text-violet-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
          </svg>
        );
      case 'follow':
        return (
          <svg className="h-2.5 w-2.5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" />
            <line x1="23" y1="11" x2="17" y2="11" />
          </svg>
        );
      case 'mention':
        return (
          <svg className="h-2.5 w-2.5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        );
      case 'trending':
        return (
          <svg className="h-5 w-5 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        );
      case 'system':
        return (
          <svg className="h-5 w-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
      default:
        return null;
    }
  };

  const groupedActivities = {
    new: activities.filter((a) => a.section === 'new'),
    today: activities.filter((a) => a.section === 'today'),
    week: activities.filter((a) => a.section === 'week'),
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-black">
      {/* Dark Sidebar */}
      <DynamicSideNav
        user={user}
        activePage="activity"
        context="platform"
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        onLogout={logout}
        builderLocations={builderLocations}
        communities={managedCommunities}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#FAFAFA] dark:bg-zinc-950">
        {/* Top Header */}
        <ArtitecHeader showSearch={false}>
          <div className="flex flex-col gap-0.5 overflow-hidden">
            {/* Artitec text - shown when sidebar collapsed */}
            <div
              className={`font-serif font-bold text-gray-900 dark:text-white leading-tight transition-all duration-300 ease-in-out ${
                sidebarCollapsed
                  ? 'text-lg opacity-100 max-h-6'
                  : 'text-[0px] opacity-0 max-h-0'
              }`}
            >
              Artitec
            </div>

            {/* Activity text - grows when sidebar expands */}
            <div
              className={`font-franklin leading-tight transition-all duration-300 ease-in-out ${
                sidebarCollapsed
                  ? 'text-xs text-gray-500 dark:text-zinc-400 font-medium'
                  : 'text-xl font-bold text-black dark:text-white tracking-tight'
              }`}
            >
              Activity
            </div>
          </div>
        </ArtitecHeader>

        {/* Activity Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="flex max-w-7xl mx-auto">
            {/* Center Feed */}
            <div className="flex-1 px-4 lg:px-0 lg:max-w-2xl lg:mx-auto py-6">
              <div className="bg-white/80 dark:bg-zinc-900/50 backdrop-blur-sm shadow-sm border border-gray-100 dark:border-zinc-800 rounded-2xl flex flex-col relative overflow-hidden">
          {/* Header */}
          <div className="sticky top-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl z-10 border-b border-gray-100 dark:border-zinc-800">
            <div className="px-6 py-5">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">Activity</h1>
                <button className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white flex items-center gap-1.5 transition-colors group">
                  <svg className="h-3.5 w-3.5 group-hover:text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Mark all as read
                </button>
              </div>

              {/* Filters */}
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    filter === 'all'
                      ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-sm'
                      : 'bg-white dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-700 shadow-sm hover:border-gray-300 dark:hover:border-zinc-600 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('mentions')}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    filter === 'mentions'
                      ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-sm'
                      : 'bg-white dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-700 shadow-sm hover:border-gray-300 dark:hover:border-zinc-600 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  Mentions
                </button>
                <button
                  onClick={() => setFilter('likes')}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    filter === 'likes'
                      ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-sm'
                      : 'bg-white dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-700 shadow-sm hover:border-gray-300 dark:hover:border-zinc-600 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  Likes
                </button>
                <button
                  onClick={() => setFilter('system')}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                    filter === 'system'
                      ? 'bg-gray-900 dark:bg-white text-white dark:text-black shadow-sm'
                      : 'bg-white dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 border border-gray-200 dark:border-zinc-700 shadow-sm hover:border-gray-300 dark:hover:border-zinc-600 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <svg className="h-3 w-3 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                  System
                </button>
              </div>
            </div>
          </div>

          {/* List Content */}
          <div className="p-2 space-y-1">
            {/* Section: New */}
            {groupedActivities.new.length > 0 && (
              <>
                <div className="px-4 pt-4 pb-2">
                  <h3 className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">New</h3>
                </div>
                {groupedActivities.new.map((activity) => (
                  <div
                    key={activity.id}
                    onClick={() => activity.actionUrl && router.push(activity.actionUrl)}
                    className={`group relative flex items-start gap-4 p-4 rounded-xl transition-all cursor-pointer border ${
                      !activity.read
                        ? 'bg-blue-50/30 dark:bg-blue-900/20 hover:bg-blue-50/70 dark:hover:bg-blue-900/30 border-transparent hover:border-blue-100/50 dark:hover:border-blue-800/50'
                        : 'hover:bg-white/50 dark:hover:bg-zinc-800/50 border-transparent hover:border-gray-100 dark:hover:border-zinc-700'
                    }`}
                  >
                    {/* Unread Dot & Timestamp */}
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      {!activity.read && <span className="h-2 w-2 rounded-full bg-blue-500 shadow-sm"></span>}
                      <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-medium">{activity.timestamp}</span>
                    </div>

                    {/* Avatar with Badge */}
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-full border border-white dark:border-zinc-800 bg-gray-100 dark:bg-zinc-800 overflow-hidden shadow-sm">
                        {activity.user.avatar ? (
                          <img src={activity.user.avatar} alt={activity.user.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className={`w-full h-full flex items-center justify-center ${
                            activity.badge?.type === 'trending' ? 'border border-amber-100 dark:border-amber-900 bg-amber-50 dark:bg-amber-900/30' : 'bg-gray-50 dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700'
                          }`}>
                            {getBadgeIcon(activity.badge?.type || 'system')}
                          </div>
                        )}
                      </div>
                      {activity.badge && activity.user.avatar && (
                        <div className="absolute -bottom-1 -right-1 p-0.5 bg-white dark:bg-zinc-900 rounded-full">
                          <div className={`p-1 rounded-full border border-white dark:border-zinc-800 ${
                            activity.badge.color === 'rose' ? 'bg-rose-50 dark:bg-rose-900/30' :
                            activity.badge.color === 'blue' ? 'bg-blue-50 dark:bg-blue-900/30' :
                            activity.badge.color === 'violet' ? 'bg-violet-50 dark:bg-violet-900/30' :
                            activity.badge.color === 'emerald' ? 'bg-emerald-50 dark:bg-emerald-900/30' :
                            activity.badge.color === 'amber' ? 'bg-amber-50 dark:bg-amber-900/30' : 'bg-gray-50 dark:bg-zinc-800'
                          }`}>
                            {getBadgeIcon(activity.badge.type)}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pr-12">
                      <p className="text-[13px] text-gray-900 dark:text-zinc-200 leading-snug mb-1">
                        <span className="font-semibold text-gray-900 dark:text-white">{activity.user.name}</span> {activity.message}
                      </p>

                      {activity.additionalInfo && (
                        <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 bg-emerald-50 w-fit px-2 py-1 rounded border border-emerald-100/50">
                          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                            <polyline points="17 6 23 6 23 12" />
                          </svg>
                          {activity.additionalInfo}
                        </div>
                      )}

                      {activity.actions && (
                        <div className="flex gap-2 mt-2">
                          {activity.actions.map((action, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => {
                                e.stopPropagation();
                                action.onClick();
                              }}
                              className={`text-[11px] font-semibold px-3 py-1.5 rounded-md transition-all shadow-sm ${
                                action.variant === 'primary'
                                  ? 'bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-100'
                                  : 'border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-700 hover:border-gray-300 dark:hover:border-zinc-600'
                              }`}
                            >
                              {action.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Thumbnail */}
                    {activity.thumbnail && (
                      <div className="shrink-0 h-11 w-11 rounded-lg bg-gray-100 dark:bg-zinc-800 overflow-hidden border border-gray-200 dark:border-zinc-700">
                        <img src={activity.thumbnail} className="w-full h-full object-cover" alt="Post" />
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}

            {/* Section: Today */}
            {groupedActivities.today.length > 0 && (
              <>
                <div className="px-4 pt-6 pb-2">
                  <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Today</h3>
                </div>
                {groupedActivities.today.map((activity) => (
                  <div
                    key={activity.id}
                    onClick={() => activity.actionUrl && router.push(activity.actionUrl)}
                    className="group relative flex items-start gap-4 p-4 rounded-xl hover:bg-white/50 transition-all cursor-pointer border border-transparent hover:border-gray-100"
                  >
                    {/* Timestamp */}
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 font-medium">{activity.timestamp}</span>
                    </div>

                    {/* Avatar with Badge */}
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-full border border-white dark:border-zinc-800 bg-gray-100 dark:bg-zinc-800 overflow-hidden shadow-sm">
                        {activity.user.avatar ? (
                          <img src={activity.user.avatar} alt={activity.user.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className={`w-full h-full flex items-center justify-center ${
                            activity.badge?.type === 'trending' ? 'border border-amber-100 dark:border-amber-900 bg-amber-50 dark:bg-amber-900/30' : 'bg-gray-50 dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700'
                          }`}>
                            {getBadgeIcon(activity.badge?.type || 'system')}
                          </div>
                        )}
                      </div>
                      {activity.badge && activity.user.avatar && (
                        <div className="absolute -bottom-1 -right-1 p-0.5 bg-white dark:bg-zinc-900 rounded-full">
                          <div className={`p-1 rounded-full border border-white dark:border-zinc-800 ${
                            activity.badge.color === 'rose' ? 'bg-rose-50 dark:bg-rose-900/30' :
                            activity.badge.color === 'blue' ? 'bg-blue-50 dark:bg-blue-900/30' :
                            activity.badge.color === 'violet' ? 'bg-violet-50 dark:bg-violet-900/30' :
                            activity.badge.color === 'emerald' ? 'bg-emerald-50 dark:bg-emerald-900/30' :
                            activity.badge.color === 'amber' ? 'bg-amber-50 dark:bg-amber-900/30' : 'bg-gray-50 dark:bg-zinc-800'
                          }`}>
                            {getBadgeIcon(activity.badge.type)}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pr-12">
                      <p className="text-[13px] text-gray-900 dark:text-zinc-200 leading-snug mb-1">
                        <span className="font-semibold text-gray-900 dark:text-white">{activity.user.name}</span> {activity.message}
                      </p>

                      {activity.additionalInfo && activity.type === 'mention' && (
                        <div className="mt-2 pl-3 border-l-2 border-gray-200 dark:border-zinc-700 text-[13px] text-gray-500 dark:text-zinc-400 italic">
                          {activity.additionalInfo}
                        </div>
                      )}

                      {activity.additionalInfo && activity.type === 'trending' && (
                        <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 bg-emerald-50 w-fit px-2 py-1 rounded border border-emerald-100/50">
                          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                            <polyline points="17 6 23 6 23 12" />
                          </svg>
                          {activity.additionalInfo}
                        </div>
                      )}

                      {activity.actions && (
                        <div className="mt-2">
                          {activity.actions.map((action, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => {
                                e.stopPropagation();
                                action.onClick();
                              }}
                              className="text-[11px] font-medium text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white flex items-center gap-1 transition-colors"
                            >
                              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                              </svg>
                              {action.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Thumbnail */}
                    {activity.thumbnail && (
                      <div className="shrink-0 h-11 w-11 rounded-lg bg-gray-100 dark:bg-zinc-800 overflow-hidden border border-gray-200 dark:border-zinc-700">
                        <img src={activity.thumbnail} className="w-full h-full object-cover" alt="Post" />
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}

            {/* Section: This Week */}
            {groupedActivities.week.length > 0 && (
              <>
                <div className="px-4 pt-6 pb-2">
                  <h3 className="text-[10px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider">This Week</h3>
                </div>
                {groupedActivities.week.map((activity) => (
                  <div
                    key={activity.id}
                    onClick={() => activity.actionUrl && router.push(activity.actionUrl)}
                    className="group relative flex items-start gap-4 p-4 rounded-xl hover:bg-white/50 dark:hover:bg-zinc-800/50 transition-all cursor-pointer border border-transparent hover:border-gray-100 dark:hover:border-zinc-700 opacity-80 hover:opacity-100"
                  >
                    {/* Timestamp */}
                    <div className="absolute top-4 right-4 flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-medium">{activity.timestamp}</span>
                    </div>

                    {/* Avatar with Badge */}
                    <div className="relative shrink-0">
                      <div className="w-10 h-10 rounded-full border border-gray-100 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 flex items-center justify-center">
                        {activity.user.avatar ? (
                          <img src={activity.user.avatar} alt={activity.user.name} className="w-full h-full object-cover rounded-full" />
                        ) : (
                          getBadgeIcon('system')
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pr-12">
                      <p className="text-[13px] text-gray-900 dark:text-zinc-200 leading-snug mb-3">
                        <span className="font-semibold text-gray-900 dark:text-white">{activity.user.name}</span> {activity.message}
                      </p>

                      {activity.actions && (
                        <div className="flex gap-2">
                          {activity.actions.map((action, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => {
                                e.stopPropagation();
                                action.onClick();
                              }}
                              className={`text-[11px] font-semibold px-3 py-1.5 rounded-md transition-all ${
                                action.variant === 'primary'
                                  ? 'bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-100 shadow-sm'
                                  : 'border border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-700 hover:text-gray-900 dark:hover:text-white'
                              }`}
                            >
                              {action.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* Load More */}
            <div className="p-8 text-center">
              <button className="text-[11px] text-gray-400 dark:text-zinc-500 hover:text-gray-900 dark:hover:text-white font-medium transition-colors flex items-center justify-center gap-1 mx-auto">
                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                  <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                  <path d="M16 16h5v5" />
                </svg>
                Load older notifications
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Trending & Suggestions (Desktop only) */}
      <aside className="hidden xl:block xl:w-80 flex-shrink-0 pr-6">
            <div className="sticky top-0 px-6 py-6 space-y-6 max-h-screen overflow-y-auto">

              {/* Trending Communities */}
              <div className="bg-white/70 dark:bg-zinc-900/50 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 p-6">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white tracking-tight">Trending Communities</h3>
                  <svg className="h-4 w-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>

                <div className="space-y-4">
                  {[
                    { id: '1', name: 'Willow Creek', location: 'Austin, TX', growth: '+24%', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=256&q=80', metric: { label: 'Search Volume', value: '12.5k /mo' } },
                    { id: '2', name: 'Riverdale Heights', location: 'Denver, CO', growth: '+18%', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=256&q=80', metric: { label: 'Avg. Price', value: '$840k ▲' } },
                    { id: '3', name: 'Highland Park', location: 'Dallas, TX', growth: 'Steady', image: 'https://images.unsplash.com/photo-1599809275372-b4227ac52c65?w=256&q=80' },
                  ].map((community, idx) => (
                    <div key={community.id} className="group cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-gray-100 dark:bg-zinc-800 overflow-hidden shrink-0">
                            <img src={community.image} alt="" className="h-full w-full object-cover" />
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-amber-500 transition-colors">{community.name}</h4>
                            <p className="text-xs text-gray-500 dark:text-zinc-400">{community.location}</p>
                          </div>
                        </div>
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${community.growth.startsWith('+') ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30' : 'text-gray-500 dark:text-zinc-400 bg-gray-100 dark:bg-zinc-800'}`}>
                          {community.growth}
                        </span>
                      </div>
                      {community.metric && (
                        <div className="bg-gray-50/50 dark:bg-zinc-800/50 backdrop-blur-sm rounded-lg p-3 border border-gray-100/50 dark:border-zinc-700/50">
                          <div className="flex items-end justify-between gap-4">
                            <div>
                              <p className="text-[10px] text-gray-400 dark:text-zinc-500 uppercase tracking-wide font-medium">{community.metric.label}</p>
                              <p className="text-sm font-semibold text-gray-800 dark:text-zinc-200">{community.metric.value}</p>
                            </div>
                            {/* Mini Sparkline */}
                            <svg className="h-6 w-16 text-emerald-500" viewBox="0 0 64 24" fill="none" stroke="currentColor" strokeWidth="2">
                              {idx === 0 && <path d="M0 20 L10 16 L20 18 L30 10 L40 14 L50 6 L64 2"></path>}
                              {idx === 1 && <path d="M0 18 L12 18 L24 14 L36 16 L48 8 L64 4"></path>}
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <button className="w-full mt-5 py-2 text-sm text-amber-500 font-medium hover:text-amber-600 transition flex items-center justify-center gap-1">
                  View full analysis
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Suggested Builders */}
              <div className="bg-white/70 dark:bg-zinc-900/50 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 p-6">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-5 tracking-tight">Suggested Builders</h3>
                <div className="space-y-4">
                  {[
                    { id: '1', name: 'Summit Homes', location: 'Austin, TX', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=256&q=80' },
                    { id: '2', name: 'Monarch Design', location: 'Denver, CO', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=256&q=80' },
                  ].map((builder) => (
                    <div key={builder.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-zinc-800 overflow-hidden">
                          <img src={builder.avatar} alt="" className="h-full w-full object-cover" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">{builder.name}</span>
                          <span className="text-xs text-gray-500 dark:text-zinc-400">{builder.location}</span>
                        </div>
                      </div>
                      <button className="text-blue-500 hover:bg-blue-50 p-1.5 rounded-full transition">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Links */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 px-2">
                <a href="#" className="text-xs text-gray-400 dark:text-zinc-500 hover:underline">Privacy</a>
                <a href="#" className="text-xs text-gray-400 dark:text-zinc-500 hover:underline">Terms</a>
                <a href="#" className="text-xs text-gray-400 dark:text-zinc-500 hover:underline">Advertising</a>
                <span className="text-xs text-gray-300 dark:text-zinc-600">Artitec © 2024</span>
              </div>

            </div>
          </aside>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav user={user} />
    </div>
  </div>
  );
}

// MARK: - Header Component

