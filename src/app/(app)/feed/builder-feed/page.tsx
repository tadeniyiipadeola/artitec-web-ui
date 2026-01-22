'use client';

/**
 * BUILDER FEED PAGE
 * Displays posts from builders and sales representatives
 * Includes new listings, promotions, updates, and community news
 */

import { useState } from 'react';
import { useAuth } from '@/contexts/customer/AuthContext';
import Image from 'next/image';
import Link from 'next/link';
import {
  Hammer,
  Home,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  TrendingUp,
  Calendar,
  MapPin,
  DollarSign,
  Users,
  Bed,
  Bath,
  Maximize2,
  Filter,
  ChevronDown,
  Award,
  Tag,
  Clock,
  Eye,
  ExternalLink,
  Phone,
  Mail,
} from 'lucide-react';
import ArtitecSideNav from '@/components/ArtitecSideNav';
import ArtitecHeader from '@/components/ArtitecHeader';

type PostType = 'new-listing' | 'promotion' | 'update' | 'open-house' | 'community-news';
type AuthorType = 'builder' | 'sales-rep';

interface Post {
  id: string;
  type: PostType;
  author: {
    type: AuthorType;
    name: string;
    avatar: string;
    title: string;
    company: string;
    phone?: string;
    email?: string;
  };
  content: {
    text: string;
    images?: string[];
    listing?: {
      address: string;
      community: string;
      price: string;
      beds: number;
      baths: number;
      sqft: string;
      features: string[];
    };
    promotion?: {
      title: string;
      description: string;
      validUntil: string;
    };
  };
  timestamp: Date;
  stats: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
  };
  isLiked?: boolean;
  isBookmarked?: boolean;
}

export default function BuilderFeedPage() {
  const { user, adminMode } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [filterType, setFilterType] = useState<PostType | 'all'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent');

  // Mock posts data
  const posts: Post[] = [
    {
      id: '1',
      type: 'new-listing',
      author: {
        type: 'sales-rep',
        name: 'Jennifer Martinez',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        title: 'Sales Representative',
        company: 'Perry Homes',
        phone: '(281) 555-0150',
        email: 'j.martinez@perryhomes.com',
      },
      content: {
        text: 'Exciting new listing in The Highlands! This stunning 4-bedroom home features modern finishes, a gourmet kitchen, and a resort-style backyard. Perfect for families looking for luxury living in Spring, TX.',
        images: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
          'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
        ],
        listing: {
          address: '123 Highland Drive',
          community: 'The Highlands, Spring TX',
          price: '$485,900',
          beds: 4,
          baths: 3,
          sqft: '3,245',
          features: ['Smart Home', 'Energy Star', 'Granite Countertops', 'Hardwood Floors'],
        },
      },
      timestamp: new Date('2024-12-28T10:30:00'),
      stats: {
        likes: 47,
        comments: 12,
        shares: 8,
        views: 342,
      },
      isLiked: false,
      isBookmarked: false,
    },
    {
      id: '2',
      type: 'promotion',
      author: {
        type: 'builder',
        name: 'Perry Homes',
        avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop',
        title: 'Home Builder',
        company: 'Perry Homes',
      },
      content: {
        text: 'Limited Time Offer! Get $15,000 in design upgrades when you purchase a home in Oak Valley Estates before December 31st. Upgrade your kitchen, bathrooms, flooring, and more!',
        images: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'],
        promotion: {
          title: '$15,000 Design Upgrades',
          description: 'Choose from premium countertops, hardwood floors, upgraded appliances, and designer lighting packages.',
          validUntil: 'December 31, 2024',
        },
      },
      timestamp: new Date('2024-12-27T14:15:00'),
      stats: {
        likes: 89,
        comments: 23,
        shares: 34,
        views: 567,
      },
      isLiked: true,
      isBookmarked: true,
    },
    {
      id: '3',
      type: 'open-house',
      author: {
        type: 'sales-rep',
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        title: 'Senior Sales Consultant',
        company: 'Perry Homes',
        phone: '(281) 555-0151',
        email: 'm.chen@perryhomes.com',
      },
      content: {
        text: 'Join us this Saturday for an exclusive Open House event at Oak Valley Estates! Tour our model homes, meet our design team, and enjoy refreshments. Bring the family - activities for kids available!',
        images: ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800'],
      },
      timestamp: new Date('2024-12-26T09:00:00'),
      stats: {
        likes: 56,
        comments: 18,
        shares: 15,
        views: 423,
      },
      isLiked: false,
      isBookmarked: false,
    },
    {
      id: '4',
      type: 'community-news',
      author: {
        type: 'builder',
        name: 'Perry Homes',
        avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop',
        title: 'Home Builder',
        company: 'Perry Homes',
      },
      content: {
        text: 'We\'re thrilled to announce that Meadowbrook Village has been awarded "Community of the Year" by the Greater Houston Builders Association! Thank you to all our homeowners for making this community amazing.',
        images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'],
      },
      timestamp: new Date('2024-12-25T16:45:00'),
      stats: {
        likes: 124,
        comments: 31,
        shares: 22,
        views: 678,
      },
      isLiked: true,
      isBookmarked: false,
    },
    {
      id: '5',
      type: 'new-listing',
      author: {
        type: 'sales-rep',
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        title: 'Sales Representative',
        company: 'Perry Homes',
        phone: '(281) 555-0152',
        email: 's.johnson@perryhomes.com',
      },
      content: {
        text: 'Just listed! Beautiful single-story home in Meadowbrook Village. Open floor plan, spacious master suite, and a large backyard perfect for entertaining. Move-in ready!',
        images: [
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
          'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
        ],
        listing: {
          address: '789 Maple Ridge Lane',
          community: 'Meadowbrook Village, League City TX',
          price: '$412,500',
          beds: 3,
          baths: 2.5,
          sqft: '2,890',
          features: ['Open Floor Plan', 'Study', 'Covered Patio', 'Upgraded Appliances'],
        },
      },
      timestamp: new Date('2024-12-24T11:20:00'),
      stats: {
        likes: 38,
        comments: 9,
        shares: 6,
        views: 289,
      },
      isLiked: false,
      isBookmarked: true,
    },
    {
      id: '6',
      type: 'update',
      author: {
        type: 'builder',
        name: 'Perry Homes',
        avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop',
        title: 'Home Builder',
        company: 'Perry Homes',
      },
      content: {
        text: 'Construction update: Phase 2 of The Highlands is progressing beautifully! 15 new homes will be ready for move-in by Spring 2025. Reserve your spot now and customize your dream home.',
        images: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800'],
      },
      timestamp: new Date('2024-12-23T13:00:00'),
      stats: {
        likes: 67,
        comments: 14,
        shares: 11,
        views: 445,
      },
      isLiked: false,
      isBookmarked: false,
    },
  ];

  const filteredPosts = posts.filter(post =>
    filterType === 'all' ? true : post.type === filterType
  ).sort((a, b) => {
    if (sortBy === 'recent') {
      return b.timestamp.getTime() - a.timestamp.getTime();
    } else {
      return (b.stats.likes + b.stats.comments + b.stats.shares) -
             (a.stats.likes + a.stats.comments + a.stats.shares);
    }
  });

  const getPostTypeLabel = (type: PostType) => {
    const labels = {
      'new-listing': 'New Listing',
      'promotion': 'Promotion',
      'update': 'Update',
      'open-house': 'Open House',
      'community-news': 'Community News',
    };
    return labels[type];
  };

  const getPostTypeColor = (type: PostType) => {
    const colors = {
      'new-listing': 'bg-blue-100 text-blue-700',
      'promotion': 'bg-purple-100 text-purple-700',
      'update': 'bg-green-100 text-green-700',
      'open-house': 'bg-orange-100 text-orange-700',
      'community-news': 'bg-yellow-100 text-yellow-700',
    };
    return colors[type];
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <ArtitecSideNav
        user={user}
        currentCommunity={undefined}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <ArtitecHeader showSearch={false}>
          <div className="flex items-center gap-6 flex-1">
            <div className="flex flex-col gap-0.5 overflow-hidden flex-shrink-0">
              <div className={`font-serif font-bold text-gray-900 leading-tight transition-all duration-300 ease-in-out ${
                sidebarCollapsed ? 'text-lg opacity-100 max-h-6' : 'text-[0px] opacity-0 max-h-0'
              }`}>
                Artitec
              </div>
              <div className={`font-franklin leading-tight transition-all duration-300 ease-in-out ${
                sidebarCollapsed ? 'text-xs text-gray-500 font-medium' : 'text-xl font-bold text-black tracking-tight'
              }`}>
                Builder Feed
              </div>
            </div>

            <div className={`flex items-center gap-2 text-sm text-gray-500 transition-all duration-300 ${
              sidebarCollapsed ? 'opacity-0 max-w-0 overflow-hidden' : 'opacity-100'
            }`}>
              <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-gray-500">
                <Hammer size={14} />
              </div>
              <Link
                href="/feed"
                className="hover:text-slate-900 cursor-pointer transition-colors hidden sm:block whitespace-nowrap"
              >
                Communities
              </Link>
              <span className="hidden sm:block text-gray-300">/</span>
              <span className="font-medium text-slate-900 bg-gray-100 px-2 py-0.5 rounded text-xs whitespace-nowrap">
                Builder Feed
              </span>
            </div>
          </div>
        </ArtitecHeader>

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Builder Feed</h1>
              <p className="text-gray-600">Latest updates, listings, and news from builders and sales representatives</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Filter size={16} />
                  <span>Filter by:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['all', 'new-listing', 'promotion', 'open-house', 'update', 'community-news'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilterType(type)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        filterType === type
                          ? 'bg-gray-900 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {type === 'all' ? 'All Posts' : getPostTypeLabel(type as PostType)}
                    </button>
                  ))}
                </div>
                <div className="md:ml-auto flex items-center gap-2">
                  <span className="text-sm text-gray-600">Sort:</span>
                  <button
                    onClick={() => setSortBy(sortBy === 'recent' ? 'popular' : 'recent')}
                    className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                  >
                    {sortBy === 'recent' ? (
                      <>
                        <Clock size={14} />
                        Recent
                      </>
                    ) : (
                      <>
                        <TrendingUp size={14} />
                        Popular
                      </>
                    )}
                    <ChevronDown size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Posts Feed */}
            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  {/* Post Header */}
                  <div className="p-6 pb-4">
                    <div className="flex items-start gap-4">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={post.author.avatar}
                          alt={post.author.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-bold text-gray-900">{post.author.name}</h3>
                            <p className="text-sm text-gray-600">{post.author.title} at {post.author.company}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-gray-500">{formatTimestamp(post.timestamp)}</span>
                              <span className="w-1 h-1 bg-gray-300 rounded-full" />
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPostTypeColor(post.type)}`}>
                                {getPostTypeLabel(post.type)}
                              </span>
                            </div>
                          </div>
                          {post.author.type === 'sales-rep' && post.author.phone && (
                            <div className="flex gap-2">
                              <a
                                href={`tel:${post.author.phone}`}
                                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                title="Call"
                              >
                                <Phone size={16} className="text-gray-600" />
                              </a>
                              <a
                                href={`mailto:${post.author.email}`}
                                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                title="Email"
                              >
                                <Mail size={16} className="text-gray-600" />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="px-6 pb-4">
                    <p className="text-gray-800 whitespace-pre-line">{post.content.text}</p>
                  </div>

                  {/* Images */}
                  {post.content.images && post.content.images.length > 0 && (
                    <div className={`grid gap-2 ${post.content.images.length === 1 ? 'grid-cols-1' : post.content.images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                      {post.content.images.map((image, idx) => (
                        <div key={idx} className="relative h-64">
                          <Image
                            src={image}
                            alt={`Post image ${idx + 1}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Listing Details */}
                  {post.content.listing && (
                    <div className="mx-6 my-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-gray-900 mb-1">{post.content.listing.address}</h4>
                          <div className="flex items-center gap-1.5 text-sm text-gray-600">
                            <MapPin size={14} />
                            <span>{post.content.listing.community}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900">{post.content.listing.price}</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 py-3 border-t border-gray-200 mb-3">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-gray-900 mb-1">
                            <Bed size={16} />
                            <span className="font-semibold">{post.content.listing.beds}</span>
                          </div>
                          <p className="text-xs text-gray-500">Bedrooms</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-gray-900 mb-1">
                            <Bath size={16} />
                            <span className="font-semibold">{post.content.listing.baths}</span>
                          </div>
                          <p className="text-xs text-gray-500">Bathrooms</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-gray-900 mb-1">
                            <Maximize2 size={16} />
                            <span className="font-semibold">{post.content.listing.sqft}</span>
                          </div>
                          <p className="text-xs text-gray-500">Sq Ft</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {post.content.listing.features.map((feature, idx) => (
                          <span key={idx} className="bg-white text-gray-700 px-3 py-1 rounded-full text-xs border border-gray-200">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Promotion Details */}
                  {post.content.promotion && (
                    <div className="mx-6 my-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Tag className="text-purple-600" size={18} />
                        <h4 className="font-bold text-purple-900">{post.content.promotion.title}</h4>
                      </div>
                      <p className="text-gray-700 mb-3">{post.content.promotion.description}</p>
                      <div className="flex items-center gap-2 text-sm text-purple-700">
                        <Calendar size={14} />
                        <span>Valid until {post.content.promotion.validUntil}</span>
                      </div>
                    </div>
                  )}

                  {/* Post Actions */}
                  <div className="px-6 py-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Eye size={14} />
                        <span>{post.stats.views} views</span>
                      </div>
                      <div className="flex items-center gap-6">
                        <button className={`flex items-center gap-2 text-sm font-medium transition-colors ${post.isLiked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'}`}>
                          <Heart size={18} fill={post.isLiked ? 'currentColor' : 'none'} />
                          <span>{post.stats.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
                          <MessageCircle size={18} />
                          <span>{post.stats.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">
                          <Share2 size={18} />
                          <span>{post.stats.shares}</span>
                        </button>
                        <button className={`flex items-center gap-2 text-sm font-medium transition-colors ${post.isBookmarked ? 'text-yellow-600' : 'text-gray-600 hover:text-yellow-600'}`}>
                          <Bookmark size={18} fill={post.isBookmarked ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredPosts.length === 0 && (
              <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                <Filter size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">No posts found</h3>
                <p className="text-gray-600">Try adjusting your filters to see more posts</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
