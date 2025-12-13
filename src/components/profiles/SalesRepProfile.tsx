'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

/**
 * SALES REP PROFILE COMPONENT
 *
 * Public profile view for sales representatives.
 *
 * Features (Placeholder - to be enhanced with iOS structure):
 * - Header: Cover photo + avatar, name, company, verified badge
 * - ViewMode: Owner (edit mode) vs Visitor (follow/contact mode)
 * - Professional info: Credentials, specializations, service areas
 * - Performance stats: Sales count, client reviews, rating
 * - Active listings and territories
 * - Contact information
 *
 * TODO: Align with iOS SalesRepView.swift structure when available
 *
 * Props:
 * - profileId: Sales rep public ID
 * - isOwner: Whether current user owns this profile
 * - data: Sales rep profile data
 */

interface SalesRepProfileProps {
  profileId: string;
  isOwner: boolean;
  data: any;
}

export default function SalesRepProfile({ profileId, isOwner, data }: SalesRepProfileProps) {
  const router = useRouter();
  const [isFollowing, setIsFollowing] = useState(false);
  const [salesRepData, setSalesRepData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSalesRepData();
  }, [profileId]);

  const loadSalesRepData = async () => {
    try {
      setLoading(true);

      // TODO: Replace with actual API call
      // const response = await fetch(`/api/v1/sales-reps/${profileId}/profile`);
      // const data = await response.json();

      // Mock data
      const mockData = {
        publicId: profileId,
        firstName: 'Sarah',
        lastName: 'Johnson',
        avatar: null,
        coverPhoto: null,
        verified: true,
        followers: 842,
        company: {
          name: 'Premier Homes',
          logo: null,
        },
        title: 'Senior Sales Representative',
        bio: 'Helping families find their dream homes in Austin for over 10 years. Specializing in new construction and master-planned communities.',
        credentials: [
          { id: '1', name: 'Licensed Real Estate Agent', number: 'TX-98765' },
          { id: '2', name: 'Certified New Home Specialist', org: 'NAHB' },
        ],
        specializations: ['New Construction', 'First-Time Buyers', 'Investment Properties'],
        serviceAreas: ['Austin', 'Round Rock', 'Cedar Park', 'Georgetown'],
        stats: {
          totalSales: 127,
          activeListings: 18,
          avgRating: 4.9,
          responseTime: '< 1 hour',
        },
        testimonials: [
          {
            id: '1',
            author: 'Michael Thompson',
            rating: 5,
            text: 'Sarah made our home buying experience incredibly smooth. Highly recommended!',
            date: '2024-11-15',
          },
          {
            id: '2',
            author: 'Jennifer Lee',
            rating: 5,
            text: 'Professional, knowledgeable, and always available. Great experience!',
            date: '2024-10-22',
          },
        ],
        activeProperties: [
          {
            id: 'prop1',
            name: '789 Willow Drive',
            image: null,
            price: 495000,
            beds: 4,
            baths: 3,
            sqft: 2920,
            community: 'Silverstone Ranch',
          },
          {
            id: 'prop2',
            name: '321 Pine Street',
            image: null,
            price: 425000,
            beds: 3,
            baths: 2.5,
            sqft: 2350,
            community: 'Oak Ridge',
          },
        ],
      };

      setSalesRepData(mockData);
      setIsFollowing(false); // TODO: Get from user's follows
    } catch (error) {
      console.error('Error loading sales rep data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    setIsFollowing(!isFollowing);
  };

  const handleContact = () => {
    console.log('Contact sales rep');
  };

  const handleEdit = () => {
    router.push(`/homefeed/sales/profile/edit`);
  };

  if (loading || !salesRepData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Cover Photo */}
      <div className="bg-white">
        {/* Cover Photo */}
        <div className="relative w-full h-[200px] bg-gradient-to-br from-purple-500 to-purple-700">
          {salesRepData.coverPhoto ? (
            <Image src={salesRepData.coverPhoto} alt="Cover" fill className="object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg
                className="w-20 h-20 text-white opacity-50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Avatar + Info */}
        <div className="relative px-6 pb-6">
          {/* Overlapping Avatar */}
          <div className="absolute -top-[55px] left-6">
            <div className="relative w-[110px] h-[110px] rounded-full border-4 border-white bg-white shadow-lg overflow-hidden">
              {salesRepData.avatar ? (
                <Image
                  src={salesRepData.avatar}
                  alt={`${salesRepData.firstName} ${salesRepData.lastName}`}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                  <span className="text-3xl font-bold text-purple-700">
                    {salesRepData.firstName.charAt(0)}
                    {salesRepData.lastName.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end items-center gap-3 pt-4">
            {isOwner ? (
              <button
                onClick={handleEdit}
                className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                Edit
              </button>
            ) : (
              <>
                <button
                  onClick={handleFollow}
                  className={`px-6 py-2 rounded-lg transition-colors ${
                    isFollowing
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-amber-600 text-white hover:bg-amber-700'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
                <button
                  onClick={handleContact}
                  className="px-6 py-2 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Contact
                </button>
              </>
            )}
          </div>

          {/* Name + Verified */}
          <div className="mt-4 flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">
              {salesRepData.firstName} {salesRepData.lastName}
            </h1>
            {salesRepData.verified && (
              <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            )}
          </div>

          {/* Title + Company */}
          <div className="mt-2 flex items-center gap-2 text-gray-600">
            <span className="font-medium">{salesRepData.title}</span>
            <span>at</span>
            <span className="font-semibold text-gray-900">{salesRepData.company.name}</span>
          </div>

          {/* Followers */}
          <div className="mt-2 text-sm text-gray-600">
            <span className="font-semibold text-gray-900">{salesRepData.followers.toLocaleString()}</span>{' '}
            followers
          </div>

          {/* Bio */}
          {salesRepData.bio && <p className="mt-4 text-gray-700 leading-relaxed">{salesRepData.bio}</p>}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Performance Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{salesRepData.stats.totalSales}</div>
              <div className="text-sm text-gray-600 mt-1">Total Sales</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{salesRepData.stats.activeListings}</div>
              <div className="text-sm text-gray-600 mt-1">Active Listings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{salesRepData.stats.avgRating}</div>
              <div className="text-sm text-gray-600 mt-1">Avg Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{salesRepData.stats.responseTime}</div>
              <div className="text-sm text-gray-600 mt-1">Response Time</div>
            </div>
          </div>
        </div>

        {/* Specializations */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Specializations</h2>
          <div className="flex flex-wrap gap-2">
            {salesRepData.specializations.map((spec: string, index: number) => (
              <span
                key={index}
                className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Service Areas */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Service Areas</h2>
          <div className="flex flex-wrap gap-2">
            {salesRepData.serviceAreas.map((area: string, index: number) => (
              <span
                key={index}
                className="px-4 py-2 bg-gray-100 text-gray-800 rounded-lg text-sm font-medium flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Active Properties */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Current Listings</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {salesRepData.activeProperties.map((property: any) => (
              <div
                key={property.id}
                className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => (window.location.href = `/property/${property.id}`)}
              >
                <div className="aspect-video bg-gray-200">
                  {property.image ? (
                    <Image src={property.image} alt={property.name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <svg
                        className="w-16 h-16 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                        />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="text-xl font-bold text-gray-900 mb-1">
                    ${property.price.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    {property.beds} beds • {property.baths} baths • {property.sqft.toLocaleString()} sqft
                  </div>
                  <div className="text-sm text-purple-600 font-medium">{property.community}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credentials */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Credentials</h2>
          <div className="space-y-3">
            {salesRepData.credentials.map((credential: any) => (
              <div key={credential.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-900">{credential.name}</span>
                <span className="text-sm text-gray-600">{credential.number || credential.org}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Client Testimonials */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Client Testimonials</h2>
          <div className="space-y-4">
            {salesRepData.testimonials.map((testimonial: any) => (
              <div key={testimonial.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-700 mb-2">{testimonial.text}</p>
                <div className="text-sm text-gray-500">
                  {new Date(testimonial.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
