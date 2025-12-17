'use client';

/**
 * UNIFIED HOMEFEED - Enhanced Instagram-Style Feed
 *
 * Desktop 3-column layout with sidebars, mobile-optimized center feed
 * Features:
 * - Left sidebar: Navigation + Analytics
 * - Center: Stories + Feed posts
 * - Right sidebar: Trending communities + Suggested builders
 * - Responsive design
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { logger, createLogContext } from '@/utils/logger';
import ArtitecTopNav from '@/components/ArtitecTopNav';
import ArtitecBottomNav from '@/components/ArtitecBottomNav';

// MARK: - Types
interface FeedUser {
  id: string;
  name: string;
  subtitle: string;
  avatarURL?: string;
}

interface FeedPost {
  id: string;
  user: FeedUser;
  imageURL?: string;
  gallery: string[];
  caption: string;
  liked: boolean;
  likeCount: number;
  saved: boolean;
  timestamp: Date;
  commentCount: number;
  saveCount: number;
  beds: number;
  baths: number;
  sqft: number;
  costPerSqft: number;
  buildCost: number;
}

interface Story {
  id: string;
  name: string;
  avatarURL?: string;
}

export default function HomePageView() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showingCommentsFor, setShowingCommentsFor] = useState<string | null>(null);
  const observerTarget = useRef<HTMLDivElement>(null);

  const pageSize = 8;

  useEffect(() => {
    const context = createLogContext('HomePageView', {
      userId: user?.id,
      userRole: user?.role,
    });

    if (!loading && !user) {
      logger.warn('Unauthorized access to homefeed', context);
      router.push('/login');
    } else if (!loading && user) {
      logger.info('Homefeed page loaded', context);
      loadInitialPosts();
    }
  }, [user, loading, router]);

  const loadInitialPosts = () => {
    const initialPosts = generateSamplePosts(0, pageSize);
    setPosts(initialPosts);
  };

  const loadMore = useCallback(() => {
    if (isLoading) return;
    setIsLoading(true);

    setTimeout(() => {
      const nextPage = page + 1;
      const morePosts = generateSamplePosts(nextPage, pageSize);
      setPosts(prev => [...prev, ...morePosts]);
      setPage(nextPage);
      setIsLoading(false);
    }, 400);
  }, [isLoading, page]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [loadMore, isLoading]);

  const toggleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const newLiked = !post.liked;
        return {
          ...post,
          liked: newLiked,
          likeCount: post.likeCount + (newLiked ? 1 : -1),
        };
      }
      return post;
    }));
  };

  const toggleSave = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return { ...post, saved: !post.saved };
      }
      return post;
    }));
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-mid to-gold-deep mb-6 animate-pulse">
            <span className="text-4xl font-bold text-white">A</span>
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/40 pb-20 relative selection:bg-gold-400/30">
      {/* Animated Background Layer */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-white">
        {/* Gold Blob */}
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gold-400/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-blob"></div>
        {/* Blue Blob */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-400/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>
        {/* Rose Blob */}
        <div className="absolute -bottom-64 left-1/4 w-[800px] h-[800px] bg-rose-400/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-blob" style={{ animationDelay: '8s' }}></div>

        {/* Subtle Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')"
        }}></div>
      </div>

      {/* Top Navigation - Enhanced Glassmorphism */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-gray-200/50 shadow-sm supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left: Logo with enhanced glassmorphic container */}
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="relative p-2 rounded-xl bg-gradient-to-br from-gold-400/10 to-gold-500/5 backdrop-blur-sm border border-gold-400/20 shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-300">
                <svg className="h-6 w-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
                </svg>
                {/* Corner accents */}
                <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-gold-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-gold-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-2xl font-semibold tracking-tight text-gray-900 group-hover:text-gold-600 transition-colors">Artitec</span>
            </div>

            {/* Center: Enhanced Search Bar (Desktop) */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <div className="relative w-full group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400 group-focus-within:text-gold-500 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  className="block w-full pl-11 pr-4 py-2.5 border border-gray-200/50 rounded-full text-sm leading-5 bg-white/50 backdrop-blur-md text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400/50 focus:bg-white/70 hover:bg-white/60 transition-all duration-200 shadow-sm"
                  placeholder="Search projects, builders, or locations..."
                />
              </div>
            </div>

            {/* Right: Enhanced Icon Buttons */}
            <div className="flex items-center gap-2">
              {/* Notifications with glassmorphic hover */}
              <button className="relative p-2.5 rounded-xl text-gray-500 hover:text-rose-500 hover:bg-rose-50/80 hover:backdrop-blur-sm transition-all duration-200 group/notif">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {/* Notification badge */}
                <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white opacity-0 group-hover/notif:opacity-100 transition-opacity"></div>
              </button>

              {/* Messages with glassmorphic hover */}
              <button className="p-2.5 rounded-xl text-gray-500 hover:text-blue-500 hover:bg-blue-50/80 hover:backdrop-blur-sm transition-all duration-200">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>

              {/* Profile with enhanced glassmorphic ring */}
              <div className="relative ml-2 group/profile cursor-pointer">
                <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-white/80 ring-2 ring-gray-200/50 group-hover/profile:ring-gold-400/50 group-hover/profile:scale-105 transition-all duration-300 shadow-md">
                  {user?.profileImage ? (
                    <img src={user.profileImage} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{user?.name?.[0] || 'U'}</span>
                    </div>
                  )}
                </div>
                {/* Active indicator */}
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow-sm"></div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Layout - 3 columns on desktop */}
      <div className="max-w-7xl mx-auto px-0 sm:px-4 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Sidebar - Navigation & Analytics (Desktop only) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-1">
              {/* Navigation Links with Icon Badges */}
              <button className="w-full flex items-center gap-3 px-3 py-3 text-lg font-medium text-gray-900 rounded-lg bg-white/70 backdrop-blur-sm shadow-sm border border-gray-100 group transition-all hover:bg-white">
                <div className="p-1.5 rounded-md bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                Home Feed
              </button>
              <button
                onClick={() => router.push('/homefeed/explore')}
                className="w-full flex items-center gap-3 px-3 py-3 text-lg font-normal text-gray-600 rounded-lg hover:bg-white/60 hover:shadow-sm hover:border-gray-100 border border-transparent transition-all duration-200 group"
              >
                <div className="p-1.5 rounded-md bg-transparent text-gray-400 group-hover:bg-violet-50 group-hover:text-violet-600 transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                Explore
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-3 text-lg font-normal text-gray-600 rounded-lg hover:bg-white/60 hover:shadow-sm hover:border-gray-100 border border-transparent transition-all duration-200 group">
                <div className="p-1.5 rounded-md bg-transparent text-gray-400 group-hover:bg-rose-50 group-hover:text-rose-600 transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                Notifications
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-3 text-lg font-normal text-gray-600 rounded-lg hover:bg-white/60 hover:shadow-sm hover:border-gray-100 border border-transparent transition-all duration-200 group">
                <div className="p-1.5 rounded-md bg-transparent text-gray-400 group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                Profile
              </button>

              {/* Analytics Card */}
              <div className="pt-8 px-1">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">My Community Analytics</p>
                  <span className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded ml-2">
                    <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    14%
                  </span>
                </div>

                <div className="bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200 p-4 shadow-sm space-y-4">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs text-gray-500 font-medium">Total Engagement</span>
                      <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-gray-900 tracking-tight">12.8k</span>
                      <span className="text-xs text-emerald-600 font-medium">+842 this week</span>
                    </div>
                  </div>

                  {/* Visual Trend Chart */}
                  <div className="relative h-12 w-full">
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#EAB308" stopOpacity="0.2"></stop>
                          <stop offset="100%" stopColor="#EAB308" stopOpacity="0"></stop>
                        </linearGradient>
                      </defs>
                      <path d="M0 35 L10 32 L20 34 L30 25 L40 28 L50 15 L60 20 L70 10 L80 12 L90 5 L100 8 V40 H0 Z" fill="url(#chartGradient)" stroke="none"></path>
                      <path d="M0 35 L10 32 L20 34 L30 25 L40 28 L50 15 L60 20 L70 10 L80 12 L90 5 L100 8" fill="none" stroke="#EAB308" strokeWidth="2" strokeLinejoin="round"></path>
                    </svg>
                  </div>

                  <div className="h-px bg-gray-100 w-full"></div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <span className="text-sm text-gray-600 group-hover:text-gray-900">Arbor Phase 1</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-900">4.2k</span>
                    </div>
                    <div className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                        <span className="text-sm text-gray-600 group-hover:text-gray-900">Willow Creek</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-900">3.8k</span>
                    </div>
                    <div className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-gold-400"></div>
                        <span className="text-sm text-gray-600 group-hover:text-gray-900">Monarch H...</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-900">2.1k</span>
                    </div>
                  </div>

                  <button className="w-full pt-1 text-xs font-medium text-gray-400 hover:text-gold-400 transition text-center">
                    View full report
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Center Feed */}
          <main className="lg:col-span-6">
            {/* Stories Bar */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-gray-100 overflow-x-auto scrollbar-hide mb-6">
              <div className="flex gap-6 min-w-max px-2">
                {sampleStories.map((story) => (
                  <div key={story.id} className="flex flex-col items-center gap-2 cursor-pointer group">
                    <div className={`relative p-[3px] rounded-2xl border-2 ${story.id === '1' ? 'border-gold-400/30 group-hover:border-gold-400' : 'border-gold-400'} transition-colors`}>
                      {story.id === '1' ? (
                        <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-200">
                          <svg className="h-6 w-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                          </svg>
                        </div>
                      ) : story.avatarURL ? (
                        <img
                          src={story.avatarURL}
                          alt={story.name}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-200"></div>
                      )}
                    </div>
                    <span className="text-xs font-medium text-gray-600">{story.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Feed Posts */}
            <div className="space-y-6">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={() => toggleLike(post.id)}
                  onSave={() => toggleSave(post.id)}
                  onComment={() => setShowingCommentsFor(post.id)}
                />
              ))}

              {isLoading && (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-400"></div>
                </div>
              )}

              <div ref={observerTarget} className="h-4" />
            </div>
          </main>

          {/* Right Sidebar - Trending & Suggestions (Desktop only) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-6">

              {/* Trending Communities */}
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900 tracking-tight">Trending Communities</h3>
                  <svg className="h-4 w-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>

                <div className="space-y-5">
                  {trendingCommunities.map((community, idx) => (
                    <div key={community.id} className="group cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                            <img src={community.image} alt="" className="h-full w-full object-cover" />
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-900 group-hover:text-gold-400 transition-colors">{community.name}</h4>
                            <p className="text-xs text-gray-500">{community.location}</p>
                          </div>
                        </div>
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${community.growth.startsWith('+') ? 'text-emerald-600 bg-emerald-50' : 'text-gray-500 bg-gray-100'}`}>
                          {community.growth}
                        </span>
                      </div>
                      {community.metric && (
                        <div className="bg-gray-50/50 backdrop-blur-sm rounded-lg p-3 border border-gray-100/50">
                          <div className="flex items-end justify-between gap-4">
                            <div>
                              <p className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">{community.metric.label}</p>
                              <p className="text-sm font-semibold text-gray-800">{community.metric.value}</p>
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

                <button className="w-full mt-5 py-2 text-sm text-gold-400 font-medium hover:text-gold-500 transition flex items-center justify-center gap-1">
                  View full analysis
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Suggested Builders */}
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 p-5">
                <h3 className="text-lg font-medium text-gray-900 mb-4 tracking-tight">Suggested Builders</h3>
                <div className="space-y-4">
                  {suggestedBuilders.map((builder) => (
                    <div key={builder.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-100 overflow-hidden">
                          <img src={builder.avatar} alt="" className="h-full w-full object-cover" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-900">{builder.name}</span>
                          <span className="text-xs text-gray-500">{builder.location}</span>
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
                <a href="#" className="text-xs text-gray-400 hover:underline">Privacy</a>
                <a href="#" className="text-xs text-gray-400 hover:underline">Terms</a>
                <a href="#" className="text-xs text-gray-400 hover:underline">Advertising</a>
                <span className="text-xs text-gray-300">Artitec © 2024</span>
              </div>

            </div>
          </aside>

        </div>
      </div>

      {/* Comments Modal */}
      {showingCommentsFor && (
        <CommentsModal
          post={posts.find(p => p.id === showingCommentsFor)!}
          onClose={() => setShowingCommentsFor(null)}
        />
      )}

      {/* Bottom Navigation */}
      <ArtitecBottomNav onCreateClick={() => console.log('Create clicked')} />
    </div>
  );
}

// MARK: - PostCard Component
function PostCard({ post, onLike, onSave, onComment }: {
  post: FeedPost;
  onLike: () => void;
  onSave: () => void;
  onComment: () => void;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = post.gallery.length > 0 ? post.gallery : (post.imageURL ? [post.imageURL] : []);

  return (
    <article className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {post.user.avatarURL ? (
            <img
              src={post.user.avatarURL}
              alt={post.user.name}
              className="w-10 h-10 rounded-full object-cover border border-gray-100"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {post.user.name[0]}
              </span>
            </div>
          )}
          <div>
            <h3 className="text-base font-medium text-gray-900 leading-tight">{post.user.name}</h3>
            <p className="text-sm text-gray-500">{post.user.subtitle}</p>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-50 rounded-full transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="12" cy="19" r="1.5" />
          </svg>
        </button>
      </div>

      {/* Main Image with Overlay */}
      <div className="relative w-full aspect-[4/3] group">
        {images.length > 0 && (
          <>
            <img
              src={images[currentImageIndex]}
              alt={post.caption}
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => {
                if (images.length > 1) {
                  setCurrentImageIndex((prev) => (prev + 1) % images.length);
                }
              }}
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
              <div className="space-y-1 mb-3">
                <h2 className="text-white text-xl font-medium tracking-tight">{post.user.name}</h2>
                <p className="text-gray-300 text-sm">{post.user.subtitle}</p>
              </div>

              {/* Stats Row */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/90 text-sm font-medium">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span>{post.beds}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>{post.baths}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  <span>{post.sqft} sqft</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>${post.costPerSqft}/sqft</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>{abbreviateCurrency(post.buildCost)}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Action Bar */}
      <div className="p-4 pt-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-6">
            <button onClick={onLike} className="flex items-center gap-2 group">
              <svg className={`w-6 h-6 ${post.liked ? 'text-gold-400 fill-gold-400' : 'text-gold-400'}`} fill={post.liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="text-lg text-gray-700 font-medium group-hover:text-gray-900">{post.likeCount}</span>
            </button>
            <button onClick={onComment} className="flex items-center gap-2 group">
              <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="text-lg text-gray-700 font-medium group-hover:text-gray-900">{post.commentCount}</span>
            </button>
            <button onClick={onSave} className="flex items-center gap-2 group">
              <svg className={`w-6 h-6 ${post.saved ? 'text-gold-400 fill-gold-400' : 'text-gold-400'}`} fill={post.saved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              <span className="text-lg text-gray-700 font-medium group-hover:text-gray-900">{post.saveCount}</span>
            </button>
          </div>
          <button className="bg-gold-400 hover:bg-gold-500 text-white px-5 py-2 rounded-full flex items-center gap-2 transition-colors shadow-sm shadow-gold-400/20">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            <span className="text-sm font-medium">Share</span>
          </button>
        </div>

        {/* Caption */}
        <div className="space-y-1">
          <p className="text-lg text-gray-800 font-normal">{post.caption}</p>
          <p className="text-sm text-gray-400 font-light">{formatRelativeTime(post.timestamp)}</p>
        </div>
      </div>
    </article>
  );
}

// MARK: - Comments Modal
function CommentsModal({ post, onClose }: { post: FeedPost; onClose: () => void }) {
  const [comment, setComment] = useState('');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center">
      <div className="bg-white/95 backdrop-blur-xl w-full sm:max-w-lg sm:rounded-t-2xl max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Comments</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0"></div>
              <div>
                <p className="text-sm font-semibold">User {i + 1}</p>
                <p className="text-sm text-gray-700">Great project! Love the design.</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment…"
              className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent"
            />
            <button
              onClick={() => setComment('')}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-gold-mid to-gold-deep text-white text-sm font-semibold hover:from-gold-deep hover:to-gold-deep transition-all"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// MARK: - Sample Data
const sampleStories: Story[] = [
  { id: '1', name: 'You', avatarURL: '' },
  { id: '2', name: 'Arbor', avatarURL: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg' },
  { id: '3', name: 'Harmony', avatarURL: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150' },
  { id: '4', name: 'Summit', avatarURL: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=150&h=150' },
  { id: '5', name: 'Monarch', avatarURL: '' },
];

const trendingCommunities = [
  {
    id: '1',
    name: 'Willow Creek',
    location: 'Austin, TX',
    growth: '+24%',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=256&q=80',
    metric: { label: 'Search Volume', value: '12.5k /mo' },
  },
  {
    id: '2',
    name: 'Riverdale Heights',
    location: 'Denver, CO',
    growth: '+18%',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=256&q=80',
    metric: { label: 'Avg. Price', value: '$840k ▲' },
  },
  {
    id: '3',
    name: 'Highland Park',
    location: 'Dallas, TX',
    growth: 'Steady',
    image: 'https://images.unsplash.com/photo-1599809275372-b4227ac52c65?w=256&q=80',
  },
];

const suggestedBuilders = [
  {
    id: '1',
    name: 'Summit Homes',
    location: 'Austin, TX',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=256&q=80',
  },
  {
    id: '2',
    name: 'Monarch Design',
    location: 'Denver, CO',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=256&q=80',
  },
];

// MARK: - Helper Functions
function abbreviateCurrency(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${Math.round(value / 1_000)}K`;
  return `$${value}`;
}

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min${minutes === 1 ? '' : 's'} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;
  const weeks = Math.floor(days / 7);
  return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
}

function generateSamplePosts(page: number, pageSize: number): FeedPost[] {
  const users: FeedUser[] = [
    { id: '1', name: 'Arbor Construction', subtitle: 'Plano, TX', avatarURL: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg' },
    { id: '2', name: 'Harmony Builders', subtitle: 'Seattle, WA', avatarURL: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100&h=100' },
    { id: '3', name: 'Summit Construction', subtitle: 'Denver, CO', avatarURL: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=200&auto=format&fit=crop' },
  ];

  const images: string[] = [
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1200&auto=format&fit=crop',
  ];

  const captions: string[] = [
    'Modern farmhouse with vaulted great room',
    'Minimalist bathroom design with natural light',
    'Hillside retreat • cedar + stone',
    'Lakeview estate — outdoor living',
    'Contemporary kitchen with custom cabinetry',
  ];

  const posts: FeedPost[] = [];
  for (let i = 0; i < pageSize; i++) {
    const idx = (page * pageSize + i) % users.length;
    const user = users[idx];
    const imageIdx = (page * pageSize + i) % images.length;
    const gallery = [images[imageIdx]];

    const sqft = [2000, 2400, 2800, 3200][Math.floor(Math.random() * 4)];
    const costPerSqft = [180, 220, 260][Math.floor(Math.random() * 3)];
    const buildCost = costPerSqft * sqft;

    posts.push({
      id: `${page}-${i}`,
      user,
      imageURL: images[imageIdx],
      gallery,
      caption: captions[imageIdx],
      liked: Math.random() > 0.5,
      likeCount: Math.floor(Math.random() * 100) + 20,
      saved: Math.random() > 0.5,
      timestamp: new Date(Date.now() - (page * pageSize + i) * 3600000),
      commentCount: Math.floor(Math.random() * 30) + 3,
      saveCount: Math.floor(Math.random() * 40) + 5,
      beds: [3, 4, 5][idx % 3],
      baths: [2.0, 2.5, 3.0][idx % 3],
      sqft,
      costPerSqft,
      buildCost,
    });
  }

  return posts;
}
