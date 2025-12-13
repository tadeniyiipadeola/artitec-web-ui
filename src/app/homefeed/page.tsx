'use client';

/**
 * UNIFIED HOMEFEED - Instagram-Style Feed (iOS Match)
 *
 * This page displays a unified Instagram-style social feed matching the iOS app design.
 * Features:
 * - Stories bar at the top
 * - Property posts with image carousel
 * - Property details overlay on images
 * - Engagement stats (likes, comments, saves)
 * - Infinite scroll pagination
 * - Share button
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { logger, createLogContext } from '@/utils/logger';
import Link from 'next/link';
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
      // Load initial posts
      loadInitialPosts();
    }
  }, [user, loading, router]);

  const loadInitialPosts = () => {
    const initialPosts = generateSamplePosts(0, pageSize);
    setPosts(initialPosts);
    logger.debug('Initial posts loaded', createLogContext('HomePageView', {
      userId: user?.id,
      metadata: { postCount: initialPosts.length },
    }));
  };

  const loadMore = useCallback(() => {
    if (isLoading) return;
    setIsLoading(true);

    logger.debug('Loading more posts', createLogContext('HomePageView', {
      userId: user?.id,
      metadata: { currentPage: page, currentPostCount: posts.length },
    }));

    // Simulate network latency
    setTimeout(() => {
      const nextPage = page + 1;
      const morePosts = generateSamplePosts(nextPage, pageSize);
      setPosts(prev => [...prev, ...morePosts]);
      setPage(nextPage);
      setIsLoading(false);

      logger.debug('More posts loaded', createLogContext('HomePageView', {
        userId: user?.id,
        metadata: { newPage: nextPage, newPostCount: morePosts.length },
      }));
    }, 400);
  }, [isLoading, page, posts.length, user?.id]);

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
        logger.userAction(newLiked ? 'like_post' : 'unlike_post', {
          component: 'HomePageView',
          userId: user?.id,
          metadata: { postId },
        });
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
        const newSaved = !post.saved;
        logger.userAction(newSaved ? 'save_post' : 'unsave_post', {
          component: 'HomePageView',
          userId: user?.id,
          metadata: { postId },
        });
        return { ...post, saved: newSaved };
      }
      return post;
    }));
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gold-mid/5 to-gold-mid/10">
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
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Top Navigation */}
      <ArtitecTopNav
        showLogo={true}
        trailing={
          <>
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <svg className="w-6 h-6 text-gold-mid" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </>
        }
      />

      {/* Main Content */}
      <main className="max-w-2xl mx-auto">
        {/* Stories Bar - iOS Match */}
        <div className="bg-white border-b border-gray-200 py-4 px-3">
          <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
            {sampleStories.map((story) => (
              <div key={story.id} className="flex flex-col items-center space-y-1.5 flex-shrink-0">
                <div className="relative">
                  {/* Gradient border using linear gradient - iOS colors */}
                  <div className="w-16 h-16 rounded-[14px] p-[2px] bg-gradient-to-r from-gold-light to-gold-mid">
                    {story.avatarURL ? (
                      <img
                        src={story.avatarURL}
                        alt={story.name}
                        className="w-full h-full rounded-[12px] object-cover"
                      />
                    ) : (
                      <div className="w-full h-full rounded-[12px] bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center">
                        <span className="text-white font-bold text-xl">
                          {story.name[0]}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-[11px] text-gray-900 font-normal truncate w-16 text-center leading-tight">
                  {story.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Feed Posts - iOS spacing (18px) */}
        <div className="space-y-[18px] pt-2">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={() => toggleLike(post.id)}
              onSave={() => toggleSave(post.id)}
              onComment={() => setShowingCommentsFor(post.id)}
            />
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-mid"></div>
            </div>
          )}

          {/* Intersection Observer Target */}
          <div ref={observerTarget} className="h-4" />
        </div>
      </main>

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

// MARK: - PostCard Component (iOS Match)
function PostCard({ post, onLike, onSave, onComment }: {
  post: FeedPost;
  onLike: () => void;
  onSave: () => void;
  onComment: () => void;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = post.gallery.length > 0 ? post.gallery : (post.imageURL ? [post.imageURL] : []);

  return (
    <article className="bg-white">
      {/* Header - iOS spacing (10px) */}
      <div className="flex items-center justify-between px-3 py-2.5">
        <div className="flex items-center space-x-2.5">
          {post.user.avatarURL ? (
            <img
              src={post.user.avatarURL}
              alt={post.user.name}
              className="w-9 h-9 rounded-full object-cover"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {post.user.name[0]}
              </span>
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">{post.user.name}</p>
            <p className="text-[11px] text-gray-500 leading-tight">{post.user.subtitle}</p>
          </div>
        </div>
        <button className="p-2">
          <svg className="w-4 h-4 text-gray-600 font-semibold" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="12" cy="19" r="1.5" />
          </svg>
        </button>
      </div>

      {/* Image Carousel with Property Details Overlay - iOS Match */}
      <div className="relative">
        {images.length > 0 && (
          <>
            {/* Swipeable Carousel Container */}
            <div className="relative overflow-hidden">
              <div
                className="flex transition-transform duration-300 ease-out"
                style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
              >
                {images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${post.caption} ${idx + 1}`}
                    className="w-full h-[350px] sm:h-[420px] object-cover flex-shrink-0"
                    onClick={() => {
                      if (images.length > 1) {
                        setCurrentImageIndex((prev) => (prev + 1) % images.length);
                      }
                    }}
                  />
                ))}
              </div>

              {/* Dot Indicators - iOS TabView style */}
              {images.length > 1 && (
                <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-1.5 pointer-events-none">
                  {images.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${
                        idx === currentImageIndex
                          ? 'bg-white w-2 h-2'
                          : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Property Details Overlay - iOS refined gradient */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/65 via-black/40 to-transparent px-3.5 pb-3.5 space-y-1.5 pt-[30px]">
              <p className="text-white font-semibold text-[15px] leading-tight" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>
                {post.user.name}
              </p>
              <p className="text-white/85 text-xs leading-tight" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>
                {post.user.subtitle}
              </p>
              <div className="flex flex-wrap gap-3 text-white text-xs font-semibold pt-1">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                  {post.beds}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /><path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                  </svg>
                  {post.baths}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  {post.sqft} sqft
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                  </svg>
                  ${post.costPerSqft}/sqft
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                  </svg>
                  {abbreviateCurrency(post.buildCost)}
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Engagement Stats - iOS Match */}
      <div className="flex items-center gap-[18px] px-3 py-2.5 text-xs">
        <span className="flex items-center gap-1.5 font-semibold">
          <svg className="w-4 h-4" fill="url(#goldGradient)" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFEDA3" />
                <stop offset="100%" stopColor="#F5C430" />
              </linearGradient>
            </defs>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span className="bg-gradient-to-r from-gold-light to-gold-mid bg-clip-text text-transparent">
            {post.likeCount}
          </span>
        </span>
        <span className="flex items-center gap-1.5 font-semibold">
          <svg className="w-4 h-4" fill="url(#goldGradient2)" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="goldGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFEDA3" />
                <stop offset="100%" stopColor="#F5C430" />
              </linearGradient>
            </defs>
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
          </svg>
          <span className="bg-gradient-to-r from-gold-light to-gold-mid bg-clip-text text-transparent">
            {post.commentCount}
          </span>
        </span>
        <span className="flex items-center gap-1.5 font-semibold">
          <svg className="w-4 h-4" fill="url(#goldGradient3)" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="goldGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFEDA3" />
                <stop offset="100%" stopColor="#F5C430" />
              </linearGradient>
            </defs>
            <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
          </svg>
          <span className="bg-gradient-to-r from-gold-light to-gold-mid bg-clip-text text-transparent">
            {post.saveCount}
          </span>
        </span>
      </div>

      {/* Share Button - iOS Match */}
      <div className="flex justify-end px-3 pb-2.5">
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-gold-light to-gold-mid text-white text-sm font-semibold hover:shadow-lg transition-all">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Share
        </button>
      </div>

      {/* Caption - iOS Match */}
      <div className="px-3 pb-2.5 space-y-1.5">
        <p className="text-sm text-gray-900 leading-tight">{post.caption}</p>
        <p className="text-[11px] text-gray-500">
          {formatRelativeTime(post.timestamp)}
        </p>
      </div>
    </article>
  );
}

// MARK: - Comments Modal
function CommentsModal({ post, onClose }: { post: FeedPost; onClose: () => void }) {
  const [comment, setComment] = useState('');

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-t-2xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Comments</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0"></div>
              <div>
                <p className="text-sm font-semibold">User {i + 1}</p>
                <p className="text-sm text-gray-700">Great project! Love the kitchen.</p>
              </div>
            </div>
          ))}
        </div>

        {/* Comment Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment…"
              className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold-mid focus:border-transparent"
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
  { id: '1', name: 'You', avatarURL: 'https://images.unsplash.com/photo-1545996124-0501ebae84d3?q=80&w=200&auto=format&fit=crop' },
  { id: '2', name: 'Arbor', avatarURL: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=200&auto=format&fit=crop' },
  { id: '3', name: 'Harmony', avatarURL: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=200&auto=format&fit=crop' },
  { id: '4', name: 'Summit', avatarURL: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=200&auto=format&fit=crop' },
  { id: '5', name: 'Monarch', avatarURL: 'https://images.unsplash.com/photo-1505692794403-34cb7df84dfd?q=80&w=200&auto=format&fit=crop' },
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
    { id: '1', name: 'Arbor Construction', subtitle: 'Plano, TX', avatarURL: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=200&auto=format&fit=crop' },
    { id: '2', name: 'Harmony Builders', subtitle: 'Seattle, WA', avatarURL: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=200&auto=format&fit=crop' },
    { id: '3', name: 'Summit Construction', subtitle: 'Denver, CO', avatarURL: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=200&auto=format&fit=crop' },
  ];

  const images: string[] = [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1200&auto=format&fit=crop',
  ];

  const captions: string[] = [
    'Modern farmhouse with vaulted great room',
    'Hillside retreat • cedar + stone',
    'Lakeview estate — outdoor living',
  ];

  const posts: FeedPost[] = [];
  for (let i = 0; i < pageSize; i++) {
    const idx = (page * pageSize + i) % users.length;
    const user = users[idx];
    const imageIdx = (page * pageSize + i) % images.length;
    const gallery = [0, 1, 2].map(offset => images[(imageIdx + offset) % images.length]);

    const sqft = [2000, 2400, 2800, 3200][Math.floor(Math.random() * 4)];
    const costPerSqft = [180, 220, 260][Math.floor(Math.random() * 3)];
    const buildCost = costPerSqft * sqft;

    posts.push({
      id: `${page}-${i}`,
      user,
      imageURL: images[imageIdx],
      gallery,
      caption: `${captions[idx % captions.length]} • #${page * pageSize + i + 1}`,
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
