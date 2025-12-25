'use client';

/**
 * MODERN HOME FEED - Clean Instagram-Style Feed
 *
 * Features:
 * - Stories bar with horizontal scroll
 * - Feed posts with infinite scroll
 * - Trending communities and suggested builders sidebar
 * - Responsive design with clean aesthetics
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { logger, createLogContext } from '@/utils/logger';
import {
  Home,
  Search,
  BarChart2,
  Users,
  Bell,
  Settings,
  Menu,
  PlusCircle,
  LayoutGrid,
  ChevronsUpDown,
} from 'lucide-react';
import Link from 'next/link';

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
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 mb-4 animate-pulse">
            <span className="text-2xl font-bold text-white">A</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Dark Sidebar */}
      <Sidebar user={user} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#FAFAFA]">
        {/* Top Header */}
        <Header />

        {/* Feed Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="flex max-w-7xl mx-auto">
            {/* Center Feed */}
            <div className="flex-1 px-4 lg:px-0 lg:max-w-2xl lg:mx-auto py-6">
          {/* Stories Bar */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 overflow-x-auto no-scrollbar mb-6">
            <div className="flex gap-6 min-w-max px-2">
              {sampleStories.map((story) => (
                <div key={story.id} className="flex flex-col items-center gap-2 cursor-pointer group">
                  <div className={`relative p-[3px] rounded-2xl ${story.id === '1' ? 'bg-gradient-to-tr from-gray-200 to-gray-300' : 'bg-gradient-to-tr from-amber-400 to-orange-500'} transition-all`}>
                    {story.id === '1' ? (
                      <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-200">
                        <svg className="h-6 w-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                    ) : story.avatarURL ? (
                      <img
                        src={story.avatarURL}
                        alt={story.name}
                        className="w-16 h-16 rounded-xl object-cover bg-white"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-200"></div>
                    )}
                  </div>
                  <span className="text-xs font-medium text-gray-600 max-w-[72px] truncate">{story.name}</span>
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
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500"></div>
              </div>
            )}

            <div ref={observerTarget} className="h-4" />
          </div>
        </div>

        {/* Right Sidebar - Trending & Suggestions (Desktop only) */}
        <aside className="hidden xl:block xl:w-80 flex-shrink-0 pr-6">
          <div className="sticky top-24 space-y-6">

            {/* Trending Communities */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-gray-900">Trending Communities</h3>
                <svg className="h-4 w-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>

              <div className="space-y-4">
                {trendingCommunities.map((community, idx) => (
                  <div key={community.id} className="group cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                          <img src={community.image} alt="" className="h-full w-full object-cover" />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 group-hover:text-amber-500 transition-colors">{community.name}</h4>
                          <p className="text-xs text-gray-500">{community.location}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${community.growth.startsWith('+') ? 'text-emerald-600 bg-emerald-50' : 'text-gray-500 bg-gray-50'}`}>
                        {community.growth}
                      </span>
                    </div>
                    {community.metric && (
                      <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <p className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">{community.metric.label}</p>
                            <p className="text-sm font-semibold text-gray-800">{community.metric.value}</p>
                          </div>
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

              <button className="w-full mt-4 py-2 text-sm text-amber-500 font-medium hover:text-amber-600 transition flex items-center justify-center gap-1">
                View full analysis
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Suggested Builders */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="text-base font-semibold text-gray-900 mb-4">Suggested Builders</h3>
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
                    <button className="text-amber-500 hover:bg-amber-50 p-1.5 rounded-full transition">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap gap-x-3 gap-y-1 px-2">
              <a href="#" className="text-xs text-gray-400 hover:underline">Privacy</a>
              <a href="#" className="text-xs text-gray-400 hover:underline">Terms</a>
              <a href="#" className="text-xs text-gray-400 hover:underline">Advertising</a>
              <span className="text-xs text-gray-300">Artitec © 2024</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  </div>

      {/* Comments Modal */}
      {showingCommentsFor && (
        <CommentsModal
          post={posts.find(p => p.id === showingCommentsFor)!}
          onClose={() => setShowingCommentsFor(null)}
        />
      )}
    </div>
  );
}

// MARK: - Sidebar Component
function Sidebar({ user }: { user: any }) {
  return (
    <aside className="w-64 bg-[#0F1117] text-gray-400 hidden lg:flex flex-col flex-shrink-0 z-20 border-r border-gray-800">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-gray-800/50">
        <Link href="/homefeed" className="flex items-center gap-2.5 text-white">
          <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-black shadow-lg shadow-amber-500/20">
            <LayoutGrid size={18} />
          </div>
          <span className="text-lg font-bold tracking-tight">Artitec</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-0.5 overflow-y-auto custom-scrollbar">
        <div className="mb-6 px-3">
          <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest mb-3 pl-2">
            Platform
          </p>
          <NavLink href="/homefeed" icon={<Home size={18} />} active>
            Home Feed
          </NavLink>
          <NavLink href="/explore" icon={<Search size={18} />}>
            Explore
          </NavLink>
          <NavLink href="/activity" icon={<BarChart2 size={18} />}>
            Activity
          </NavLink>
        </div>

        <div className="mb-6 px-3">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-widest pl-2">
              Communities
            </p>
            <button className="text-gray-500 hover:text-amber-500 transition-colors">
              <PlusCircle size={14} />
            </button>
          </div>
          <NavLink
            href="/homefeed/profiles/community/CMY-1"
            icon={<Users size={18} />}
          >
            The Highlands
          </NavLink>
          <NavLink
            href="/homefeed/profiles/community/CMY-2"
            icon={<Users size={18} />}
          >
            Oak Valley
          </NavLink>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-500 hover:text-white hover:bg-white/5 rounded-md transition-all group mt-2">
            <span className="text-xs">View all communities</span>
          </button>
        </div>
      </nav>

      {/* Profile Section */}
      <div className="p-4 border-t border-gray-800/50">
        <button className="flex items-center gap-3 w-full p-2 rounded-md hover:bg-white/5 transition-colors text-left group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-black font-semibold text-xs shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
            {user?.full_name
              ? user.full_name
                  .split(' ')
                  .map((n: string) => n[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2)
              : 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {user?.full_name || 'User'}
            </p>
            <p className="text-xs text-gray-500 truncate">{user?.email || 'user@artitec.io'}</p>
          </div>
          <ChevronsUpDown size={14} className="text-gray-500" />
        </button>
      </div>
    </aside>
  );
}

// MARK: - Header Component
function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
      {/* Left */}
      <div className="flex items-center gap-4 flex-1">
        <h1 className="text-xl font-bold text-slate-900 hidden sm:block">Home Feed</h1>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-md">
          <Menu size={20} />
        </button>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="hidden sm:flex relative group">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-300 w-48 transition-all focus:w-64 placeholder:text-gray-400 text-slate-700"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            <span className="text-[10px] text-gray-400 border border-gray-200 rounded px-1.5 py-0.5">
              ⌘K
            </span>
          </div>
        </div>

        <div className="h-5 w-px bg-gray-200 mx-1 hidden sm:block" />

        {/* Notifications */}
        <button className="text-gray-400 hover:text-slate-900 transition-colors relative p-1.5 hover:bg-gray-100 rounded-md">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        {/* Settings */}
        <button className="text-gray-400 hover:text-slate-900 transition-colors p-1.5 hover:bg-gray-100 rounded-md">
          <Settings size={18} />
        </button>
      </div>
    </header>
  );
}

// MARK: - NavLink Component
function NavLink({
  href,
  icon,
  children,
  active = false,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  active?: boolean;
}) {
  const isActive = active;

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-all group ${
        isActive
          ? 'text-white bg-white/10 shadow-sm border border-white/5'
          : 'hover:text-white hover:bg-white/5'
      }`}
    >
      <span className={isActive ? 'text-amber-500' : 'group-hover:text-white transition-colors'}>
        {icon}
      </span>
      {children}
    </Link>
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
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {post.user.avatarURL ? (
            <img
              src={post.user.avatarURL}
              alt={post.user.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-100"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {post.user.name[0]}
              </span>
            </div>
          )}
          <div>
            <h3 className="text-sm font-semibold text-gray-900">{post.user.name}</h3>
            <p className="text-xs text-gray-500">{post.user.subtitle}</p>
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
      <div className="relative w-full aspect-[4/3] group bg-gray-100">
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

            {/* Image Counter */}
            {images.length > 1 && (
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                {currentImageIndex + 1} / {images.length}
              </div>
            )}

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
              <div className="space-y-1 mb-3">
                <h2 className="text-white text-lg font-semibold">{post.user.name}</h2>
                <p className="text-gray-200 text-sm">{post.user.subtitle}</p>
              </div>

              {/* Stats Row */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white text-sm font-medium">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span>{post.beds} bed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>{post.baths} bath</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  <span>{post.sqft.toLocaleString()} sqft</span>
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
          <div className="flex items-center gap-5">
            <button onClick={onLike} className="flex items-center gap-2 group transition-transform hover:scale-105">
              <svg className={`w-6 h-6 transition-colors ${post.liked ? 'text-red-500 fill-red-500' : 'text-gray-700 hover:text-red-500'}`} fill={post.liked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="text-sm font-semibold text-gray-700">{post.likeCount}</span>
            </button>
            <button onClick={onComment} className="flex items-center gap-2 group transition-transform hover:scale-105">
              <svg className="w-6 h-6 text-gray-700 hover:text-amber-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="text-sm font-semibold text-gray-700">{post.commentCount}</span>
            </button>
            <button onClick={onSave} className="flex items-center gap-2 group transition-transform hover:scale-105">
              <svg className={`w-6 h-6 transition-colors ${post.saved ? 'text-amber-500 fill-amber-500' : 'text-gray-700 hover:text-amber-500'}`} fill={post.saved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
              <span className="text-sm font-semibold text-gray-700">{post.saveCount}</span>
            </button>
          </div>
          <button className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-1.5 rounded-lg flex items-center gap-2 transition-colors shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            <span className="text-sm font-medium">Share</span>
          </button>
        </div>

        {/* Caption */}
        <div className="space-y-1">
          <p className="text-sm text-gray-800 leading-relaxed">{post.caption}</p>
          <p className="text-xs text-gray-400">{formatRelativeTime(post.timestamp)}</p>
        </div>
      </div>
    </article>
  );
}

// MARK: - Comments Modal
function CommentsModal({ post, onClose }: { post: FeedPost; onClose: () => void }) {
  const [comment, setComment] = useState('');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[85vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Comments</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex-shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-sm font-semibold text-gray-900">User {i + 1}</span>
                  <span className="text-xs text-gray-400">{i + 1}h</span>
                </div>
                <p className="text-sm text-gray-700">Great project! Love the design and attention to detail.</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="flex gap-2">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white text-sm"
            />
            <button
              onClick={() => setComment('')}
              className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!comment.trim()}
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
  { id: '1', name: 'Your Story', avatarURL: '' },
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
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  return `${weeks}w ago`;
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
