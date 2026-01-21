'use client';

/**
 * ARTITEC HOME FEED - Responsive Design
 *
 * Desktop (lg+): Sidebar + feed with right sidebar recommendations
 * Mobile (<lg): Mobile container with bottom nav
 */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { logger, createLogContext } from '@/utils/logger';
import { DynamicSideNav } from '@/components/DynamicSideNav';
import ArtitecHeader from '@/components/ArtitecHeader';
import MobileBottomNav from '@/components/MobileBottomNav';
import { getCommunityById } from '@/data/communities';
import { useQuery } from '@tanstack/react-query';
import { buildersService } from '@/services/api/builders.service';
import {
  Menu,
  Bell,
  Search,
  Command,
  Plus,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  Camera,
  X,
  Upload,
  Image as ImageIcon,
  Video,
  FlipHorizontal,
  Zap,
  CheckCircle2,
  ChevronRight,
  ImagePlus,
  ZapOff,
  Music,
  Timer,
  Sparkles,
  RefreshCcw,
  ChevronDown,
  Maximize2,
  Layers
} from 'lucide-react';
import Image from 'next/image';

// Types
interface FeedUser {
  id: string;
  name: string;
  subtitle: string;
  avatarURL?: string;
  verified?: boolean;
}

interface FeedPost {
  id: string;
  user: FeedUser;
  imageURL?: string;
  caption: string;
  liked: boolean;
  likeCount: number;
  saved: boolean;
  timestamp: Date;
  commentCount: number;
  label?: string;
  type?: 'post' | 'home-plan' | 'inspiration';
  homeDetails?: {
    beds: number;
    baths: number;
    sqft: number;
    price?: string;
  };
  comments?: {
    user: FeedUser;
    text: string;
    timestamp: Date;
  }[];
}

interface Builder {
  id: string;
  name: string;
  avatar: string;
  location: string;
  projectCount: number;
  verified: boolean;
}

interface Community {
  id: string;
  name: string;
  location: string;
  image: string;
  members: number;
  trending: boolean;
}

interface RecommendedUser {
  id: string;
  name: string;
  avatar: string;
  role: string;
  mutualConnections: number;
  isHomeowner?: boolean;
  community?: string;
}

interface Story {
  id: string;
  name: string;
  avatarURL?: string;
  seen?: boolean;
}

interface BuilderLocation {
  id: string;
  name: string;
  location: string;
  avatar?: string;
}

export default function ModernHomeFeed() {
  const { user, loading, logout } = useAuth();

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
  const router = useRouter();
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Create flow modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCameraScreen, setShowCameraScreen] = useState(false);
  const [showGalleryScreen, setShowGalleryScreen] = useState(false);

  const observerTarget = useRef<HTMLDivElement>(null);

  const pageSize = 5;

  // Close modals with ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showCameraScreen) setShowCameraScreen(false);
        else if (showGalleryScreen) setShowGalleryScreen(false);
        else if (showCreateModal) setShowCreateModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showCameraScreen, showGalleryScreen, showCreateModal]);

  useEffect(() => {
    const context = createLogContext('ModernHomeFeed', {
      userId: user?.id,
      userRole: user?.role,
    });

    if (!loading && !user) {
      logger.warn('Unauthorized access to homefeed', context);
      router.push('/login');
    } else if (!loading && user) {
      logger.info('Modern homefeed loaded', context);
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
    }, 600);
  }, [isLoading, page]);

  // Infinite scroll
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
      <div className="flex-1 flex items-center justify-center min-h-screen bg-white dark:bg-black">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-brand-400 to-brand-500 mb-4 animate-pulse">
            <span className="text-2xl font-bold text-brand-950">A</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* DESKTOP LAYOUT (lg and above) */}
      <div className="hidden lg:flex h-screen overflow-hidden bg-white dark:bg-black">
        {/* Sidebar */}
        <DynamicSideNav
          user={user}
          activePage="homefeed"
          context="platform"
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          onLogout={logout}
          builderLocations={builderLocations}
          communities={managedCommunities}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 bg-gray-50 dark:bg-zinc-950">
          {/* Header */}
          <ArtitecHeader settingsHref="/settings/account" showSearch={false}>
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

              {/* Home Feed text - grows when sidebar expands */}
              <div
                className={`font-franklin leading-tight transition-all duration-300 ease-in-out ${
                  sidebarCollapsed
                    ? 'text-xs text-gray-500 dark:text-zinc-400 font-medium'
                    : 'text-xl font-bold text-black dark:text-white tracking-tight'
                }`}
              >
                Home Feed
              </div>
            </div>
          </ArtitecHeader>

          {/* Feed Content */}
          <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-zinc-950">
            <div className="flex max-w-7xl mx-auto justify-center">
              {/* Main Feed */}
              <div className="w-full px-4 py-6 max-w-2xl">
              {/* Stories Section */}
              <div className="mb-6">
                <div className="flex gap-4 overflow-x-auto hide-scrollbar snap-x pb-2">
                  {/* Add Story */}
                  <div onClick={() => {
                    setShowCreateModal(true);
                  }} className="flex flex-col items-center gap-2 snap-start shrink-0 group cursor-pointer">
                    <div className="w-[72px] h-[72px] bg-gray-200 dark:bg-zinc-800 rounded-2xl relative flex items-center justify-center p-[2px]">
                      <div className="w-full h-full bg-gray-50 dark:bg-zinc-900 rounded-[14px] flex items-center justify-center border border-dashed border-gray-300 dark:border-zinc-700 group-hover:border-gray-400 dark:group-hover:border-zinc-600 transition-colors">
                        <Plus className="w-6 h-6 text-gray-400 dark:text-zinc-500" />
                      </div>
                      <div className="absolute bottom-0 right-0 w-6 h-6 bg-brand-400 rounded-full flex items-center justify-center shadow-lg border-2 border-white dark:border-zinc-950">
                        <Plus className="w-3.5 h-3.5 text-brand-950" strokeWidth={3} />
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-gray-600 dark:text-zinc-400">Your Story</span>
                  </div>

                  {/* Stories */}
                  {sampleStories.map((story) => (
                    <div key={story.id} className="flex flex-col items-center gap-2 snap-start shrink-0 cursor-pointer">
                      <div className={`w-[72px] h-[72px] ${story.seen ? 'story-ring-gray' : 'story-ring'} p-[2px]`}>
                        <div className="w-full h-full rounded-[14px] overflow-hidden relative">
                          {story.avatarURL && (
                            <Image
                              src={story.avatarURL}
                              alt={story.name}
                              width={72}
                              height={72}
                              className={`w-full h-full object-cover ${story.seen ? 'grayscale' : ''}`}
                            />
                          )}
                          {!story.seen && <div className="absolute inset-0 bg-black/10"></div>}
                        </div>
                      </div>
                      <span className={`text-[11px] font-medium ${story.seen ? 'text-gray-400 dark:text-zinc-500' : 'text-gray-700 dark:text-zinc-300'}`}>{story.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feed Posts */}
              <div className="space-y-6">
                {posts.map((post, idx) => (
                  <FeedCard
                    key={post.id}
                    post={post}
                    idx={idx}
                    onLike={() => toggleLike(post.id)}
                    onSave={() => toggleSave(post.id)}
                  />
                ))}
              </div>

              {isLoading && (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-400"></div>
                </div>
              )}

              <div ref={observerTarget} className="h-4" />
            </div>

            {/* Right Sidebar - Recommendations */}
            <aside className="hidden xl:block w-96 pl-6 pr-6 py-6 flex-shrink-0">
              <div className="sticky top-6 space-y-6 overflow-y-auto max-h-[calc(100vh-6rem)] custom-scrollbar pr-2">
                {/* Featured Builders */}
                <div className="bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
                  <div className="p-5 border-b border-gray-100 dark:border-zinc-800">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white">Featured Builders</h3>
                      <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-medium">Artitec Sponsored</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-zinc-400">Top-rated professionals</p>
                  </div>

                  <div className="p-5 space-y-5">
                    {featuredBuilders.map((builder) => (
                      <div key={builder.id} className="flex items-start justify-between group">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <div className="w-11 h-11 rounded-lg bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                            <div className="w-full h-full rounded-lg overflow-hidden bg-white">
                              <Image src={builder.avatar} alt={builder.name} width={44} height={44} className="w-full h-full object-cover" />
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">{builder.name}</h4>
                              {builder.verified && (
                                <svg className="w-3.5 h-3.5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 dark:text-zinc-400 mb-1">{builder.location}</p>
                            <p className="text-xs text-gray-400 dark:text-zinc-500">{builder.projectCount} projects completed</p>
                          </div>
                        </div>
                        <button className="px-3 py-1.5 text-xs font-medium bg-gray-900 dark:bg-white text-white dark:text-black rounded-md hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors flex-shrink-0 ml-3">
                          Follow
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trending Communities */}
                <div className="bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
                  <div className="p-5 border-b border-gray-100 dark:border-zinc-800">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white">Trending Communities</h3>
                      <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-medium">Artitec Sponsored</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-zinc-400">Active this week</p>
                  </div>

                  <div className="p-5 space-y-4">
                    {trendingCommunities.map((community) => (
                      <div key={community.id} className="group cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-zinc-800">
                            <Image src={community.image} alt={community.name} width={48} height={48} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate group-hover:text-gray-700 dark:group-hover:text-zinc-200 transition-colors">{community.name}</h4>
                              {community.trending && (
                                <span className="px-1.5 py-0.5 bg-gray-900 dark:bg-white text-white dark:text-black text-[9px] font-bold rounded uppercase tracking-wide flex-shrink-0">
                                  Hot
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 dark:text-zinc-400">{community.location}</p>
                            <p className="text-xs text-gray-400 dark:text-zinc-500">{community.members.toLocaleString()} members</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended People */}
                <div className="bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-zinc-800 overflow-hidden">
                  <div className="p-5 border-b border-gray-100 dark:border-zinc-800">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1">People to Follow</h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400">Suggested for you</p>
                  </div>

                  <div className="p-5 space-y-4">
                    {recommendedPeople.map((person) => (
                      <div key={person.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                            <div className="w-full h-full rounded-full overflow-hidden bg-white">
                              <Image src={person.avatar} alt={person.name} width={40} height={40} className="w-full h-full object-cover" />
                            </div>
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">{person.name}</h4>
                              {person.isHomeowner && (
                                <span className="px-1.5 py-0.5 bg-slate-100 text-slate-700 text-[9px] font-semibold rounded uppercase tracking-wide flex-shrink-0">
                                  Homeowner
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 dark:text-zinc-400 truncate">{person.role}</p>
                            {person.community && (
                              <p className="text-xs text-gray-400 dark:text-zinc-500 truncate">Lives in {person.community}</p>
                            )}
                            {person.mutualConnections > 0 && (
                              <p className="text-xs text-gray-400 dark:text-zinc-500">{person.mutualConnections} mutual</p>
                            )}
                          </div>
                        </div>
                        <button className="px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-black bg-gray-100 dark:bg-white rounded-md hover:bg-gray-200 dark:hover:bg-gray-100 transition-colors flex-shrink-0 ml-3">
                          Follow
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Links */}
                <div className="text-xs text-gray-400 dark:text-zinc-500 space-y-2">
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    <a href="#" className="hover:text-gray-600 dark:hover:text-zinc-300">About</a>
                    <a href="#" className="hover:text-gray-600 dark:hover:text-zinc-300">Help</a>
                    <a href="#" className="hover:text-gray-600 dark:hover:text-zinc-300">Privacy</a>
                    <a href="#" className="hover:text-gray-600 dark:hover:text-zinc-300">Terms</a>
                  </div>
                  <p className="text-gray-400 dark:text-zinc-500">© 2024 Artitec. All rights reserved.</p>
                </div>
              </div>
            </aside>
          </div>
          </main>
        </div>
      </div>

      {/* MOBILE LAYOUT (below lg) */}
      <div className="lg:hidden flex flex-col h-screen overflow-hidden bg-white dark:bg-black">
        {/* Header */}
        <ArtitecHeader settingsHref="/settings/account" showSearch={false}>
          <div className="flex flex-col gap-0.5 overflow-hidden">
            <div className="font-franklin text-xl font-bold text-black dark:text-white tracking-tight leading-tight">
              Home Feed
            </div>
          </div>
        </ArtitecHeader>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative bg-gray-50 dark:bg-zinc-950 pb-24 scroll-smooth">
          {/* Stories Section */}
          <div className="pt-6 pb-4 px-5">
            <div className="flex gap-4 overflow-x-auto hide-scrollbar snap-x pb-2">
              {/* Add Story */}
              <div onClick={() => {
                setShowCreateModal(true);
              }} className="flex flex-col items-center gap-2 snap-start shrink-0 group cursor-pointer">
                <div className="w-[72px] h-[72px] bg-gray-200 dark:bg-zinc-800 rounded-2xl relative flex items-center justify-center p-[2px]">
                  <div className="w-full h-full bg-gray-50 dark:bg-zinc-900 rounded-[14px] flex items-center justify-center border border-dashed border-gray-300 dark:border-zinc-700 group-hover:border-gray-400 dark:group-hover:border-zinc-600 transition-colors">
                    <Plus className="w-6 h-6 text-gray-400 dark:text-zinc-500" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 bg-brand-400 rounded-full flex items-center justify-center shadow-lg border-2 border-white dark:border-zinc-950">
                    <Plus className="w-3.5 h-3.5 text-brand-950" strokeWidth={3} />
                  </div>
                </div>
                <span className="text-[11px] font-medium text-gray-600 dark:text-zinc-400">Your Story</span>
              </div>

              {/* Stories */}
              {sampleStories.map((story) => (
                <div key={story.id} className="flex flex-col items-center gap-2 snap-start shrink-0 cursor-pointer">
                  <div className={`w-[72px] h-[72px] ${story.seen ? 'story-ring-gray' : 'story-ring'} p-[2px]`}>
                    <div className="w-full h-full rounded-[14px] overflow-hidden relative">
                      {story.avatarURL && (
                        <Image
                          src={story.avatarURL}
                          alt={story.name}
                          width={72}
                          height={72}
                          className={`w-full h-full object-cover ${story.seen ? 'grayscale' : ''}`}
                        />
                      )}
                      {!story.seen && <div className="absolute inset-0 bg-black/10"></div>}
                    </div>
                  </div>
                  <span className={`text-[11px] font-medium ${story.seen ? 'text-gray-400 dark:text-zinc-500' : 'text-gray-700 dark:text-zinc-300'}`}>{story.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Feed Section */}
          <div className="px-5 py-6">
            <div className="space-y-6">
              {posts.map((post, idx) => (
                <FeedCard
                  key={post.id}
                  post={post}
                  idx={idx}
                  onLike={() => toggleLike(post.id)}
                  onSave={() => toggleSave(post.id)}
                />
              ))}
            </div>

            {isLoading && (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 h-8 border-b-2 border-brand-400"></div>
              </div>
            )}

            <div ref={observerTarget} className="h-4" />
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <MobileBottomNav user={user} />
      </div>

      {/* CREATE MODAL OVERLAY (Menu) */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[60] bg-zinc-950/95 backdrop-blur-xl flex flex-col transition-all duration-300">
          <div className="flex justify-end p-6 pt-12">
            <button
              onClick={() => setShowCreateModal(false)}
              className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>

          <div className="flex-1 flex flex-col px-6 pb-20 justify-center">
            <h2 className="text-3xl font-serif italic text-white mb-2 text-center">Create Reel</h2>
            <p className="text-xs text-zinc-500 text-center mb-10">Share your moments with the world.</p>

            <div className="space-y-4">
              {/* Camera Option Trigger */}
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setShowCameraScreen(true);
                }}
                className="w-full h-24 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-between px-6 group hover:bg-zinc-800 transition-all hover:border-zinc-600 hover:shadow-lg relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-black border border-zinc-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Camera className="w-6 h-6 text-amber-500" strokeWidth={2} />
                  </div>
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="text-sm font-semibold text-white">Record Video</span>
                    <span className="text-[10px] text-zinc-500">Open Camera</span>
                  </div>
                </div>
                <ChevronRight className="text-zinc-600 group-hover:text-white transition-colors" strokeWidth={2} />
              </button>

              {/* Upload Option Trigger */}
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setShowGalleryScreen(true);
                }}
                className="w-full h-24 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-between px-6 group hover:bg-zinc-800 transition-all hover:border-zinc-600 hover:shadow-lg relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-black border border-zinc-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ImagePlus className="w-6 h-6 text-blue-400" strokeWidth={2} />
                  </div>
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="text-sm font-semibold text-white">Upload Media</span>
                    <span className="text-[10px] text-zinc-500">Select from Gallery</span>
                  </div>
                </div>
                <ChevronRight className="text-zinc-600 group-hover:text-white transition-colors" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CAMERA SCREEN */}
      {showCameraScreen && (
        <div className="fixed inset-0 z-[70] bg-black flex flex-col">
          {/* Camera Viewfinder */}
          <div className="relative flex-1 bg-zinc-900 overflow-hidden rounded-b-3xl">
            {/* Simulating Camera Feed */}
            <Image
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop"
              alt="Camera feed"
              fill
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]"></div>

            {/* Top Camera Controls */}
            <div className="absolute top-0 w-full pt-12 px-6 flex justify-between items-center z-10">
              <button
                onClick={() => setShowCameraScreen(false)}
                className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white border border-white/10"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
              <div className="px-3 py-1 rounded-full bg-red-500/20 backdrop-blur-md border border-red-500/30 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                <span className="text-[10px] font-semibold text-white tracking-widest">REC</span>
              </div>
              <button className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white border border-white/10">
                <ZapOff className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            {/* Grid Lines (Subtle) */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <div className="w-full h-1/3 border-b border-white"></div>
              <div className="w-full h-1/3 border-b border-white top-1/3 absolute"></div>
              <div className="h-full w-1/3 border-r border-white absolute top-0 left-0"></div>
              <div className="h-full w-1/3 border-r border-white absolute top-0 right-1/3"></div>
            </div>

            {/* Side Tools */}
            <div className="absolute right-4 top-1/3 flex flex-col gap-4">
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white group-hover:bg-amber-500 transition-colors">
                  <Music className="w-4 h-4" strokeWidth={2} />
                </div>
                <span className="text-[9px] font-medium text-white shadow-black drop-shadow-md">Sound</span>
              </button>
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white group-hover:bg-amber-500 transition-colors">
                  <Timer className="w-4 h-4" strokeWidth={2} />
                </div>
                <span className="text-[9px] font-medium text-white shadow-black drop-shadow-md">Timer</span>
              </button>
              <button className="flex flex-col items-center gap-1 group">
                <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white group-hover:bg-amber-500 transition-colors">
                  <Sparkles className="w-4 h-4" strokeWidth={2} />
                </div>
                <span className="text-[9px] font-medium text-white shadow-black drop-shadow-md">Filters</span>
              </button>
            </div>
          </div>

          {/* Bottom Camera Controls */}
          <div className="h-32 bg-black px-8 pb-4 pt-6 flex items-center justify-between">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 overflow-hidden relative cursor-pointer group">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
                alt="Gallery"
                fill
                className="object-cover opacity-60 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Shutter Button */}
            <button className="w-20 h-20 rounded-full border-4 border-white/20 flex items-center justify-center relative group active:scale-95 transition-transform">
              <div className="w-16 h-16 rounded-full bg-white group-hover:bg-amber-500 transition-colors duration-300"></div>
            </button>

            <button className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800">
              <RefreshCcw className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      )}

      {/* GALLERY / UPLOAD SCREEN */}
      {showGalleryScreen && (
        <div className="fixed inset-0 z-[70] bg-zinc-950 flex flex-col">
          {/* Header */}
          <div className="pt-12 pb-4 px-6 flex items-center justify-between bg-zinc-950 z-20">
            <button
              onClick={() => setShowGalleryScreen(false)}
              className="text-zinc-400 hover:text-white flex items-center gap-1"
            >
              <X className="w-5 h-5" strokeWidth={2} />
              <span className="text-sm font-medium">Cancel</span>
            </button>
            <div className="flex items-center gap-1 cursor-pointer">
              <span className="text-sm font-bold text-white">Recents</span>
              <ChevronDown className="text-zinc-500 w-3 h-3" strokeWidth={2} />
            </div>
            <button className="text-amber-500 hover:text-amber-400 text-sm font-semibold">Next</button>
          </div>

          {/* Selected Image Preview Area */}
          <div className="w-full aspect-square bg-zinc-900 relative border-y border-zinc-900">
            <Image
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop"
              alt="Selected image"
              fill
              className="object-cover"
            />
            <button className="absolute bottom-4 left-4 w-8 h-8 rounded-full bg-black/60 backdrop-blur flex items-center justify-center text-white border border-white/10">
              <Maximize2 className="w-4 h-4" strokeWidth={2} />
            </button>
            <button className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-black/60 backdrop-blur flex items-center justify-center text-white border border-white/10">
              <Layers className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          {/* Scrollable Grid */}
          <div className="flex-1 overflow-y-auto bg-zinc-950">
            <div className="grid grid-cols-4 gap-0.5 pb-20">
              {/* Photo Items */}
              <div className="aspect-square bg-zinc-900 relative group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                <Image
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 border-2 border-amber-500 z-10 pointer-events-none"></div>
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1520697830682-bbb6e85e2b0b?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1534120247760-c44c3e4a62f1?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
                <Video className="absolute top-1 right-1 text-white w-3 h-3" strokeWidth={2} />
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-square bg-zinc-900 cursor-pointer hover:opacity-80 relative">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
                  alt="Gallery item"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Feed Card Component (shared between desktop and mobile)
function FeedCard({ post, idx, onLike, onSave }: {
  post: FeedPost;
  idx: number;
  onLike: () => void;
  onSave: () => void;
}) {
  return (
    <article
      className="bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-3xl overflow-hidden animate-slide-up shadow-sm hover:shadow-md transition-shadow"
      style={{ animationDelay: `${idx * 0.1}s` }}
    >
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px]">
            {post.user.avatarURL ? (
              <Image
                src={post.user.avatarURL}
                alt={post.user.name}
                width={40}
                height={40}
                className="w-full h-full rounded-full object-cover border-2 border-white dark:border-zinc-900"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center text-gray-700 dark:text-zinc-200 text-sm font-semibold border-2 border-white dark:border-zinc-900">
                {post.user.name[0]}
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{post.user.name}</h3>
              {post.user.verified && (
                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <p className="text-[11px] text-gray-500 dark:text-zinc-400 flex items-center gap-1">
              <span>{post.user.subtitle}</span> • <span className="text-gray-400 dark:text-zinc-500">{formatRelativeTime(post.timestamp)}</span>
            </p>
          </div>
        </div>
        <button className="text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300 transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Post Image */}
      <div className="relative w-full aspect-[4/3] bg-gray-100 dark:bg-zinc-900">
        {post.imageURL && (
          <Image
            src={post.imageURL}
            alt={post.caption}
            fill
            className="object-cover"
          />
        )}

        {/* Overlay Gradient with Property Details */}
        {post.type === 'home-plan' && post.homeDetails && (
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
                <span>{post.homeDetails.beds} bed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>{post.homeDetails.baths} bath</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                <span>{post.homeDetails.sqft.toLocaleString()} sqft</span>
              </div>
              {post.homeDetails.price && (
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-brand-400 font-bold">{post.homeDetails.price}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Label Badge for other post types */}
        {post.label && post.type !== 'home-plan' && (
          <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-gray-200 dark:border-zinc-800 shadow-lg">
            <div className="w-4 h-4 rounded-full bg-brand-400 flex items-center justify-center">
              <span className="text-[8px] font-bold text-brand-950">A</span>
            </div>
            <span className="text-[10px] font-medium text-gray-900 dark:text-white tracking-wide">{post.label}</span>
          </div>
        )}
      </div>

      {/* Caption */}
      {post.caption && (
        <div className="px-4 py-2">
          <p className="text-sm text-gray-800 dark:text-zinc-200">
            <span className="font-semibold">{post.user.name}</span>{' '}
            {post.caption}
          </p>
        </div>
      )}

      {/* First Comment */}
      {post.comments && post.comments.length > 0 && (
        <div className="px-4 pb-2">
          <p className="text-sm text-gray-700 dark:text-zinc-300">
            <span className="font-semibold">{post.comments[0].user.name}</span>{' '}
            {post.comments[0].text}
          </p>
          {post.commentCount > 1 && (
            <button className="text-sm text-gray-400 dark:text-zinc-500 mt-1 hover:text-gray-600 dark:hover:text-zinc-300">
              View all {post.commentCount} comments
            </button>
          )}
        </div>
      )}

      {/* Action Bar */}
      <div className="px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <button
            onClick={onLike}
            className="flex items-center gap-1.5 group"
          >
            <Heart
              size={24}
              strokeWidth={1.5}
              className={`transition-colors ${post.liked ? 'text-red-500 fill-red-500' : 'text-gray-600 dark:text-zinc-400 group-hover:text-red-500'}`}
            />
            <span className="text-xs font-medium text-gray-600 dark:text-zinc-400 group-hover:text-gray-900 dark:group-hover:text-white">{post.likeCount}</span>
          </button>
          <button className="flex items-center gap-1.5 group">
            <MessageCircle size={24} strokeWidth={1.5} className="text-gray-600 dark:text-zinc-400 group-hover:text-brand-400 transition-colors" />
            <span className="text-xs font-medium text-gray-600 dark:text-zinc-400 group-hover:text-gray-900 dark:group-hover:text-white">{post.commentCount}</span>
          </button>
          <button className="flex items-center gap-1.5 group">
            <Send size={24} strokeWidth={1.5} className="text-gray-600 dark:text-zinc-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors" />
          </button>
        </div>
        <button
          onClick={onSave}
          className="text-gray-600 dark:text-zinc-400 hover:text-brand-400 transition-colors"
        >
          <Bookmark
            size={24}
            strokeWidth={1.5}
            className={post.saved ? 'fill-brand-400 text-brand-400' : ''}
          />
        </button>
      </div>
    </article>
  );
}

// Sample Data
const sampleStories: Story[] = [
  { id: '1', name: 'Arbor', avatarURL: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=200&auto=format&fit=crop', seen: false },
  { id: '2', name: 'Harmony', avatarURL: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=200&auto=format&fit=crop', seen: false },
  { id: '3', name: 'Summit', avatarURL: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=200&auto=format&fit=crop', seen: false },
  { id: '4', name: 'Monarch', avatarURL: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=200&auto=format&fit=crop', seen: true },
  { id: '5', name: 'Oakmont', avatarURL: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=200&auto=format&fit=crop', seen: false },
  { id: '6', name: 'Riverside', avatarURL: 'https://images.unsplash.com/photo-1599809275372-b4227ac52c65?q=80&w=200&auto=format&fit=crop', seen: false },
  { id: '7', name: 'Willow', avatarURL: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=200&auto=format&fit=crop', seen: false },
  { id: '8', name: 'Cedar', avatarURL: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=200&auto=format&fit=crop', seen: false },
  { id: '9', name: 'Maple', avatarURL: 'https://images.unsplash.com/photo-1600596542815-2a4d9f10134e?q=80&w=200&auto=format&fit=crop', seen: true },
  { id: '10', name: 'Pinnacle', avatarURL: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=200&auto=format&fit=crop', seen: false },
  { id: '11', name: 'Vista', avatarURL: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=200&auto=format&fit=crop', seen: false },
  { id: '12', name: 'Skyline', avatarURL: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=200&auto=format&fit=crop', seen: true },
];

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}

// Sample Data
const featuredBuilders: Builder[] = [
  { id: '1', name: 'Summit Homes', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80', location: 'Austin, TX', projectCount: 127, verified: true },
  { id: '2', name: 'Arbor Construction', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', location: 'Denver, CO', projectCount: 93, verified: true },
  { id: '3', name: 'Monarch Builders', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', location: 'Seattle, WA', projectCount: 156, verified: true },
];

const trendingCommunities: Community[] = [
  { id: '1', name: 'Willow Creek Estates', location: 'Austin, TX', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&q=80', members: 2847, trending: true },
  { id: '2', name: 'Highland Park', location: 'Denver, CO', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=200&q=80', members: 1923, trending: true },
  { id: '3', name: 'Oakmont Village', location: 'Seattle, WA', image: 'https://images.unsplash.com/photo-1599809275372-b4227ac52c65?w=200&q=80', members: 1456, trending: false },
];

const recommendedPeople: RecommendedUser[] = [
  { id: '1', name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', role: 'Interior Designer', mutualConnections: 12, isHomeowner: false },
  { id: '2', name: 'Emily Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', role: 'Design Enthusiast', mutualConnections: 8, isHomeowner: true, community: 'Willow Creek Estates' },
  { id: '3', name: 'David Park', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', role: 'New Homeowner', mutualConnections: 5, isHomeowner: true, community: 'Highland Park' },
];

function generateSamplePosts(page: number, pageSize: number): FeedPost[] {
  const users: FeedUser[] = [
    { id: '1', name: 'Arbor Construction', subtitle: 'Custom Home Builder', avatarURL: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100&h=100', verified: true },
    { id: '2', name: 'Sarah Jenkins', subtitle: 'Interior Designer', avatarURL: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100&h=100', verified: false },
    { id: '3', name: 'Harmony Builders', subtitle: 'Seattle, WA', avatarURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100', verified: true },
    { id: '4', name: 'Summit Homes', subtitle: 'Award-Winning Builder', avatarURL: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100', verified: true },
    { id: '5', name: 'Emma Anderson', subtitle: 'Homeowner & Design Enthusiast', avatarURL: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100', verified: false },
  ];

  const postTemplates = [
    {
      type: 'home-plan' as const,
      imageURL: 'https://images.unsplash.com/photo-1600596542815-2a4d9f10134e?q=80&w=800&auto=format&fit=crop',
      caption: 'New modern farmhouse design now available! Features open floor plan with vaulted ceilings and chef\'s kitchen. 📐✨',
      label: 'New Home Plan',
      homeDetails: { beds: 4, baths: 3.5, sqft: 3200, price: 'From $585k' },
    },
    {
      type: 'inspiration' as const,
      imageURL: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop',
      caption: 'Sunday morning light hitting just right ☀️ There\'s something magical about a well-designed space that brings nature indoors.',
      label: 'Design Inspiration',
    },
    {
      type: 'home-plan' as const,
      imageURL: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop',
      caption: 'Luxury coastal home with panoramic ocean views. Every detail crafted to perfection. 🌊',
      label: 'Luxury Collection',
      homeDetails: { beds: 5, baths: 4, sqft: 4800, price: 'From $1.2M' },
    },
    {
      type: 'post' as const,
      imageURL: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
      caption: 'Just completed this stunning kitchen remodel! The white oak cabinets paired with marble countertops create the perfect balance of warmth and elegance. 🤍',
      label: 'Before & After',
    },
    {
      type: 'inspiration' as const,
      imageURL: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop',
      caption: 'Minimalist architecture meets maximum comfort. This is what we call thoughtful design. Less is more. 🏡',
    },
    {
      type: 'home-plan' as const,
      imageURL: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop',
      caption: 'Introducing our most popular floor plan - The Evergreen. Perfect for growing families! 🌲',
      label: 'Popular Plan',
      homeDetails: { beds: 3, baths: 2.5, sqft: 2400, price: 'From $425k' },
    },
    {
      type: 'post' as const,
      imageURL: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop',
      caption: 'Outdoor living spaces are becoming a must-have. This covered patio extends the living area and creates the perfect entertaining spot! 🍃',
    },
    {
      type: 'inspiration' as const,
      imageURL: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=800&auto=format&fit=crop',
      caption: 'The power of good lighting design cannot be overstated. These pendant lights transform the entire space. ✨💡',
      label: 'Lighting Goals',
    },
  ];

  const sampleComments = [
    "Love this design! 😍",
    "This is absolutely stunning!",
    "Great work! The attention to detail is amazing.",
    "Beautiful! Can you share more details?",
    "This is exactly what I'm looking for!",
    "Incredible craftsmanship 👏",
    "The lighting really makes this space pop!",
    "I'm inspired! Thanks for sharing.",
    "Wow! How long did this take?",
    "Perfect balance of style and function.",
  ];

  const posts: FeedPost[] = [];
  for (let i = 0; i < pageSize; i++) {
    const globalIdx = page * pageSize + i;
    const userIdx = globalIdx % users.length;
    const templateIdx = globalIdx % postTemplates.length;
    const template = postTemplates[templateIdx];
    const commentCount = Math.floor(Math.random() * 50) + 5;

    // Generate 1-3 comments for each post
    const numComments = Math.min(3, Math.floor(Math.random() * 3) + 1);
    const comments = [];
    for (let j = 0; j < numComments; j++) {
      const commenterIdx = (globalIdx + j + 1) % users.length;
      const commentTextIdx = (globalIdx + j) % sampleComments.length;
      comments.push({
        user: users[commenterIdx],
        text: sampleComments[commentTextIdx],
        timestamp: new Date(Date.now() - globalIdx * 3600000 + j * 60000),
      });
    }

    posts.push({
      id: `${page}-${i}`,
      user: users[userIdx],
      imageURL: template.imageURL,
      caption: template.caption,
      liked: Math.random() > 0.5,
      likeCount: Math.floor(Math.random() * 500) + 100,
      saved: Math.random() > 0.7,
      timestamp: new Date(Date.now() - globalIdx * 3600000),
      commentCount,
      label: template.label,
      type: template.type,
      homeDetails: template.homeDetails,
      comments,
    });
  }

  return posts;
}
