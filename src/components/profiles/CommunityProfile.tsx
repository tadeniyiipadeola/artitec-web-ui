'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

/**
 * COMMUNITY PROFILE COMPONENT
 *
 * Aligned with iOS CommunityProfileView.swift structure
 *
 * Features:
 * - Header: Cover photo + overlapping logo, name, followers, verified badge
 * - ViewMode: Resident (edit mode) vs Visitor (follow/contact mode)
 * - 4 Tabs: Info, Threads, Updates & Awards, Phases
 * - Info Tab Sections: Video, Facts, Map, Amenities, Gallery, Schools, Builders, Admins
 *
 * Props:
 * - profileId: Community public ID
 * - isOwner: Whether current user owns this profile (resident mode)
 * - data: Community profile data
 */

interface CommunityProfileProps {
  profileId: string;
  isOwner: boolean;
  data: any;
}

type Tab = 'info' | 'threads' | 'updates' | 'phases';

export default function CommunityProfile({ profileId, isOwner, data }: CommunityProfileProps) {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<Tab>('info');
  const [isFollowing, setIsFollowing] = useState(false);
  const [showFullAbout, setShowFullAbout] = useState(false);
  const [communityData, setCommunityData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCommunityData();
  }, [profileId]);

  const loadCommunityData = async () => {
    try {
      setLoading(true);

      // ============================================================
      // COMMUNITY PROFILE DATA LOADER
      // ============================================================
      // API call: GET /v1/communities/{publicId}/profile
      // Returns complete community profile with all sections
      // ============================================================

      // TODO: Replace with actual API call
      // const response = await fetch(`/api/v1/communities/${profileId}/profile`);
      // const data = await response.json();

      // Mock data matching iOS structure
      const mockData = {
        publicId: profileId,
        name: 'Silverstone Ranch',
        logo: null,
        coverPhoto: null,
        verified: true,
        followers: 2847,
        following: 142,
        location: {
          city: 'Austin',
          state: 'TX',
          address: '12345 Ranch Road',
          coordinates: { lat: 30.2672, lng: -97.7431 },
        },
        about:
          'Silverstone Ranch is a master-planned community featuring resort-style amenities, top-rated schools, and convenient access to major highways. Experience luxury living in the heart of Texas Hill Country.',
        introVideo: {
          url: 'https://example.com/video.mp4',
          thumbnail: null,
        },
        facts: [
          { icon: '🏠', label: 'Total Homes', value: '450' },
          { icon: '📐', label: 'Lot Sizes', value: '5,000 - 12,000 sq ft' },
          { icon: '💰', label: 'Price Range', value: '$350K - $750K' },
          { icon: '🎓', label: 'School District', value: 'Round Rock ISD' },
          { icon: '📅', label: 'Year Established', value: '2018' },
          { icon: '✅', label: 'Homes Sold', value: '380 of 450' },
        ],
        amenities: [
          {
            id: '1',
            name: 'Resort Pool & Splash Pad',
            icon: '🏊',
            photos: [null, null, null],
          },
          { id: '2', name: 'Fitness Center', icon: '💪', photos: [null, null] },
          { id: '3', name: 'Tennis Courts', icon: '🎾', photos: [null] },
          { id: '4', name: 'Dog Park', icon: '🐕', photos: [null, null] },
          { id: '5', name: 'Playground', icon: '🎪', photos: [null, null, null] },
          { id: '6', name: 'Walking Trails', icon: '🚶', photos: [null] },
        ],
        gallery: [null, null, null, null, null, null, null, null],
        schools: [
          {
            id: '1',
            name: 'Silverstone Elementary',
            type: 'Elementary',
            rating: 9,
            distance: '0.5 mi',
          },
          {
            id: '2',
            name: 'Canyon Ridge Middle School',
            type: 'Middle School',
            rating: 8,
            distance: '1.2 mi',
          },
          { id: '3', name: 'Round Rock High School', type: 'High School', rating: 9, distance: '2.1 mi' },
        ],
        builders: [
          {
            id: 'build1',
            name: 'Pulte Homes',
            logo: null,
            verified: true,
            activeHomes: 12,
            priceRange: '$350K - $550K',
          },
          {
            id: 'build2',
            name: 'David Weekley Homes',
            logo: null,
            verified: true,
            activeHomes: 8,
            priceRange: '$450K - $650K',
          },
          {
            id: 'build3',
            name: 'Taylor Morrison',
            logo: null,
            verified: true,
            activeHomes: 5,
            priceRange: '$500K - $750K',
          },
        ],
        admins: [
          { id: 'admin1', name: 'Sarah Johnson', role: 'Community Manager', avatar: null },
          { id: 'admin2', name: 'Mike Davis', role: 'HOA President', avatar: null },
        ],
        threads: [
          {
            id: '1',
            title: 'New Pool Hours - Summer 2025',
            author: 'Sarah Johnson',
            replies: 24,
            lastActive: '2 hours ago',
          },
          {
            id: '2',
            title: 'Upcoming Community Events',
            author: 'Mike Davis',
            replies: 15,
            lastActive: '5 hours ago',
          },
        ],
        updates: [
          {
            id: '1',
            title: 'Fourth of July Celebration',
            date: '2025-07-04',
            time: '6:00 PM',
            location: 'Community Pool',
          },
          {
            id: '2',
            title: 'Movie Night Under the Stars',
            date: '2025-07-15',
            time: '8:00 PM',
            location: 'Amphitheater',
          },
        ],
        awards: [
          { id: '1', title: 'Best Master-Planned Community 2024', org: 'Austin Real Estate Council' },
          { id: '2', title: 'Top Amenities Award', org: 'Texas Homebuilders Association' },
        ],
        phases: [
          {
            id: '1',
            name: 'Phase 1 - Completed',
            status: 'completed',
            totalLots: 150,
            soldLots: 150,
            availableLots: 0,
          },
          {
            id: '2',
            name: 'Phase 2 - Active',
            status: 'active',
            totalLots: 180,
            soldLots: 155,
            availableLots: 25,
          },
          {
            id: '3',
            name: 'Phase 3 - Coming Soon',
            status: 'planned',
            totalLots: 120,
            soldLots: 0,
            availableLots: 120,
          },
        ],
      };

      setCommunityData(mockData);
      setIsFollowing(false); // TODO: Get from user's follows
    } catch (error) {
      console.error('Error loading community data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    // TODO: Implement follow/unfollow API call
    setIsFollowing(!isFollowing);
  };

  const handleContact = () => {
    // TODO: Open contact modal or navigate to messages
    console.log('Contact community');
  };

  const handleEdit = () => {
    // Navigate to edit profile page
    router.push(`/homefeed/community/profile/edit`);
  };

  if (loading || !communityData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  const aboutText = communityData.about || '';
  const shouldTruncate = aboutText.length > 150;
  const displayAbout = showFullAbout || !shouldTruncate ? aboutText : `${aboutText.slice(0, 150)}...`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ============================================================ */}
      {/* HEADER - Cover Photo + Overlapping Logo */}
      {/* ============================================================ */}
      <div className="bg-white">
        {/* Cover Photo - 200px height */}
        <div className="relative w-full h-[200px] bg-gradient-to-br from-amber-400 to-amber-600">
          {communityData.coverPhoto ? (
            <Image src={communityData.coverPhoto} alt="Cover" fill className="object-cover" />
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
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Overlapping Logo + Info - Logo positioned -55px from bottom of cover */}
        <div className="relative px-6 pb-6">
          {/* Logo - 110x110 circle, overlapping cover by 55px */}
          <div className="absolute -top-[55px] left-6">
            <div className="relative w-[110px] h-[110px] rounded-full border-4 border-white bg-white shadow-lg overflow-hidden">
              {communityData.logo ? (
                <Image src={communityData.logo} alt={communityData.name} fill className="object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                  <span className="text-3xl font-bold text-amber-700">
                    {communityData.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons - Right aligned */}
          <div className="flex justify-end items-center gap-3 pt-4">
            {isOwner ? (
              // Resident Mode - Edit Button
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
              // Visitor Mode - Follow + Contact Buttons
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

          {/* Community Name + Verified Badge */}
          <div className="mt-4 flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">{communityData.name}</h1>
            {communityData.verified && (
              <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            )}
          </div>

          {/* Followers + Location */}
          <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
            <span>
              <span className="font-semibold text-gray-900">{communityData.followers.toLocaleString()}</span>{' '}
              followers
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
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
              {communityData.location.city}, {communityData.location.state}
            </span>
          </div>

          {/* About Text - Expandable */}
          {aboutText && (
            <div className="mt-4">
              <p className="text-gray-700 leading-relaxed">
                {displayAbout}
                {shouldTruncate && (
                  <button
                    onClick={() => setShowFullAbout(!showFullAbout)}
                    className="text-amber-600 hover:text-amber-700 ml-2 font-medium"
                  >
                    {showFullAbout ? 'Show less' : 'more'}
                  </button>
                )}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* TAB BAR */}
      {/* ============================================================ */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex">
          {(['info', 'threads', 'updates', 'phases'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`flex-1 py-4 text-center font-medium transition-colors relative ${
                selectedTab === tab
                  ? 'text-amber-600'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab === 'info' && 'Info'}
              {tab === 'threads' && 'Threads'}
              {tab === 'updates' && 'Updates & Awards'}
              {tab === 'phases' && 'Phases'}
              {selectedTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-600"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* TAB CONTENT */}
      {/* ============================================================ */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {selectedTab === 'info' && <InfoTab data={communityData} />}
        {selectedTab === 'threads' && <ThreadsTab threads={communityData.threads} />}
        {selectedTab === 'updates' && (
          <UpdatesTab updates={communityData.updates} awards={communityData.awards} />
        )}
        {selectedTab === 'phases' && <PhasesTab phases={communityData.phases} />}
      </div>
    </div>
  );
}

// ============================================================
// INFO TAB COMPONENT
// ============================================================
function InfoTab({ data }: { data: any }) {
  return (
    <div className="space-y-8">
      {/* Intro Video */}
      {data.introVideo && (
        <section className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="aspect-video bg-gray-900 relative">
            {data.introVideo.thumbnail ? (
              <Image
                src={data.introVideo.thumbnail}
                alt="Video thumbnail"
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <svg className="w-20 h-20 text-white opacity-50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Facts & Features */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Facts & Features</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {data.facts.map((fact: any, index: number) => (
            <div key={index} className="text-center">
              <div className="text-3xl mb-2">{fact.icon}</div>
              <div className="text-sm text-gray-600 mb-1">{fact.label}</div>
              <div className="font-semibold text-gray-900">{fact.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Map */}
      <section className="bg-white rounded-lg shadow-sm overflow-hidden">
        <h2 className="text-xl font-bold text-gray-900 p-6 pb-4">Location</h2>
        <div className="relative h-[400px] bg-gray-200">
          {/* TODO: Integrate with map provider (Google Maps, Mapbox, etc.) */}
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <svg
                className="w-16 h-16 text-gray-400 mx-auto mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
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
              <p className="text-gray-600">{data.location.address}</p>
              <p className="text-sm text-gray-500">
                {data.location.city}, {data.location.state}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Amenities</h2>
        <div className="space-y-6">
          {data.amenities.map((amenity: any) => (
            <div key={amenity.id} className="border-b pb-6 last:border-b-0 last:pb-0">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{amenity.icon}</span>
                <h3 className="font-semibold text-gray-900">{amenity.name}</h3>
              </div>
              {amenity.photos && amenity.photos.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {amenity.photos.map((photo: any, idx: number) => (
                    <div key={idx} className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                      {photo ? (
                        <Image src={photo} alt={amenity.name} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-3xl">{amenity.icon}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data.gallery.map((photo: any, index: number) => (
            <div key={index} className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
              {photo ? (
                <Image src={photo} alt={`Gallery ${index + 1}`} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Schools */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Nearby Schools</h2>
        <div className="space-y-4">
          {data.schools.map((school: any) => (
            <div key={school.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h3 className="font-semibold text-gray-900">{school.name}</h3>
                <p className="text-sm text-gray-600">
                  {school.type} • {school.distance}
                </p>
              </div>
              <div className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span className="font-semibold">{school.rating}/10</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partner Builders */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Partner Builders</h2>
        <div className="grid gap-4">
          {data.builders.map((builder: any) => (
            <div
              key={builder.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={() => (window.location.href = `/profile/${builder.id}`)}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-gray-200 flex-shrink-0 overflow-hidden">
                  {builder.logo ? (
                    <Image src={builder.logo} alt={builder.name} width={64} height={64} className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xl font-bold text-gray-500">
                      {builder.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{builder.name}</h3>
                    {builder.verified && (
                      <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    {builder.activeHomes} active homes • {builder.priceRange}
                  </p>
                </div>
              </div>
              <svg
                className="w-6 h-6 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          ))}
        </div>
      </section>

      {/* Community Admins */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Community Admins</h2>
        <div className="grid gap-4">
          {data.admins.map((admin: any) => (
            <div key={admin.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-gray-300 flex-shrink-0 overflow-hidden">
                {admin.avatar ? (
                  <Image src={admin.avatar} alt={admin.name} width={48} height={48} className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-lg font-bold text-gray-600">
                    {admin.name.charAt(0)}
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{admin.name}</h3>
                <p className="text-sm text-gray-600">{admin.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================
// THREADS TAB COMPONENT
// ============================================================
function ThreadsTab({ threads }: { threads: any[] }) {
  return (
    <div className="space-y-4">
      {threads.map((thread) => (
        <div
          key={thread.id}
          className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => (window.location.href = `/homefeed/community/threads/${thread.id}`)}
        >
          <h3 className="font-semibold text-gray-900 mb-2">{thread.title}</h3>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>by {thread.author}</span>
            <span>•</span>
            <span>{thread.replies} replies</span>
            <span>•</span>
            <span>{thread.lastActive}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// UPDATES & AWARDS TAB COMPONENT
// ============================================================
function UpdatesTab({ updates, awards }: { updates: any[]; awards: any[] }) {
  return (
    <div className="space-y-8">
      {/* Upcoming Events */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Upcoming Events</h2>
        <div className="space-y-4">
          {updates.map((event) => (
            <div key={event.id} className="flex gap-4 p-4 bg-amber-50 rounded-lg">
              <div className="flex-shrink-0 text-center">
                <div className="w-16 h-16 bg-amber-600 text-white rounded-lg flex flex-col items-center justify-center">
                  <div className="text-xs font-medium">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                  <div className="text-2xl font-bold">
                    {new Date(event.date).toLocaleDateString('en-US', { day: 'numeric' })}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{event.title}</h3>
                <p className="text-sm text-gray-600">
                  {event.time} • {event.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Awards & Recognition</h2>
        <div className="grid gap-4">
          {awards.map((award) => (
            <div key={award.id} className="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg">
              <div className="text-4xl">🏆</div>
              <div>
                <h3 className="font-semibold text-gray-900">{award.title}</h3>
                <p className="text-sm text-gray-600">{award.org}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================
// PHASES TAB COMPONENT
// ============================================================
function PhasesTab({ phases }: { phases: any[] }) {
  return (
    <div className="space-y-4">
      {phases.map((phase) => (
        <div key={phase.id} className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{phase.name}</h3>
              <p className="text-sm text-gray-600 capitalize">{phase.status}</p>
            </div>
            <div
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                phase.status === 'completed'
                  ? 'bg-green-100 text-green-800'
                  : phase.status === 'active'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {phase.availableLots > 0
                ? `${phase.availableLots} lots available`
                : phase.status === 'completed'
                ? 'Sold Out'
                : 'Coming Soon'}
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>
              Total Lots: <span className="font-semibold text-gray-900">{phase.totalLots}</span>
            </span>
            <span>•</span>
            <span>
              Sold: <span className="font-semibold text-gray-900">{phase.soldLots}</span>
            </span>
            <span>•</span>
            <span>
              Available: <span className="font-semibold text-gray-900">{phase.availableLots}</span>
            </span>
          </div>
          {phase.availableLots > 0 && (
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-amber-600 h-2 rounded-full transition-all"
                  style={{ width: `${(phase.soldLots / phase.totalLots) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-600 mt-2 text-right">
                {Math.round((phase.soldLots / phase.totalLots) * 100)}% sold
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
