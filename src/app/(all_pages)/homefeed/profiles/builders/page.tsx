'use client';

/**
 * BUILDERS LIST PAGE
 *
 * Grid view of all builders with management capabilities
 * - List all registered builders
 * - Search and filter builders
 * - View builder details
 * - Navigate to builder profiles
 * - Quick stats and information
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { buildersService } from '@/services/api/builders.service';
import { BuilderProfile } from '@/types/api';
import {
  Building2,
  MapPin,
  Star,
  Phone,
  Mail,
  Globe,
  Search,
  Filter,
  BadgeCheck,
  Home,
  Users,
} from 'lucide-react';

export default function BuildersPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch builders
  const { data: buildersData, isLoading, error } = useQuery({
    queryKey: ['builders', currentPage],
    queryFn: () => buildersService.getBuilders(currentPage, 20),
  });

  const builders = buildersData?.builders || [];
  const totalPages = buildersData?.pages || 1;

  // Filter builders by search query
  const filteredBuilders = builders.filter((builder) => {
    const query = searchQuery.toLowerCase();
    return (
      builder.companyName?.toLowerCase().includes(query) ||
      builder.displayName?.toLowerCase().includes(query) ||
      builder.specialties?.some((s) => s.toLowerCase().includes(query))
    );
  });

  const handleBuilderClick = (builderId: string) => {
    router.push(`/homefeed/profiles/builder/${builderId}`);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 max-w-md">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Failed to Load Builders
            </h3>
            <p className="text-gray-600 mb-4">
              There was an error loading the builders list.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-artitec-gold text-white rounded-lg hover:bg-artitec-bronze transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Builders</h1>
                <p className="text-sm text-gray-500">
                  {isLoading ? 'Loading...' : `${filteredBuilders.length} builders`}
                </p>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search builders..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-artitec-gold focus:border-transparent w-64"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-artitec-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Loading builders...</p>
            </div>
          </div>
        ) : filteredBuilders.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {searchQuery ? 'No builders found' : 'No builders yet'}
            </h3>
            <p className="text-gray-600">
              {searchQuery
                ? 'Try adjusting your search criteria'
                : 'Builders will appear here once they register'}
            </p>
          </div>
        ) : (
          <>
            {/* Builders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredBuilders.map((builder) => (
                <BuilderCard
                  key={builder.id}
                  builder={builder}
                  onClick={() => handleBuilderClick(builder.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

/**
 * Builder Card Component
 */
interface BuilderCardProps {
  builder: BuilderProfile;
  onClick: () => void;
}

function BuilderCard({ builder, onClick }: BuilderCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md hover:border-artitec-gold transition-all cursor-pointer group"
    >
      {/* Header with Logo */}
      <div className="flex items-start space-x-4 mb-4">
        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-artitec-gold/10 to-artitec-gold/20 flex items-center justify-center flex-shrink-0 border-2 border-white shadow-sm group-hover:border-artitec-gold transition-colors">
          {builder.logo || builder.profileImage ? (
            <img
              src={builder.logo || builder.profileImage}
              alt={builder.companyName}
              className="w-12 h-12 object-contain"
            />
          ) : (
            <span className="text-2xl font-bold text-artitec-gold">
              {builder.companyName?.charAt(0) || 'B'}
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 truncate mb-1 group-hover:text-artitec-gold transition-colors">
            {builder.companyName || builder.displayName}
          </h3>
          {builder.rating && (
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium text-gray-700">
                {builder.rating.toFixed(1)}
              </span>
              {builder.reviewCount && (
                <span className="text-sm text-gray-500">
                  ({builder.reviewCount})
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bio/Description */}
      {builder.bio && (
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">{builder.bio}</p>
      )}

      {/* Specialties */}
      {builder.specialties && builder.specialties.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {builder.specialties.slice(0, 3).map((specialty, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-artitec-gold/5 text-artitec-bronze text-xs font-medium rounded-full"
            >
              {specialty}
            </span>
          ))}
          {builder.specialties.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
              +{builder.specialties.length - 3} more
            </span>
          )}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
        {builder.propertyCount !== undefined && (
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Home className="w-4 h-4 text-artitec-gold" />
            </div>
            <p className="text-lg font-bold text-gray-900">
              {builder.propertyCount}
            </p>
            <p className="text-xs text-gray-500">Properties</p>
          </div>
        )}
        {builder.yearsInBusiness !== undefined && (
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Building2 className="w-4 h-4 text-artitec-gold" />
            </div>
            <p className="text-lg font-bold text-gray-900">
              {builder.yearsInBusiness}
            </p>
            <p className="text-xs text-gray-500">Years</p>
          </div>
        )}
        {builder.followersCount !== undefined && (
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Users className="w-4 h-4 text-artitec-gold" />
            </div>
            <p className="text-lg font-bold text-gray-900">
              {builder.followersCount}
            </p>
            <p className="text-xs text-gray-500">Followers</p>
          </div>
        )}
      </div>

      {/* Contact Info (minimal) */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        {builder.phoneNumber && (
          <div className="flex items-center text-gray-500">
            <Phone className="w-4 h-4 mr-1" />
          </div>
        )}
        {builder.email && (
          <div className="flex items-center text-gray-500">
            <Mail className="w-4 h-4 mr-1" />
          </div>
        )}
        {builder.website && (
          <div className="flex items-center text-gray-500">
            <Globe className="w-4 h-4 mr-1" />
          </div>
        )}
        <div className="ml-auto">
          <span className="text-sm text-artitec-gold font-medium group-hover:underline">
            View Profile →
          </span>
        </div>
      </div>
    </div>
  );
}
