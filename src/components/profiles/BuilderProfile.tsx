'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

/**
 * BUILDER PROFILE COMPONENT
 *
 * Aligned with iOS BuilderView.swift structure
 *
 * Features:
 * - Header: Cover photo + logo, company name, verified badge, followers
 * - ViewMode: Owner (edit mode) vs Visitor (follow/contact/schedule visit mode)
 * - 3 Tabs: Profile, Portfolio, Map & Communities
 * - Profile Tab: About, team, credentials, awards, testimonials, home plans, lot types
 * - Portfolio Tab: Available lots inventory + completed projects
 * - Map & Communities Tab: Service areas map + communities list
 *
 * Props:
 * - profileId: Builder public ID
 * - isOwner: Whether current user owns this profile
 * - data: Builder profile data
 */

interface BuilderProfileProps {
  profileId: string;
  isOwner: boolean;
  data: any;
}

type Tab = 'profile' | 'portfolio' | 'mapCommunities';

export default function BuilderProfile({ profileId, isOwner, data }: BuilderProfileProps) {
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<Tab>('profile');
  const [isFollowing, setIsFollowing] = useState(false);
  const [showFullAbout, setShowFullAbout] = useState(false);
  const [builderData, setBuilderData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBuilderData();
  }, [profileId]);

  const loadBuilderData = async () => {
    try {
      setLoading(true);

      // ============================================================
      // BUILDER PROFILE DATA LOADER
      // ============================================================
      // API call: GET /v1/builders/{publicId}/profile
      // Returns complete builder profile with all tabs
      // ============================================================

      // TODO: Replace with actual API call
      // const response = await fetch(`/api/v1/builders/${profileId}/profile`);
      // const data = await response.json();

      // Mock data matching iOS structure
      const mockData = {
        publicId: profileId,
        companyName: 'Artitec Builders',
        logo: null,
        coverPhoto: null,
        verified: true,
        followers: 5420,
        location: 'Houston, TX',
        founded: 2016,
        employees: 24,
        rating: 4.7,
        about:
          'Artitec crafts premium residential projects with an emphasis on design clarity and build quality. We build durable, design-forward homes that honor craft and community.',
        website: 'https://artitecbuilders.com',
        phone: '(713) 555-0123',
        email: 'info@artitecbuilders.com',
        specialties: ['Custom Homes', 'Townhomes', 'Remodels'],
        // Profile Tab Data
        owners: [
          {
            id: '1',
            name: 'Zainab Adeniyi',
            role: 'Co-Owner',
            avatar: null,
            yearsExperience: 8,
          },
          {
            id: '2',
            name: 'Samuel Adini',
            role: 'Co-Owner',
            avatar: null,
            yearsExperience: 10,
          },
        ],
        team: [
          {
            id: '1',
            name: 'A. Johnson',
            role: 'Project Manager',
            avatar: null,
            yearsExperience: 12,
          },
          { id: '2', name: 'K. Lee', role: 'Lead Architect', avatar: null, yearsExperience: 9 },
          { id: '3', name: 'M. Patel', role: 'Site Supervisor', avatar: null, yearsExperience: 11 },
        ],
        credentials: [
          { id: '1', name: 'Licensed Builder', number: 'TX GC #123456' },
          { id: '2', name: 'NAHB Member', number: 'M-98765' },
          { id: '3', name: 'LEED AP Certification', number: 'LEED-001234' },
        ],
        memberships: ['NAHB', 'Greater Houston Builders Association', 'Energy Star Partner'],
        awards: [
          { id: '1', title: 'Best Custom Home', issuer: 'GHBA', year: 2024 },
          { id: '2', title: 'Design Excellence', issuer: 'AIA Houston', year: 2023 },
        ],
        testimonials: [
          {
            id: '1',
            clientName: 'The Martins',
            stars: 5,
            quote: 'Flawless experience from design to closing.',
            date: '2024-11-15',
          },
          {
            id: '2',
            clientName: 'R. Chen',
            stars: 4,
            quote: 'Great communication and attention to detail.',
            date: '2024-10-20',
          },
        ],
        homePlans: [
          {
            id: '1',
            name: 'The Madison',
            series: 'Classic Series',
            sqft: 2100,
            beds: 3,
            baths: 2.5,
            stories: 1,
            startingPrice: 420000,
            description: 'Open-concept living with modern finishes',
            image: null,
          },
          {
            id: '2',
            name: 'The Oakmont',
            series: 'Executive Series',
            sqft: 2850,
            beds: 4,
            baths: 3.0,
            stories: 2,
            startingPrice: 545000,
            description: 'Two-story elegance with spacious master suite',
            image: null,
          },
        ],
        lotTypes: [
          {
            id: '1',
            name: "The Highlands 45'",
            sizeRange: '6,800 - 8,500 sq ft',
            priceRange: 'From the $420s',
            description: 'Traditional 45-foot lots perfect for our Classic and Executive series homes.',
            features: ['Mature trees', 'Underground utilities', 'Cul-de-sac options'],
          },
          {
            id: '2',
            name: "The Highlands 50'",
            sizeRange: '8,200 - 9,500 sq ft',
            priceRange: 'From the $450s',
            description: 'Spacious 50-foot lots offering flexibility for larger home designs.',
            features: ['Premium locations', 'Greenbelt backing', 'Oversized lots'],
          },
        ],
        // Portfolio Tab Data
        availableLots: [
          {
            id: '1',
            lotNumber: '127',
            address: '2847 Meadow Vista Lane',
            community: 'The Highlands',
            lotSizeSqFt: 8250,
            price: 145000,
            status: 'available',
            availableHomePlans: ['The Madison', 'The Oakmont'],
            notes: 'Corner lot with mature trees',
          },
          {
            id: '2',
            lotNumber: '132',
            address: '2901 Meadow Vista Lane',
            community: 'The Highlands',
            lotSizeSqFt: 7500,
            price: 135000,
            status: 'available',
            availableHomePlans: ['The Madison'],
            notes: 'Cul-de-sac location',
          },
        ],
        completedProjects: [
          {
            id: '1',
            title: 'Tudor Manor',
            city: 'Houston, TX',
            status: 'Completed',
            year: 2024,
            sqft: 3800,
            beds: 4,
            baths: 3.5,
            price: 875000,
            description: 'Classic Tudor details with modern interiors',
            image: null,
          },
          {
            id: '2',
            title: 'French Cottage',
            city: 'Oklahoma City, OK',
            status: 'Completed',
            year: 2023,
            sqft: 2900,
            beds: 3,
            baths: 2.5,
            price: 645000,
            description: 'Stone façade, steep rooflines, arched entry',
            image: null,
          },
        ],
        // Map & Communities Tab Data
        serviceAreas: ['Houston', 'Kingwood', 'The Woodlands', 'Oklahoma City'],
        communities: [
          {
            id: '1',
            name: 'The Highlands',
            location: 'Porter, TX',
            totalLots: 450,
            availableLots: 45,
            priceRange: '$420K - $750K',
            image: null,
          },
          {
            id: '2',
            name: 'Oak Ridge Estates',
            location: 'The Woodlands, TX',
            totalLots: 320,
            availableLots: 28,
            priceRange: '$550K - $850K',
            image: null,
          },
        ],
      };

      setBuilderData(mockData);
      setIsFollowing(false); // TODO: Get from user's follows
    } catch (error) {
      console.error('Error loading builder data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    setIsFollowing(!isFollowing);
  };

  const handleScheduleVisit = () => {
    // TODO: Open schedule visit modal
    console.log('Schedule visit');
  };

  const handleContact = () => {
    // TODO: Open contact modal
    console.log('Contact builder');
  };

  const handleEdit = () => {
    router.push(`/feed/profile/builder/profile/edit`);
  };

  if (loading || !builderData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-mid"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ============================================================ */}
      {/* HEADER - Cover Photo + Logo */}
      {/* ============================================================ */}
      <div className="bg-white">
        {/* Cover Photo */}
        <div className="relative w-full h-[200px] bg-gradient-to-br from-blue-500 to-blue-700">
          {builderData.coverPhoto ? (
            <Image src={builderData.coverPhoto} alt="Cover" fill className="object-cover" />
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

        {/* Logo + Info */}
        <div className="relative px-6 pb-6">
          {/* Overlapping Logo */}
          <div className="absolute -top-[55px] left-6">
            <div className="relative w-[110px] h-[110px] rounded-full border-4 border-white bg-white shadow-lg overflow-hidden">
              {builderData.logo ? (
                <Image src={builderData.logo} alt={builderData.companyName} fill className="object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <span className="text-3xl font-bold text-blue-700">
                    {builderData.companyName.charAt(0)}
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
                      : 'bg-gold-mid text-white hover:bg-gold-deep'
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

          {/* Company Name + Verified */}
          <div className="mt-4 flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">{builderData.companyName}</h1>
            {builderData.verified && (
              <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            )}
          </div>

          {/* Followers + Location */}
          <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
            <span>
              <span className="font-semibold text-gray-900">{builderData.followers.toLocaleString()}</span>{' '}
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
              {builderData.location}
            </span>
          </div>

          {/* About Text - Expandable */}
          {builderData.about && (
            <div className="mt-4">
              <p className="text-gray-700 leading-relaxed">
                {(() => {
                  const aboutText = builderData.about || '';
                  const shouldTruncate = aboutText.length > 150;
                  const displayAbout = showFullAbout || !shouldTruncate ? aboutText : `${aboutText.slice(0, 150)}...`;
                  return (
                    <>
                      {displayAbout}
                      {shouldTruncate && (
                        <button
                          onClick={() => setShowFullAbout(!showFullAbout)}
                          className="text-gold-mid hover:text-gold-deep ml-2 font-medium"
                        >
                          {showFullAbout ? 'Show less' : 'more'}
                        </button>
                      )}
                    </>
                  );
                })()}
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
          {([
            { key: 'profile', label: 'Profile', icon: 'person.circle.fill' },
            { key: 'portfolio', label: 'Portfolio', icon: 'folder.fill' },
            { key: 'mapCommunities', label: 'Map & Communities', icon: 'map.fill' },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setSelectedTab(tab.key)}
              className={`flex-1 py-4 text-center font-medium transition-colors relative ${
                selectedTab === tab.key
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab.label}
              {selectedTab === tab.key && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* TAB CONTENT */}
      {/* ============================================================ */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {selectedTab === 'profile' && <ProfileTab data={builderData} />}
        {selectedTab === 'portfolio' && <PortfolioTab data={builderData} />}
        {selectedTab === 'mapCommunities' && <MapCommunitiesTab data={builderData} />}
      </div>
    </div>
  );
}

// ============================================================
// PROFILE TAB COMPONENT
// ============================================================
function ProfileTab({ data }: { data: any }) {
  return (
    <div className="space-y-8">
      {/* Company Info */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Company Information</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="text-sm text-gray-600 mb-1">Employees</div>
            <div className="font-semibold text-gray-900">{data.employees}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Specialties</div>
            <div className="flex flex-wrap gap-2">
              {data.specialties.map((specialty: string, idx: number) => (
                <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {specialty}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {data.website && (
            <a
              href={data.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                />
              </svg>
              <span className="text-sm font-medium">Website</span>
            </a>
          )}
          {data.phone && (
            <a
              href={`tel:${data.phone}`}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="text-sm font-medium">Call</span>
            </a>
          )}
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span className="text-sm font-medium">Email</span>
            </a>
          )}
        </div>
      </section>

      {/* Owners */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Owners</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {data.owners.map((owner: any) => (
            <div key={owner.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 rounded-full bg-blue-200 flex-shrink-0 overflow-hidden flex items-center justify-center">
                {owner.avatar ? (
                  <Image src={owner.avatar} alt={owner.name} width={64} height={64} className="object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-blue-700">{owner.name.charAt(0)}</span>
                )}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{owner.name}</h3>
                <p className="text-sm text-gray-600">{owner.role}</p>
                <p className="text-xs text-gray-500 mt-1">{owner.yearsExperience} years experience</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      {data.team && data.team.length > 0 && (
        <section className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Team</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {data.team.map((member: any) => (
              <div key={member.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-gray-600">{member.name.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-sm truncate">{member.name}</h3>
                  <p className="text-xs text-gray-600 truncate">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Home Plans */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Home Plans</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {data.homePlans.map((plan: any) => (
            <div key={plan.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                  <p className="text-sm text-blue-600">{plan.series}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">
                    ${(plan.startingPrice / 1000).toFixed(0)}K+
                  </div>
                  <div className="text-xs text-gray-600">starting</div>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">{plan.description}</p>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{plan.sqft.toLocaleString()} sqft</span>
                <span>•</span>
                <span>{plan.beds} beds</span>
                <span>•</span>
                <span>{plan.baths} baths</span>
                <span>•</span>
                <span>{plan.stories} story</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lot Types */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Lot Types</h2>
        <div className="space-y-4">
          {data.lotTypes.map((lotType: any) => (
            <div key={lotType.id} className="border rounded-lg p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">{lotType.name}</h3>
                  <p className="text-sm text-gray-600">{lotType.sizeRange}</p>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-blue-600">{lotType.priceRange}</div>
                </div>
              </div>
              <p className="text-gray-700 mb-3">{lotType.description}</p>
              <div className="flex flex-wrap gap-2">
                {lotType.features.map((feature: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs">
                    ✓ {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Credentials */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Credentials & Licenses</h2>
        <div className="space-y-3">
          {data.credentials.map((credential: any) => (
            <div key={credential.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="font-medium text-gray-900">{credential.name}</span>
              <span className="text-sm text-gray-600">{credential.number}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Memberships */}
      {data.memberships && data.memberships.length > 0 && (
        <section className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Memberships</h2>
          <div className="flex flex-wrap gap-2">
            {data.memberships.map((membership: string, idx: number) => (
              <span key={idx} className="px-4 py-2 bg-purple-100 text-purple-800 rounded-lg text-sm">
                {membership}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Awards */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Awards & Recognition</h2>
        <div className="grid gap-4">
          {data.awards.map((award: any) => (
            <div key={award.id} className="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg">
              <div className="text-4xl">🏆</div>
              <div>
                <h3 className="font-semibold text-gray-900">{award.title}</h3>
                <p className="text-sm text-gray-600">
                  {award.issuer} • {award.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Client Testimonials</h2>
        <div className="space-y-4">
          {data.testimonials.map((testimonial: any) => (
            <div key={testimonial.id} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="font-semibold text-gray-900">{testimonial.clientName}</div>
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 italic">"{testimonial.quote}"</p>
              <div className="text-sm text-gray-500 mt-2">
                {new Date(testimonial.date).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================
// PORTFOLIO TAB COMPONENT
// ============================================================
function PortfolioTab({ data }: { data: any }) {
  return (
    <div className="space-y-8">
      {/* Available Lots Inventory */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Available Lots</h2>
        <div className="grid gap-4">
          {data.availableLots.map((lot: any) => (
            <div
              key={lot.id}
              className="border rounded-lg p-5 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">Lot {lot.lotNumber}</h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        lot.status === 'available'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {lot.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{lot.address}</p>
                  <p className="text-xs text-gray-500">{lot.community}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-blue-600">${lot.price.toLocaleString()}</div>
                  <div className="text-xs text-gray-600">{lot.lotSizeSqFt.toLocaleString()} sqft</div>
                </div>
              </div>
              {lot.notes && <p className="text-sm text-gray-600 mb-3">{lot.notes}</p>}
              <div className="border-t pt-3 mt-3">
                <div className="text-xs text-gray-600 mb-2">Compatible Home Plans:</div>
                <div className="flex flex-wrap gap-2">
                  {lot.availableHomePlans.map((plan: string, idx: number) => (
                    <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                      {plan}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Completed Projects Portfolio */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Completed Projects</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {data.completedProjects.map((project: any) => (
            <div key={project.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
              {/* Project Image */}
              <div className="aspect-video bg-gray-200">
                {project.image ? (
                  <Image src={project.image} alt={project.title} fill className="object-cover" />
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

              {/* Project Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{project.title}</h3>
                    <p className="text-sm text-gray-600">
                      {project.city} • {project.year}
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-3">{project.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                  <span>{project.sqft.toLocaleString()} sqft</span>
                  <span>•</span>
                  <span>{project.beds} beds</span>
                  <span>•</span>
                  <span>{project.baths} baths</span>
                </div>
                <div className="text-lg font-bold text-blue-600">${project.price.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================
// MAP & COMMUNITIES TAB COMPONENT
// ============================================================
function MapCommunitiesTab({ data }: { data: any }) {
  return (
    <div className="space-y-8">
      {/* Service Areas Map */}
      <section className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">Service Areas</h2>
        </div>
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
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              <p className="text-gray-600">Service Areas Map</p>
              <div className="mt-3 flex flex-wrap gap-2 justify-center">
                {data.serviceAreas.map((area: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    📍 {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Communities List */}
      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Active Communities</h2>
        <div className="grid gap-4">
          {data.communities.map((community: any) => (
            <div
              key={community.id}
              className="border rounded-lg p-5 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => (window.location.href = `/profile/${community.id}`)}
            >
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-lg bg-green-100 flex-shrink-0 overflow-hidden flex items-center justify-center">
                  {community.image ? (
                    <Image
                      src={community.image}
                      alt={community.name}
                      width={80}
                      height={80}
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-3xl">🏘️</span>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg mb-1">{community.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{community.location}</p>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-gray-600">Total Lots</div>
                      <div className="font-semibold text-gray-900">{community.totalLots}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Available</div>
                      <div className="font-semibold text-green-600">{community.availableLots}</div>
                    </div>
                    <div>
                      <div className="text-gray-600">Price Range</div>
                      <div className="font-semibold text-blue-600">{community.priceRange}</div>
                    </div>
                  </div>
                </div>
                <svg
                  className="w-6 h-6 text-gray-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
