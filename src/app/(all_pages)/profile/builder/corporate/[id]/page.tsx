'use client';

/**
 * PUBLIC BUILDER PROFILE PAGE WITH LOT STATISTICS
 *
 * Displays builder information and all lots assigned to the builder
 * - Builder company information
 * - Lot statistics (total, available, reserved, sold, etc.)
 * - Table of all assigned lots across all communities/phases
 * - Filterable and searchable lot list
 */

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { buildersService } from '@/services/api/builders.service';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Globe,
  Star,
  Home,
  DollarSign,
  Bed,
  Bath,
  Ruler,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react';

export default function BuilderProfileWithLotsPage() {
  const params = useParams();
  const router = useRouter();
  const builderId = params.id as string;

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Fetch builder profile
  const { data: builder, isLoading: builderLoading } = useQuery({
    queryKey: ['builder', builderId],
    queryFn: () => buildersService.getBuilder(builderId),
  });

  // Fetch builder lots
  const { data: lotsData, isLoading: lotsLoading } = useQuery({
    queryKey: ['builder-lots', builderId],
    queryFn: () => buildersService.getBuilderLots(builderId),
  });

  const lots = lotsData?.items || [];
  const statistics = lotsData?.statistics || {
    total: 0,
    available: 0,
    reserved: 0,
    sold: 0,
    unavailable: 0,
    on_hold: 0,
  };

  // Filter lots
  const filteredLots = lots.filter((lot: any) => {
    const matchesSearch = searchQuery
      ? lot.lot_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lot.model?.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesStatus = statusFilter === 'all' || lot.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const isLoading = builderLoading || lotsLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-artitec-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading builder profile...</p>
        </div>
      </div>
    );
  }

  if (!builder) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Builder Not Found</h3>
          <p className="text-gray-600 mb-4">The builder you're looking for doesn't exist.</p>
          <button
            onClick={() => router.back()}
            className="px-4 py-2 bg-artitec-gold text-white rounded-lg hover:bg-artitec-bronze transition-colors"
          >
            Go Back
          </button>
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
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {builder.companyName || builder.displayName}
                </h1>
                <p className="text-sm text-gray-500">Builder Profile</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Builder Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Builder Card */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              {/* Logo */}
              <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-artitec-gold/10 to-artitec-gold/20 flex items-center justify-center mx-auto mb-4 border-2 border-white shadow-sm">
                {builder.logo || builder.profileImage ? (
                  <img
                    src={builder.logo || builder.profileImage}
                    alt={builder.companyName}
                    className="w-16 h-16 object-contain"
                  />
                ) : (
                  <span className="text-3xl font-bold text-artitec-gold">
                    {builder.companyName?.charAt(0) || 'B'}
                  </span>
                )}
              </div>

              <h2 className="text-xl font-bold text-gray-900 text-center mb-2">
                {builder.companyName || builder.displayName}
              </h2>

              {builder.rating && (
                <div className="flex items-center justify-center space-x-1 mb-4">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-lg font-medium text-gray-700">
                    {builder.rating.toFixed(1)}
                  </span>
                  {builder.reviewCount && (
                    <span className="text-sm text-gray-500">
                      ({builder.reviewCount} reviews)
                    </span>
                  )}
                </div>
              )}

              {/* Bio */}
              {builder.bio && (
                <p className="text-sm text-gray-600 mb-4 text-center">{builder.bio}</p>
              )}

              {/* Contact Info */}
              <div className="space-y-2 border-t pt-4">
                {builder.phoneNumber && (
                  <a
                    href={`tel:${builder.phoneNumber}`}
                    className="flex items-center text-sm text-gray-600 hover:text-artitec-gold transition-colors"
                  >
                    <Phone className="w-4 h-4 mr-2 text-artitec-gold" />
                    {builder.phoneNumber}
                  </a>
                )}
                {builder.email && (
                  <a
                    href={`mailto:${builder.email}`}
                    className="flex items-center text-sm text-gray-600 hover:text-artitec-gold transition-colors"
                  >
                    <Mail className="w-4 h-4 mr-2 text-artitec-gold" />
                    {builder.email}
                  </a>
                )}
                {builder.website && (
                  <a
                    href={builder.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm text-gray-600 hover:text-artitec-gold transition-colors"
                  >
                    <Globe className="w-4 h-4 mr-2 text-artitec-gold" />
                    {builder.website.replace('https://', '')}
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                )}
              </div>

              {/* Specialties */}
              {builder.specialties && builder.specialties.length > 0 && (
                <div className="border-t pt-4 mt-4">
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {builder.specialties.map((specialty: string, index: number) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-artitec-gold/5 text-artitec-bronze text-xs font-medium rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Statistics Card */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Lot Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-600 text-sm">Total Lots</span>
                  <span className="text-xl font-bold text-gray-900">{statistics.total}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-600 text-sm flex items-center">
                    <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                    Available
                  </span>
                  <span className="text-lg font-bold text-green-600">{statistics.available}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-600 text-sm flex items-center">
                    <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
                    Reserved
                  </span>
                  <span className="text-lg font-bold text-yellow-600">{statistics.reserved}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-600 text-sm flex items-center">
                    <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
                    Sold
                  </span>
                  <span className="text-lg font-bold text-blue-600">{statistics.sold}</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-gray-600 text-sm flex items-center">
                    <span className="w-3 h-3 bg-gray-500 rounded-full mr-2"></span>
                    Unavailable
                  </span>
                  <span className="text-lg font-bold text-gray-600">{statistics.unavailable}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm flex items-center">
                    <span className="w-3 h-3 bg-orange-500 rounded-full mr-2"></span>
                    On Hold
                  </span>
                  <span className="text-lg font-bold text-orange-600">{statistics.on_hold}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Assigned Lots */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search lots by number or model..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-artitec-gold focus:border-transparent"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-artitec-gold focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Sold</option>
                  <option value="unavailable">Unavailable</option>
                  <option value="on_hold">On Hold</option>
                </select>
              </div>
            </div>

            {/* Lots List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">
                  Assigned Lots ({filteredLots.length})
                </h2>
              </div>

              {filteredLots.length === 0 ? (
                <div className="p-8 text-center">
                  <Home className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">
                    {searchQuery || statusFilter !== 'all'
                      ? 'No lots match your filters'
                      : 'No lots assigned to this builder yet'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Lot #
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Model
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Specs
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Price
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredLots.map((lot: any) => (
                        <tr key={lot.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {lot.lot_number}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <LotStatusBadge status={lot.status} />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {lot.model || '-'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-3 text-sm text-gray-600">
                              {lot.bedrooms && (
                                <span className="flex items-center">
                                  <Bed className="w-4 h-4 mr-1" />
                                  {lot.bedrooms}
                                </span>
                              )}
                              {lot.bathrooms && (
                                <span className="flex items-center">
                                  <Bath className="w-4 h-4 mr-1" />
                                  {lot.bathrooms}
                                </span>
                              )}
                              {lot.square_footage && (
                                <span className="flex items-center">
                                  <Ruler className="w-4 h-4 mr-1" />
                                  {lot.square_footage.toLocaleString()} sq ft
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {lot.price
                                ? `$${parseFloat(lot.price).toLocaleString()}`
                                : '-'}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/**
 * Lot Status Badge Component
 */
function LotStatusBadge({ status }: { status: string }) {
  const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    available: { bg: 'bg-green-100', text: 'text-green-800', label: 'Available' },
    reserved: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Reserved' },
    sold: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Sold' },
    unavailable: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Unavailable' },
    on_hold: { bg: 'bg-orange-100', text: 'text-orange-800', label: 'On Hold' },
  };

  const config = statusConfig[status] || statusConfig.available;

  return (
    <span
      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${config.bg} ${config.text}`}
    >
      {config.label}
    </span>
  );
}
