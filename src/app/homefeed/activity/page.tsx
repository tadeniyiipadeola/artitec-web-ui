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
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ArtitecTopNav from '@/components/ArtitecTopNav';
import ArtitecBottomNav from '@/components/ArtitecBottomNav';

type ActivityType = 'like' | 'comment' | 'follow' | 'property_update' | 'mention';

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
}

export default function ActivityPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  // Mock activity data - replace with API call
  const mockActivities: Activity[] = [
    {
      id: '1',
      type: 'like',
      user: {
        name: 'Sarah Johnson',
        avatar: '/api/placeholder/40/40',
        role: 'buyer',
      },
      message: 'liked your property listing at 123 Oak Street',
      timestamp: '2 min ago',
      read: false,
      actionUrl: '/homefeed/properties/123',
    },
    {
      id: '2',
      type: 'comment',
      user: {
        name: 'Mike Builder',
        avatar: '/api/placeholder/40/40',
        role: 'builder',
      },
      message: 'commented: "Great location! Is this still available?"',
      timestamp: '15 min ago',
      read: false,
      actionUrl: '/homefeed/properties/456',
    },
    {
      id: '3',
      type: 'follow',
      user: {
        name: 'Emma Davis',
        avatar: '/api/placeholder/40/40',
        role: 'buyer',
      },
      message: 'started following you',
      timestamp: '1 hour ago',
      read: true,
      actionUrl: '/homefeed/users/emma-davis',
    },
    {
      id: '4',
      type: 'property_update',
      user: {
        name: 'Highland Homes',
        avatar: '/api/placeholder/40/40',
        role: 'builder',
      },
      message: 'reduced the price on a property you saved',
      timestamp: '3 hours ago',
      read: true,
      actionUrl: '/homefeed/properties/789',
    },
  ];

  const activities = filter === 'unread'
    ? mockActivities.filter(a => !a.read)
    : mockActivities;

  const unreadCount = mockActivities.filter(a => !a.read).length;

  const getActivityIcon = (type: ActivityType) => {
    switch (type) {
      case 'like':
        return (
          <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
          </svg>
        );
      case 'comment':
        return (
          <svg className="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
          </svg>
        );
      case 'follow':
        return (
          <svg className="w-8 h-8 text-gold-mid" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" />
          </svg>
        );
      case 'property_update':
        return (
          <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Top Navigation */}
      <ArtitecTopNav
        showLogo={false}
        title="Activity"
        subtitle={unreadCount > 0 ? `${unreadCount} new` : undefined}
      />

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-[73px] z-40">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex gap-8">
            <button
              onClick={() => setFilter('all')}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                filter === 'all'
                  ? 'border-gold-mid text-gold-mid'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                filter === 'unread'
                  ? 'border-gold-mid text-gold-mid'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Unread {unreadCount > 0 && `(${unreadCount})`}
            </button>
          </div>
        </div>
      </div>

      {/* Activity List */}
      <main className="max-w-2xl mx-auto">
        <div className="bg-white">
          {activities.length === 0 ? (
            <div className="py-16 text-center">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-1">No activity yet</h3>
              <p className="text-gray-600">
                {filter === 'unread'
                  ? "You're all caught up!"
                  : "When others interact with your content, you'll see it here"}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {activities.map((activity) => (
                <button
                  key={activity.id}
                  onClick={() => activity.actionUrl && router.push(activity.actionUrl)}
                  className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors ${
                    !activity.read ? 'bg-blue-50/30' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Activity Icon */}
                    <div className="flex-shrink-0 mt-1">
                      {getActivityIcon(activity.type)}
                    </div>

                    {/* Activity Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-2">
                        {/* User Avatar */}
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                            <div className="w-full h-full bg-gradient-to-br from-gold-mid/20 to-gold-deep/20 flex items-center justify-center text-gold-deep font-semibold">
                              {activity.user.name.charAt(0)}
                            </div>
                          </div>
                        </div>

                        {/* Message */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-900">
                            <span className="font-semibold">{activity.user.name}</span>{' '}
                            <span className="text-gray-600">{activity.message}</span>
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                        </div>

                        {/* Unread Indicator */}
                        {!activity.read && (
                          <div className="flex-shrink-0">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <ArtitecBottomNav onCreateClick={() => router.push('/homefeed/create')} />
    </div>
  );
}
