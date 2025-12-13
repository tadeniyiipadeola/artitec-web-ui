'use client';

/**
 * UNIFIED EXPLORE - PERSONALIZED SEARCH WITH ADVANCED FILTERS
 *
 * This page displays a unified search/explore interface for ALL users.
 * - Same UI/design for everyone (unified experience)
 * - Different results for each user (personalized based on context)
 * - Advanced filtering (price, beds, baths, sqft, property type, etc.)
 * - Sort options (price, date, size)
 * - Grid/List view toggle
 * - Save searches functionality
 *
 * Personalization factors:
 * - User's location (prioritize nearby results)
 * - User's role (buyers see properties first, builders see market data)
 * - User's search history and preferences
 * - User's budget range (for buyers)
 * - Trending searches in user's area
 * - Recently viewed properties/builders/communities
 */

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import dynamic from 'next/dynamic';

// Dynamically import MapView to avoid SSR issues with Mapbox
const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-96 bg-gray-100 rounded-lg">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">Loading map...</p>
      </div>
    </div>
  ),
});

type Category = 'All' | 'Properties' | 'Builders' | 'Communities' | 'Events';
type ViewMode = 'grid' | 'list' | 'map';
type SortOption = 'relevance' | 'price_high' | 'price_low' | 'newest' | 'size_large' | 'size_small';

interface PropertyFilters {
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  maxBeds?: number;
  minBaths?: number;
  maxBaths?: number;
  minSqft?: number;
  maxSqft?: number;
  propertyTypes?: string[];
  hasPool?: boolean;
  quickMoveIn?: boolean;
}

interface ExploreItem {
  id: string;
  type: 'property' | 'builder' | 'community' | 'event';
  title: string;
  subtitle: string;
  imageUrl?: string;
  price?: number;
  bedrooms?: number;
  bathrooms?: number;
  squareFeet?: number;
  location?: string;
  verified?: boolean;
  rating?: number;
  followers?: number;
  latitude?: number;
  longitude?: number;
}

export default function ExplorePage() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Basic state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<Category>((searchParams.get('category') as Category) || 'All');
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState<ExploreItem[]>([]);

  // View & Sort state
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  // Filter state
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [activeFilterCount, setActiveFilterCount] = useState(0);

  // Saved searches state
  const [savedSearches, setSavedSearches] = useState<any[]>([]);
  const [showSavedSearches, setShowSavedSearches] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    loadExploreContent();
    loadSavedSearches();
  }, [user, router]);

  // Update active filter count
  useEffect(() => {
    let count = 0;
    if (filters.minPrice || filters.maxPrice) count++;
    if (filters.minBeds || filters.maxBeds) count++;
    if (filters.minBaths || filters.maxBaths) count++;
    if (filters.minSqft || filters.maxSqft) count++;
    if (filters.propertyTypes && filters.propertyTypes.length > 0) count++;
    if (filters.hasPool) count++;
    if (filters.quickMoveIn) count++;
    setActiveFilterCount(count);
  }, [filters]);

  const loadExploreContent = async () => {
    try {
      // ============================================================
      // PERSONALIZED SEARCH RESULTS
      // ============================================================
      // Search results are personalized based on:
      // 1. User's location - Nearby properties, builders, communities
      // 2. User's role - Buyers see listings, builders see analytics
      // 3. User's preferences - Budget, property types, amenities
      // 4. User's search history - Previous searches influence results
      // 5. Trending content - Popular searches in user's area
      // 6. Recently viewed - Items user has viewed before
      //
      // API call would be: GET /v1/explore?user_id={user.id}&category={category}
      // Backend handles personalization and ranking algorithm
      // ============================================================

      // TODO: Replace with actual API call
      // const response = await fetch(
      //   `/api/v1/explore?user_id=${user?.public_id}&category=${selectedCategory}`
      // );
      // const data = await response.json();

      // Mock data - in production, this would be personalized by backend
      const mockData: ExploreItem[] = [
        {
          id: 'p1',
          type: 'property',
          title: 'Modern Farmhouse',
          subtitle: 'Plano, TX',
          price: 425000,
          bedrooms: 4,
          bathrooms: 3,
          squareFeet: 2800,
          verified: true,
          latitude: 33.0198,
          longitude: -96.6989,
        },
        {
          id: 'b1',
          type: 'builder',
          title: 'Highland Homes',
          subtitle: 'Texas Premier Builder',
          location: 'Austin, TX',
          verified: true,
          rating: 4.8,
          followers: 2340,
          latitude: 30.2672,
          longitude: -97.7431,
        },
        {
          id: 'c1',
          type: 'community',
          title: 'Oakwood Estates',
          subtitle: 'Luxury Gated Community',
          location: 'Round Rock, TX',
          verified: true,
          rating: 4.9,
          followers: 1250,
          latitude: 30.5083,
          longitude: -97.6789,
        },
        {
          id: 'p2',
          type: 'property',
          title: 'Contemporary Luxury',
          subtitle: 'Austin, TX',
          price: 650000,
          bedrooms: 5,
          bathrooms: 4,
          squareFeet: 3500,
          verified: true,
          latitude: 30.3072,
          longitude: -97.7560,
        },
        {
          id: 'e1',
          type: 'event',
          title: 'Open House Weekend',
          subtitle: 'Riverside Commons',
          location: 'Cedar Park, TX',
          latitude: 30.5052,
          longitude: -97.8203,
        },
        {
          id: 'b2',
          type: 'builder',
          title: 'Taylor Morrison',
          subtitle: 'Award-Winning Builder',
          location: 'Texas',
          verified: true,
          rating: 4.7,
          followers: 3200,
          latitude: 32.7767,
          longitude: -96.7970,
        },
        {
          id: 'p3',
          type: 'property',
          title: 'Elegant Two-Story',
          subtitle: 'Georgetown, TX',
          price: 495000,
          bedrooms: 4,
          bathrooms: 2.5,
          squareFeet: 3100,
          latitude: 30.6327,
          longitude: -97.6779,
        },
        {
          id: 'c2',
          type: 'community',
          title: 'Summit Hills',
          subtitle: 'Family-Friendly Community',
          location: 'Austin, TX',
          verified: true,
          rating: 4.6,
          followers: 980,
          latitude: 30.4383,
          longitude: -97.7584,
        },
        {
          id: 'p4',
          type: 'property',
          title: 'Craftsman Style',
          subtitle: 'Round Rock, TX',
          price: 385000,
          bedrooms: 3,
          bathrooms: 2,
          squareFeet: 2200,
          latitude: 30.5269,
          longitude: -97.6820,
        },
      ];

      setItems(mockData);
    } catch (err) {
      console.error('Error loading explore content:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadSavedSearches = () => {
    // Load saved searches from localStorage
    try {
      const saved = localStorage.getItem(`artitec_saved_searches_${user?.public_id}`);
      if (saved) {
        setSavedSearches(JSON.parse(saved));
      }
    } catch (err) {
      console.error('Error loading saved searches:', err);
    }
  };

  const saveCurrentSearch = () => {
    const searchData = {
      id: Date.now().toString(),
      name: searchQuery || 'Property Search',
      query: searchQuery,
      category: selectedCategory,
      filters,
      timestamp: new Date().toISOString(),
    };

    const updated = [searchData, ...savedSearches.slice(0, 9)]; // Keep only 10 most recent
    setSavedSearches(updated);

    try {
      localStorage.setItem(`artitec_saved_searches_${user?.public_id}`, JSON.stringify(updated));
    } catch (err) {
      console.error('Error saving search:', err);
    }
  };

  const loadSavedSearch = (search: any) => {
    setSearchQuery(search.query || '');
    setSelectedCategory(search.category || 'All');
    setFilters(search.filters || {});
    setShowSavedSearches(false);
  };

  const deleteSavedSearch = (searchId: string) => {
    const updated = savedSearches.filter(s => s.id !== searchId);
    setSavedSearches(updated);
    try {
      localStorage.setItem(`artitec_saved_searches_${user?.public_id}`, JSON.stringify(updated));
    } catch (err) {
      console.error('Error deleting search:', err);
    }
  };

  const clearFilters = () => {
    setFilters({});
  };

  const applyFilters = () => {
    setShowFilters(false);
    // Filters are automatically applied via the filteredItems computation
  };

  const filteredItems = items.filter(item => {
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = item.title.toLowerCase().includes(query);
      const matchesSubtitle = item.subtitle.toLowerCase().includes(query);
      const matchesLocation = item.location?.toLowerCase().includes(query);

      if (!matchesTitle && !matchesSubtitle && !matchesLocation) {
        return false;
      }
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      const categoryMap: Record<Category, string[]> = {
        'All': [],
        'Properties': ['property'],
        'Builders': ['builder'],
        'Communities': ['community'],
        'Events': ['event'],
      };

      const allowedTypes = categoryMap[selectedCategory];
      if (allowedTypes && !allowedTypes.includes(item.type)) {
        return false;
      }
    }

    // Apply advanced filters (only for properties)
    if (item.type === 'property') {
      // Price filter
      if (filters.minPrice && item.price && item.price < filters.minPrice) return false;
      if (filters.maxPrice && item.price && item.price > filters.maxPrice) return false;

      // Bedrooms filter
      if (filters.minBeds && item.bedrooms && item.bedrooms < filters.minBeds) return false;
      if (filters.maxBeds && item.bedrooms && item.bedrooms > filters.maxBeds) return false;

      // Bathrooms filter
      if (filters.minBaths && item.bathrooms && item.bathrooms < filters.minBaths) return false;
      if (filters.maxBaths && item.bathrooms && item.bathrooms > filters.maxBaths) return false;

      // Square feet filter
      if (filters.minSqft && item.squareFeet && item.squareFeet < filters.minSqft) return false;
      if (filters.maxSqft && item.squareFeet && item.squareFeet > filters.maxSqft) return false;

      // Property types filter
      // Note: This would check item.propertyType if available in the data model

      // Pool filter
      // Note: This would check item.hasPool if available in the data model

      // Quick move-in filter
      // Note: This would check item.quickMoveIn if available in the data model
    }

    return true;
  });

  // Sort the filtered items
  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case 'price_high':
        return (b.price || 0) - (a.price || 0);
      case 'price_low':
        return (a.price || 0) - (b.price || 0);
      case 'size_large':
        return (b.squareFeet || 0) - (a.squareFeet || 0);
      case 'size_small':
        return (a.squareFeet || 0) - (b.squareFeet || 0);
      case 'newest':
        // Would sort by listing date if available
        return 0;
      case 'relevance':
      default:
        return 0;
    }
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">Explore</h1>
            </div>
            <div className="flex items-center space-x-2">
              {/* Saved Searches Button */}
              {savedSearches.length > 0 && (
                <button
                  onClick={() => setShowSavedSearches(!showSavedSearches)}
                  className="p-2 text-gray-600 hover:text-gray-900"
                  title="Saved Searches"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
              )}
              <button
                onClick={() => router.push('/homefeed')}
                className="text-gray-600 hover:text-gray-900"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative mb-3">
            <input
              type="text"
              placeholder="Search properties, builders, communities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 pl-10 rounded-lg bg-gray-100 border border-transparent focus:outline-none focus:bg-white focus:border-amber-500 transition-all"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Category Tabs */}
          <div className="flex overflow-x-auto scrollbar-hide -mx-4 px-4">
            <div className="flex space-x-2 min-w-max">
              {(['All', 'Properties', 'Builders', 'Communities', 'Events'] as Category[]).map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Filter & Sort Controls */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center space-x-2">
              {/* Filter Button */}
              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-medium text-gray-700 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 bg-amber-500 text-white text-xs rounded-full">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Clear Filters (only shown when filters are active) */}
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-amber-600 hover:text-amber-700 font-medium"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center space-x-2">
              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-1.5 rounded-lg bg-gray-100 text-sm font-medium text-gray-700 border-none focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="relevance">Best Match</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="size_large">Size: Largest</option>
                <option value="size_small">Size: Smallest</option>
                <option value="newest">Newest</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
                  title="Grid View"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
                  title="List View"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`p-1.5 rounded ${viewMode === 'map' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
                  title="Map View"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293A1 1 0 002 4v10a1 1 0 00.293.707L6 18.414V5.586L3.707 3.293zM17.707 5.293L14 1.586v12.828l2.293 2.293A1 1 0 0018 16V6a1 1 0 00-.293-.707z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Saved Searches Dropdown */}
      {showSavedSearches && savedSearches.length > 0 && (
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-2xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-gray-900">Saved Searches</h3>
              <button
                onClick={() => setShowSavedSearches(false)}
                className="text-xs text-gray-500 hover:text-gray-700"
              >
                Close
              </button>
            </div>
            <div className="space-y-2">
              {savedSearches.map((search) => (
                <div key={search.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-gray-100">
                  <button
                    onClick={() => loadSavedSearch(search)}
                    className="flex-1 text-left"
                  >
                    <p className="text-sm font-medium text-gray-900">{search.name}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(search.timestamp).toLocaleDateString()}
                    </p>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteSavedSearch(search.id);
                    }}
                    className="p-1 text-gray-400 hover:text-red-600"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results Count & Save Search */}
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {sortedItems.length} {sortedItems.length === 1 ? 'result' : 'results'}
        </p>
        {(searchQuery || activeFilterCount > 0) && (
          <button
            onClick={saveCurrentSearch}
            className="flex items-center space-x-1 text-sm text-amber-600 hover:text-amber-700 font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <span>Save Search</span>
          </button>
        )}
      </div>

      {/* Grid or List View */}
      <div className="max-w-2xl mx-auto px-2">
        {isLoading ? (
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, index) => (
              <div key={index} className="aspect-square bg-gray-200 animate-pulse rounded" />
            ))}
          </div>
        ) : sortedItems.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No results found</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try adjusting your search or filters
            </p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-3 gap-1">
            {sortedItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.type === 'property') {
                    router.push(`/property/${item.id}`);
                  } else if (item.type === 'builder') {
                    router.push(`/builder/${item.id}`);
                  } else if (item.type === 'community') {
                    router.push(`/community/${item.id}`);
                  } else if (item.type === 'event') {
                    router.push(`/event/${item.id}`);
                  }
                }}
                className="relative aspect-square bg-gray-900 overflow-hidden group"
              >
                {/* Background Gradient */}
                <div className={`w-full h-full ${
                  item.type === 'property' ? 'bg-gradient-to-br from-blue-500 to-blue-700' :
                  item.type === 'builder' ? 'bg-gradient-to-br from-amber-500 to-amber-700' :
                  item.type === 'community' ? 'bg-gradient-to-br from-green-500 to-green-700' :
                  'bg-gradient-to-br from-purple-500 to-purple-700'
                } group-hover:scale-105 transition-transform duration-300`}>
                  {/* Content Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-30">
                    {item.type === 'property' && (
                      <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                    )}
                    {item.type === 'builder' && (
                      <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                      </svg>
                    )}
                    {item.type === 'community' && (
                      <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      </svg>
                    )}
                    {item.type === 'event' && (
                      <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                {/* Verified Badge */}
                {item.verified && (
                  <div className="absolute top-2 right-2">
                    <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Content Info */}
                <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
                  <h3 className="font-bold text-xs mb-0.5 line-clamp-1" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
                    {item.title}
                  </h3>
                  <p className="text-[10px] text-white/90 line-clamp-1" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
                    {item.subtitle}
                  </p>

                  {/* Property Details */}
                  {item.type === 'property' && item.price && (
                    <div className="flex items-center space-x-1 mt-1 text-[10px]">
                      <span className="font-bold">{formatPrice(item.price)}</span>
                      {item.bedrooms && (
                        <>
                          <span className="text-white/70">•</span>
                          <span>{item.bedrooms}bd</span>
                        </>
                      )}
                      {item.bathrooms && (
                        <>
                          <span className="text-white/70">•</span>
                          <span>{item.bathrooms}ba</span>
                        </>
                      )}
                    </div>
                  )}

                  {/* Builder/Community Stats */}
                  {(item.type === 'builder' || item.type === 'community') && (
                    <div className="flex items-center space-x-2 mt-1 text-[10px]">
                      {item.rating && (
                        <div className="flex items-center">
                          <svg className="w-2.5 h-2.5 text-yellow-400 mr-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <span>{item.rating}</span>
                        </div>
                      )}
                      {item.followers && (
                        <>
                          <span className="text-white/70">•</span>
                          <span>{formatNumber(item.followers)} followers</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-3 pb-4">
            {sortedItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.type === 'property') {
                    router.push(`/property/${item.id}`);
                  } else if (item.type === 'builder') {
                    router.push(`/builder/${item.id}`);
                  } else if (item.type === 'community') {
                    router.push(`/community/${item.id}`);
                  } else if (item.type === 'event') {
                    router.push(`/event/${item.id}`);
                  }
                }}
                className="w-full bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow text-left"
              >
                <div className="flex space-x-4">
                  {/* Image/Icon */}
                  <div className={`w-24 h-24 rounded-lg flex-shrink-0 ${
                    item.type === 'property' ? 'bg-gradient-to-br from-blue-500 to-blue-700' :
                    item.type === 'builder' ? 'bg-gradient-to-br from-amber-500 to-amber-700' :
                    item.type === 'community' ? 'bg-gradient-to-br from-green-500 to-green-700' :
                    'bg-gradient-to-br from-purple-500 to-purple-700'
                  } flex items-center justify-center`}>
                    {item.type === 'property' && (
                      <svg className="w-12 h-12 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                    )}
                    {item.type === 'builder' && (
                      <svg className="w-12 h-12 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                      </svg>
                    )}
                    {item.type === 'community' && (
                      <svg className="w-12 h-12 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      </svg>
                    )}
                    {item.type === 'event' && (
                      <svg className="w-12 h-12 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-bold text-base text-gray-900 line-clamp-1">
                        {item.title}
                      </h3>
                      {item.verified && (
                        <div className="flex-shrink-0 ml-2">
                          <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-1">{item.subtitle}</p>

                    {/* Property Details */}
                    {item.type === 'property' && item.price && (
                      <div className="space-y-1">
                        <p className="text-lg font-bold text-amber-600">{formatPrice(item.price)}</p>
                        <div className="flex items-center space-x-3 text-sm text-gray-600">
                          {item.bedrooms && <span>{item.bedrooms} Beds</span>}
                          {item.bathrooms && <span>{item.bathrooms} Baths</span>}
                          {item.squareFeet && <span>{item.squareFeet.toLocaleString()} sqft</span>}
                        </div>
                      </div>
                    )}

                    {/* Builder/Community Stats */}
                    {(item.type === 'builder' || item.type === 'community') && (
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        {item.location && <span>{item.location}</span>}
                        {item.rating && (
                          <div className="flex items-center">
                            <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span>{item.rating}</span>
                          </div>
                        )}
                        {item.followers && <span>{formatNumber(item.followers)} followers</span>}
                      </div>
                    )}

                    {/* Event Details */}
                    {item.type === 'event' && item.location && (
                      <p className="text-sm text-gray-600">{item.location}</p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="pb-4">
            <MapView
              properties={sortedItems
                .filter(item => item.latitude && item.longitude)
                .map(item => ({
                  id: item.id,
                  type: item.type,
                  title: item.title,
                  subtitle: item.subtitle,
                  latitude: item.latitude!,
                  longitude: item.longitude!,
                  price: item.price,
                  bedrooms: item.bedrooms,
                  bathrooms: item.bathrooms,
                  squareFeet: item.squareFeet,
                  verified: item.verified,
                }))}
              onPropertyClick={(propertyId) => {
                const item = sortedItems.find(i => i.id === propertyId);
                if (item) {
                  if (item.type === 'property') {
                    router.push(`/property/${item.id}`);
                  } else if (item.type === 'builder') {
                    router.push(`/builder/${item.id}`);
                  } else if (item.type === 'community') {
                    router.push(`/community/${item.id}`);
                  } else if (item.type === 'event') {
                    router.push(`/event/${item.id}`);
                  }
                }
              }}
              height="calc(100vh - 300px)"
            />
          </div>
        )}
      </div>

      {/* Filter Drawer Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center">
          <div className="bg-white w-full max-w-2xl rounded-t-2xl sm:rounded-2xl max-h-[85vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Filters</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Filter Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Price Range */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">Price Range</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Min Price</label>
                    <input
                      type="number"
                      placeholder="No min"
                      value={filters.minPrice || ''}
                      onChange={(e) => setFilters({ ...filters, minPrice: e.target.value ? Number(e.target.value) : undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Max Price</label>
                    <input
                      type="number"
                      placeholder="No max"
                      value={filters.maxPrice || ''}
                      onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Bedrooms */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">Bedrooms</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Min Beds</label>
                    <select
                      value={filters.minBeds || ''}
                      onChange={(e) => setFilters({ ...filters, minBeds: e.target.value ? Number(e.target.value) : undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">Any</option>
                      {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n}+</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Max Beds</label>
                    <select
                      value={filters.maxBeds || ''}
                      onChange={(e) => setFilters({ ...filters, maxBeds: e.target.value ? Number(e.target.value) : undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">Any</option>
                      {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Bathrooms */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">Bathrooms</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Min Baths</label>
                    <select
                      value={filters.minBaths || ''}
                      onChange={(e) => setFilters({ ...filters, minBaths: e.target.value ? Number(e.target.value) : undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">Any</option>
                      {[1, 1.5, 2, 2.5, 3, 3.5, 4].map(n => <option key={n} value={n}>{n}+</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Max Baths</label>
                    <select
                      value={filters.maxBaths || ''}
                      onChange={(e) => setFilters({ ...filters, maxBaths: e.target.value ? Number(e.target.value) : undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">Any</option>
                      {[1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Square Footage */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">Square Feet</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Min Sqft</label>
                    <input
                      type="number"
                      placeholder="No min"
                      value={filters.minSqft || ''}
                      onChange={(e) => setFilters({ ...filters, minSqft: e.target.value ? Number(e.target.value) : undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Max Sqft</label>
                    <input
                      type="number"
                      placeholder="No max"
                      value={filters.maxSqft || ''}
                      onChange={(e) => setFilters({ ...filters, maxSqft: e.target.value ? Number(e.target.value) : undefined })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">Property Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Single Family', 'Townhome', 'Condo', 'Multi-Family'].map((type) => (
                    <label key={type} className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={filters.propertyTypes?.includes(type) || false}
                        onChange={(e) => {
                          const types = filters.propertyTypes || [];
                          if (e.target.checked) {
                            setFilters({ ...filters, propertyTypes: [...types, type] });
                          } else {
                            setFilters({ ...filters, propertyTypes: types.filter(t => t !== type) });
                          }
                        }}
                        className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">Amenities</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={filters.hasPool || false}
                      onChange={(e) => setFilters({ ...filters, hasPool: e.target.checked ? true : undefined })}
                      className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">Pool</span>
                  </label>
                  <label className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={filters.quickMoveIn || false}
                      onChange={(e) => setFilters({ ...filters, quickMoveIn: e.target.checked ? true : undefined })}
                      className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">Quick Move-In</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-gray-200 flex space-x-3">
              <button
                onClick={clearFilters}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50"
              >
                Clear All
              </button>
              <button
                onClick={applyFilters}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-medium hover:from-amber-600 hover:to-amber-700"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            <button
              onClick={() => router.push('/homefeed')}
              className="flex flex-col items-center p-2 text-gray-600 hover:text-gray-900"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </button>
            <button className="flex flex-col items-center p-2 text-amber-600">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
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
              onClick={() => {
                const profileRoute = user?.role === 'buyer' ? '/homefeed/buyer/profile' :
                                    user?.role === 'builder' ? '/homefeed/builder/profile' :
                                    user?.role === 'community' ? '/homefeed/community/profile' :
                                    user?.role === 'salesrep' ? '/homefeed/sales/profile' :
                                    '/homefeed/admin/profile';
                router.push(profileRoute);
              }}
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
