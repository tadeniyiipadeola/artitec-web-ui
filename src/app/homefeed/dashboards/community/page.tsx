'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import { useCommunities } from '@/hooks/useCommunities';

type Category = 'All' | 'Modern' | 'Luxury' | 'Community' | 'Builders' | 'Kitchen' | 'Outdoor';
type SortOption = 'A-Z' | 'Rating' | 'Homes' | 'Residents';

export default function CommunityHomefeedPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [sortBy, setSortBy] = useState<SortOption>('A-Z');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const { data: communitiesData, isLoading } = useCommunities();
  const communities = communitiesData?.data || [];

  useEffect(() => {
    if (!loading && (!user || (user.role !== 'community' && user.role !== 'community_admin'))) {
      router.push('/login');
    }
  }, [user, loading, router]);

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

  const categories: Category[] = ['All', 'Modern', 'Luxury', 'Community', 'Builders', 'Kitchen', 'Outdoor'];

  const filteredCommunities = communities.filter(community => {
    if (searchQuery) {
      return community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
             community.city?.toLowerCase().includes(searchQuery.toLowerCase());
    }
    return true;
  });

  const sortedCommunities = [...filteredCommunities].sort((a, b) => {
    switch (sortBy) {
      case 'A-Z':
        return a.name.localeCompare(b.name);
      case 'Rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'Homes':
        return (b.totalHomes || 0) - (a.totalHomes || 0);
      case 'Residents':
        return (b.followersCount || 0) - (a.followersCount || 0);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Custom Navbar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="flex items-center justify-center px-4 py-3">
          <div className="flex items-center gap-3">
            <Image
              src="/artitec_logo.png"
              alt="Artitec"
              width={40}
              height={40}
              className="object-contain"
            />
            <h1
              className="text-[28px] font-bold bg-gradient-to-r from-[#edc759] to-[#fade8c] bg-clip-text text-transparent"
              style={{ fontFamily: 'MysterisVintage, serif' }}
            >
              Community Manager
            </h1>
          </div>
        </div>

        {/* Search Bar with Map Button */}
        <div className="px-2 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search communities, builders, homes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pr-10 rounded-xl bg-gray-50 border border-transparent focus:outline-none focus:bg-white transition-all"
                  style={{
                    borderImage: 'linear-gradient(to right, #edc759, #fade8c) 1',
                    borderWidth: '1px',
                    borderStyle: 'solid'
                  }}
                />
                <svg
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <button className="p-3 rounded-xl bg-gradient-to-r from-[#edc759] to-[#fade8c] text-white shadow-md hover:shadow-lg transition-shadow">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Category Chips */}
        <div className="px-2 pb-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#edc759] to-[#fade8c] text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Sort Menu for Community Category */}
        {selectedCategory === 'Community' && (
          <div className="px-4 pb-3 relative">
            <button
              onClick={() => setShowSortMenu(!showSortMenu)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
              </svg>
              <span className="text-sm font-medium text-gray-700">Sort: {sortBy}</span>
            </button>

            {showSortMenu && (
              <div className="absolute top-full left-4 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10 min-w-[140px]">
                {(['A-Z', 'Rating', 'Homes', 'Residents'] as SortOption[]).map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSortBy(option);
                      setShowSortMenu(false);
                    }}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 transition-colors ${
                      sortBy === option ? 'text-[#edc759] font-medium' : 'text-gray-700'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Instagram-style 3-Column Grid */}
      <div className="grid grid-cols-3 gap-[1px] bg-gray-200 p-2">
        {isLoading ? (
          Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className="aspect-square bg-gray-100 animate-pulse" />
          ))
        ) : (
          sortedCommunities.map((community) => (
            <div
              key={community.id}
              className="relative aspect-square bg-gray-900 overflow-hidden cursor-pointer group"
            >
              {/* Community Cover Image */}
              {community.coverImage ? (
                <img
                  src={community.coverImage}
                  alt={community.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900" />
              )}

              {/* Dark Gradient Overlay - 60% height, 50% opacity */}
              <div
                className="absolute bottom-0 left-0 right-0 pointer-events-none"
                style={{
                  height: '60%',
                  background: 'linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent)'
                }}
              />

              {/* Verified Badge - Top Right */}
              <div className="absolute top-1.5 right-1.5">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-transparent" viewBox="0 0 24 24" fill="url(#goldGradient)">
                    <defs>
                      <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#edc759" />
                        <stop offset="100%" stopColor="#fade8c" />
                      </linearGradient>
                    </defs>
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} stroke="url(#goldGradient)" fill="none" />
                  </svg>
                </div>
              </div>

              {/* Community Info - Bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
                <h3
                  className="font-bold text-sm mb-1 line-clamp-1"
                  style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}
                >
                  {community.name}
                </h3>
                <div className="flex items-center gap-2 text-xs">
                  {/* Location */}
                  {community.city && (
                    <div className="flex items-center gap-0.5">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span className="line-clamp-1" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
                        {community.city}
                      </span>
                    </div>
                  )}
                  {/* Rating */}
                  {community.rating && (
                    <div className="flex items-center gap-0.5">
                      <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
                        {community.rating.toFixed(1)}
                      </span>
                    </div>
                  )}
                  {/* Homes */}
                  {community.totalHomes && (
                    <div className="flex items-center gap-0.5">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                      <span style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
                        {community.totalHomes}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
