'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface SavedProperty {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  propertyType: string;
  imageUrl?: string;
  builder: {
    id: string;
    name: string;
    logo?: string;
  };
  community?: {
    id: string;
    name: string;
  };
  savedDate: string;
  status: 'available' | 'pending' | 'sold';
}

type SortOption = 'recent' | 'price_low' | 'price_high' | 'size_low' | 'size_high';
type FilterOption = 'all' | 'available' | 'pending' | 'sold';

export default function SavedPropertiesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [properties, setProperties] = useState<SavedProperty[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<SavedProperty[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  const [filterBy, setFilterBy] = useState<FilterOption>('all');
  const [selectedView, setSelectedView] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (user.role !== 'buyer') {
      router.push(`/homefeed/${user.role}`);
      return;
    }

    loadSavedProperties();
  }, [user, router]);

  useEffect(() => {
    applyFiltersAndSort();
  }, [properties, sortBy, filterBy]);

  const loadSavedProperties = async () => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/buyer/saved-properties', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to load saved properties');
      }

      const data = await response.json();
      setProperties(data);
    } catch (err) {
      console.error('Error loading saved properties:', err);
      // Use mock data for now
      setProperties([
        {
          id: '1',
          title: 'Modern Family Home',
          address: '123 Oak Street',
          city: 'Austin',
          state: 'TX',
          zip: '78701',
          price: 425000,
          bedrooms: 4,
          bathrooms: 3,
          squareFeet: 2450,
          propertyType: 'single_family',
          builder: {
            id: 'b1',
            name: 'Highland Homes',
          },
          community: {
            id: 'c1',
            name: 'Oakwood Estates',
          },
          savedDate: '2024-12-10',
          status: 'available',
        },
        {
          id: '2',
          title: 'Luxury Townhouse',
          address: '456 River Road',
          city: 'Round Rock',
          state: 'TX',
          zip: '78664',
          price: 385000,
          bedrooms: 3,
          bathrooms: 2.5,
          squareFeet: 2100,
          propertyType: 'townhouse',
          builder: {
            id: 'b2',
            name: 'Taylor Morrison',
          },
          community: {
            id: 'c2',
            name: 'Riverside Commons',
          },
          savedDate: '2024-12-08',
          status: 'available',
        },
        {
          id: '3',
          title: 'Spacious Corner Lot Home',
          address: '789 Park Avenue',
          city: 'Cedar Park',
          state: 'TX',
          zip: '78613',
          price: 475000,
          bedrooms: 5,
          bathrooms: 3.5,
          squareFeet: 3200,
          propertyType: 'single_family',
          builder: {
            id: 'b3',
            name: 'Pulte Homes',
          },
          community: {
            id: 'c3',
            name: 'Highland Park',
          },
          savedDate: '2024-12-05',
          status: 'pending',
        },
        {
          id: '4',
          title: 'Cozy Starter Home',
          address: '321 Maple Drive',
          city: 'Austin',
          state: 'TX',
          zip: '78702',
          price: 315000,
          bedrooms: 3,
          bathrooms: 2,
          squareFeet: 1850,
          propertyType: 'single_family',
          builder: {
            id: 'b4',
            name: 'DR Horton',
          },
          savedDate: '2024-12-03',
          status: 'available',
        },
        {
          id: '5',
          title: 'Executive Estate',
          address: '555 Villa Lane',
          city: 'Austin',
          state: 'TX',
          zip: '78703',
          price: 650000,
          bedrooms: 5,
          bathrooms: 4,
          squareFeet: 4100,
          propertyType: 'single_family',
          builder: {
            id: 'b5',
            name: 'Ashton Woods',
          },
          community: {
            id: 'c4',
            name: 'Villa Estates',
          },
          savedDate: '2024-12-01',
          status: 'sold',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...properties];

    // Apply filter
    if (filterBy !== 'all') {
      filtered = filtered.filter(p => p.status === filterBy);
    }

    // Apply sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'recent':
          return new Date(b.savedDate).getTime() - new Date(a.savedDate).getTime();
        case 'price_low':
          return a.price - b.price;
        case 'price_high':
          return b.price - a.price;
        case 'size_low':
          return a.squareFeet - b.squareFeet;
        case 'size_high':
          return b.squareFeet - a.squareFeet;
        default:
          return 0;
      }
    });

    setFilteredProperties(filtered);
  };

  const handleUnsave = async (propertyId: string) => {
    try {
      // TODO: Replace with actual API call
      await fetch(`/api/buyer/saved-properties/${propertyId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      setProperties(properties.filter(p => p.id !== propertyId));
    } catch (err) {
      console.error('Error removing saved property:', err);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          <p className="mt-4 text-gray-600">Loading saved properties...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/homefeed/buyer')}
                className="text-gray-600 hover:text-gray-900"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Saved Properties</h1>
                <p className="text-sm text-gray-600 mt-1">
                  {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} saved
                </p>
              </div>
            </div>

            {/* View Toggle */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setSelectedView('grid')}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  selectedView === 'grid'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setSelectedView('list')}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  selectedView === 'list'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Filters and Sort */}
          <div className="flex flex-wrap gap-4">
            {/* Filter Tabs */}
            <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setFilterBy('all')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  filterBy === 'all'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                All ({properties.length})
              </button>
              <button
                onClick={() => setFilterBy('available')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  filterBy === 'available'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Available ({properties.filter(p => p.status === 'available').length})
              </button>
              <button
                onClick={() => setFilterBy('pending')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  filterBy === 'pending'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Pending ({properties.filter(p => p.status === 'pending').length})
              </button>
              <button
                onClick={() => setFilterBy('sold')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  filterBy === 'sold'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Sold ({properties.filter(p => p.status === 'sold').length})
              </button>
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="recent">Recently Saved</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="size_low">Size: Small to Large</option>
              <option value="size_high">Size: Large to Small</option>
            </select>
          </div>
        </div>
      </div>

      {/* Properties Grid/List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredProperties.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No saved properties</h3>
            <p className="mt-2 text-sm text-gray-500">
              {filterBy !== 'all'
                ? `You don't have any ${filterBy} properties saved.`
                : "Start exploring and save your favorite properties!"}
            </p>
            <button
              onClick={() => router.push('/homefeed/explore')}
              className="mt-6 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors"
            >
              Explore Properties
            </button>
          </div>
        ) : selectedView === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                {/* Property Image */}
                <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300">
                  <div className="absolute top-3 right-3 z-10">
                    <button
                      onClick={() => handleUnsave(property.id)}
                      className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                      title="Remove from saved"
                    >
                      <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                  {property.status !== 'available' && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        property.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-800 text-white'
                      }`}>
                        {property.status.toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>

                {/* Property Details */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{property.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    {property.address}, {property.city}, {property.state} {property.zip}
                  </p>

                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      {property.bedrooms} bd
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {property.bathrooms} ba
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                      </svg>
                      {formatNumber(property.squareFeet)} sqft
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-2xl font-bold text-amber-600">{formatCurrency(property.price)}</p>
                      <p className="text-xs text-gray-500 mt-1">by {property.builder.name}</p>
                    </div>
                    <button
                      onClick={() => router.push(`/property/${property.id}`)}
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-6">
                  {/* Property Image */}
                  <div className="relative w-48 h-32 flex-shrink-0 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden">
                    {property.status !== 'available' && (
                      <div className="absolute top-2 left-2 z-10">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          property.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-800 text-white'
                        }`}>
                          {property.status.toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Property Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{property.title}</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          {property.address}, {property.city}, {property.state} {property.zip}
                        </p>
                        <div className="flex items-center space-x-6 text-sm text-gray-600 mb-3">
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            {property.bedrooms} Bedrooms
                          </span>
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {property.bathrooms} Bathrooms
                          </span>
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                            </svg>
                            {formatNumber(property.squareFeet)} sqft
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">
                          Builder: {property.builder.name}
                          {property.community && ` • Community: ${property.community.name}`}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-amber-600">{formatCurrency(property.price)}</p>
                        </div>
                        <button
                          onClick={() => handleUnsave(property.id)}
                          className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                          title="Remove from saved"
                        >
                          <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center space-x-3">
                      <button
                        onClick={() => router.push(`/property/${property.id}`)}
                        className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => router.push(`/homefeed/buyer/tours?schedule=${property.id}`)}
                        className="px-6 py-2 bg-white border border-gray-300 hover:border-amber-600 hover:text-amber-600 text-gray-700 font-medium rounded-lg transition-colors"
                      >
                        Schedule Tour
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
