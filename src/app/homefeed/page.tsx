'use client';

/**
 * UNIFIED HOMEFEED - PERSONALIZED CONTENT
 *
 * This page displays a unified Instagram-style social feed for ALL users.
 * - Same UI/design for everyone (unified experience)
 * - Different content for each user (personalized based on context)
 *
 * Personalization factors:
 * - User's follows (builders, communities, sales reps they follow)
 * - User's location (nearby properties and communities)
 * - User's preferences (budget, property types, amenities)
 * - User's role (buyers see listings, builders see market trends)
 * - User's engagement history (previous likes, saves, comments)
 * - Trending content in user's area
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface Story {
  id: string;
  username: string;
  avatar?: string;
  type: 'builder' | 'community';
}

interface Post {
  id: string;
  user: {
    id: string;
    name: string;
    location: string;
    avatar?: string;
    type: 'builder' | 'community' | 'salesrep';
  };
  property: {
    id: string;
    title: string;
    image?: string;
    bedrooms: number;
    bathrooms: number;
    squareFeet: number;
    pricePerSqft: number;
    totalPrice: number;
  };
  caption: string;
  likes: number;
  comments: number;
  shares: number;
  createdAt: string;
  isLiked: boolean;
  isSaved: boolean;
}

export default function HomefeedException() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [posts, setPosts] = useState<Post[]>([]);
  const [stories, setStories] = useState<Story[]>([]);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    loadFeed();
  }, [user, router]);

  const loadFeed = async () => {
    try {
      // ============================================================
      // PERSONALIZED FEED LOGIC
      // ============================================================
      // The feed content is personalized based on:
      // 1. User's follows - Posts from builders/communities the user follows
      // 2. User's location - Nearby properties (proximity-based)
      // 3. User's preferences - Budget range, property types, amenities
      // 4. User's role - Buyers see properties, builders see market data
      // 5. User's interactions - Previous likes, saves, and engagement
      // 6. Trending content - Popular posts in the user's area
      //
      // API call would be: GET /v1/feed?user_id={user.id}
      // Backend handles personalization algorithm
      // ============================================================

      // TODO: Replace with actual API call
      // const response = await fetch(`/api/v1/feed?user_id=${user?.public_id}`);
      // const data = await response.json();

      // Load personalized stories (builders/communities user follows + nearby)
      setStories([
        { id: '1', username: 'You', type: 'builder' },
        { id: '2', username: 'Arbor', type: 'builder' },
        { id: '3', username: 'Harmony', type: 'builder' },
        { id: '4', username: 'Summit', type: 'community' },
        { id: '5', username: 'Monarch', type: 'builder' },
      ]);

      // Load personalized feed posts
      // These posts are filtered based on user context (see above)
      setPosts([
        {
          id: '1',
          user: {
            id: 'u1',
            name: 'Arbor Construction',
            location: 'Plano, TX',
            type: 'builder',
          },
          property: {
            id: 'p1',
            title: 'Modern farmhouse with vaulted great room',
            bedrooms: 3,
            bathrooms: 2.0,
            squareFeet: 2100,
            pricePerSqft: 180,
            totalPrice: 378000,
          },
          caption: 'Modern farmhouse with vaulted great room',
          likes: 37,
          comments: 6,
          shares: 47,
          createdAt: '7 sec',
          isLiked: false,
          isSaved: false,
        },
        {
          id: '2',
          user: {
            id: 'u2',
            name: 'Harmony Builders',
            location: 'Seattle, WA',
            type: 'builder',
          },
          property: {
            id: 'p2',
            title: 'Contemporary luxury home with pool',
            bedrooms: 4,
            bathrooms: 3.5,
            squareFeet: 3200,
            pricePerSqft: 210,
            totalPrice: 672000,
          },
          caption: 'Contemporary luxury home with pool and spa. Perfect for entertaining!',
          likes: 124,
          comments: 18,
          shares: 92,
          createdAt: '2 hours',
          isLiked: false,
          isSaved: true,
        },
        {
          id: '3',
          user: {
            id: 'u3',
            name: 'Summit Communities',
            location: 'Austin, TX',
            type: 'community',
          },
          property: {
            id: 'p3',
            title: 'New construction in gated community',
            bedrooms: 5,
            bathrooms: 4.0,
            squareFeet: 4100,
            pricePerSqft: 195,
            totalPrice: 799500,
          },
          caption: 'New construction in our exclusive gated community. Resort-style amenities included!',
          likes: 89,
          comments: 12,
          shares: 34,
          createdAt: '5 hours',
          isLiked: true,
          isSaved: false,
        },
        {
          id: '4',
          user: {
            id: 'u4',
            name: 'Pulte Homes',
            location: 'Round Rock, TX',
            type: 'builder',
          },
          property: {
            id: 'p4',
            title: 'Elegant two-story with open floor plan',
            bedrooms: 4,
            bathrooms: 2.5,
            squareFeet: 2800,
            pricePerSqft: 175,
            totalPrice: 490000,
          },
          caption: 'Elegant two-story with open floor plan. Move-in ready!',
          likes: 56,
          comments: 9,
          shares: 21,
          createdAt: '1 day',
          isLiked: false,
          isSaved: false,
        },
        {
          id: '5',
          user: {
            id: 'u5',
            name: 'Taylor Morrison',
            location: 'Cedar Park, TX',
            type: 'builder',
          },
          property: {
            id: 'p5',
            title: 'Stunning craftsman with upgrades',
            bedrooms: 3,
            bathrooms: 2.0,
            squareFeet: 2350,
            pricePerSqft: 190,
            totalPrice: 446500,
          },
          caption: 'Stunning craftsman with premium upgrades throughout',
          likes: 72,
          comments: 14,
          shares: 28,
          createdAt: '2 days',
          isLiked: false,
          isSaved: true,
        },
      ]);
    } catch (err) {
      console.error('Error loading feed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = async (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));

    // TODO: API call to like/unlike post
  };

  const handleSave = async (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, isSaved: !post.isSaved }
        : post
    ));

    // TODO: API call to save/unsave post
  };

  const handleShare = async (postId: string) => {
    // TODO: Implement share functionality
    console.log('Share post:', postId);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const getProfileRoute = () => {
    switch (user?.role) {
      case 'buyer':
        return '/homefeed/buyer/profile';
      case 'builder':
        return '/homefeed/builder/profile';
      case 'community':
        return '/homefeed/community/profile';
      case 'salesrep':
        return '/homefeed/sales/profile';
      case 'admin':
        return '/homefeed/admin/profile';
      default:
        return '/homefeed/buyer/profile';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          <p className="mt-4 text-gray-600">Loading feed...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <h1 className="text-xl font-bold text-amber-600">Artitec</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <button className="text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stories */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
            {stories.map((story, index) => (
              <button
                key={story.id}
                className="flex-shrink-0 flex flex-col items-center space-y-1"
              >
                <div className={`w-16 h-16 rounded-full p-0.5 ${
                  index === 0
                    ? 'bg-gray-300'
                    : 'bg-gradient-to-tr from-amber-400 via-amber-500 to-amber-600'
                }`}>
                  <div className="w-full h-full rounded-full bg-white p-0.5">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      {index === 0 ? (
                        <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      ) : (
                        <span className="text-xl font-bold text-gray-600">
                          {story.username[0]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-gray-700 max-w-[64px] truncate">
                  {story.username}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="max-w-2xl mx-auto">
        {posts.map((post) => (
          <div key={post.id} className="bg-white border-b border-gray-200 mb-0">
            {/* Post Header */}
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-600">
                    {post.user.name[0]}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{post.user.name}</h3>
                  <p className="text-xs text-gray-500">{post.user.location}</p>
                </div>
              </div>
              <button className="text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>

            {/* Property Image */}
            <div
              className="relative w-full bg-gradient-to-br from-gray-200 to-gray-400 cursor-pointer"
              style={{ paddingBottom: '100%' }}
              onClick={() => router.push(`/property/${post.property.id}`)}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-16 h-16 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>

              {/* Property Details Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                <h4 className="text-white font-bold text-lg mb-2">{post.user.name}</h4>
                <div className="flex items-center space-x-4 text-white text-sm mb-2">
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                    </svg>
                    {post.property.bedrooms}
                  </span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    {post.property.bathrooms}
                  </span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                    </svg>
                    {formatNumber(post.property.squareFeet)} sqft
                  </span>
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                    </svg>
                    ${post.property.pricePerSqft}/sqft
                  </span>
                  <span className="flex items-center font-bold">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {formatPrice(post.property.totalPrice)}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="px-4 py-3">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className="focus:outline-none"
                  >
                    {post.isLiked ? (
                      <svg className="w-7 h-7 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg className="w-7 h-7 text-gray-700 hover:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    )}
                  </button>
                  <button className="focus:outline-none">
                    <svg className="w-7 h-7 text-gray-700 hover:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleShare(post.id)}
                    className="focus:outline-none"
                  >
                    <svg className="w-7 h-7 text-gray-700 hover:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
                <button
                  onClick={() => handleSave(post.id)}
                  className="focus:outline-none"
                >
                  {post.isSaved ? (
                    <svg className="w-7 h-7 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                    </svg>
                  ) : (
                    <svg className="w-7 h-7 text-gray-700 hover:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Engagement Stats */}
              <div className="flex items-center space-x-2 text-sm font-semibold text-gray-900 mb-2">
                <span className="flex items-center">
                  <span className="text-amber-600">❤️</span>
                  <span className="ml-1">{post.likes}</span>
                </span>
                <span className="flex items-center">
                  <span className="text-amber-600">💬</span>
                  <span className="ml-1">{post.comments}</span>
                </span>
                <span className="flex items-center">
                  <span className="text-amber-600">📤</span>
                  <span className="ml-1">{post.shares}</span>
                </span>
              </div>

              {/* Caption */}
              <div className="text-sm">
                <p className="text-gray-900">
                  <span className="font-semibold mr-2">{post.user.name}</span>
                  {post.caption}
                </p>
                <p className="text-gray-500 text-xs mt-1">{post.createdAt}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            <button className="flex flex-col items-center p-2 text-amber-600">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </button>
            <button
              onClick={() => router.push('/homefeed/explore')}
              className="flex flex-col items-center p-2 text-gray-600 hover:text-gray-900"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button
              onClick={() => router.push('/homefeed/create')}
              className="flex flex-col items-center p-2"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center -mt-6 shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                </svg>
              </div>
            </button>
            <button
              onClick={() => {
                if (user?.role === 'buyer') {
                  router.push('/homefeed/buyer/saved-properties');
                } else {
                  router.push('/homefeed/favorites');
                }
              }}
              className="flex flex-col items-center p-2 text-gray-600 hover:text-gray-900"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
            <button
              onClick={() => router.push(getProfileRoute())}
              className="flex flex-col items-center p-2 text-gray-600 hover:text-gray-900"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
