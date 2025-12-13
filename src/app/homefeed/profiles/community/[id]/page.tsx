'use client';

/**
 * COMMUNITY PROFILE PAGE
 *
 * Matches iOS CommunityProfileView design exactly:
 * - Cover photo with overlapping circular logo (double-tap to edit in resident mode)
 * - Community name, followers, verified badge, location
 * - About text with See more/See less
 * - Tab bar: Info, Threads, Updates & Awards, Phases
 * - Various sections: Intro Video, Facts, Map, Amenities, Gallery, Schools, Builders, Admins
 * - ViewMode: visitor (follow/contact) vs resident (edit capabilities)
 */

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ArtitecTopNav from '@/components/ArtitecTopNav';
import ArtitecBottomNav from '@/components/ArtitecBottomNav';
import Image from 'next/image';

type Tab = 'info' | 'threads' | 'updates' | 'phases';
type ViewMode = 'visitor' | 'resident';

interface Community {
  id: string;
  name: string;
  city: string;
  state: string;
  followers: number;
  isVerified: boolean;
  about: string;
  coverImage?: string;
  logo?: string;
  communityDues: string;
  taxRate: string;
  homes: number;
  residents: number;
  foundedYear: number;
}

interface Event {
  date: string;
  title: string;
  subtitle: string;
}

interface Builder {
  id: string;
  icon: string;
  name: string;
  subtitle: string;
  followers: number;
  isVerified: boolean;
}

interface Amenity {
  name: string;
  images: string[];
}

interface Admin {
  name: string;
  role: string;
  email?: string;
  phone?: string;
}

interface Award {
  title: string;
  year: number;
  issuer?: string;
  icon: string;
  note?: string;
}

interface Thread {
  id: number;
  title: string;
  category: string;
  replies: number;
  lastActivity: string;
  isPinned: boolean;
}

interface Phase {
  name: string;
  lots: Lot[];
}

interface Lot {
  number: number;
  builder: string;
  status: 'available' | 'reserved' | 'sold';
  price: string;
}

export default function CommunityProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('info');
  const [showFullAbout, setShowFullAbout] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showDirectMessage, setShowDirectMessage] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showEditSheet, setShowEditSheet] = useState(false);

  // Determine viewMode based on whether this is the user's own community
  // If user is a community and viewing their own profile, show resident mode (edit capabilities)
  const isOwnCommunity = user?.role === 'community' && user?.id === params.id;
  const viewMode: ViewMode = isOwnCommunity ? 'resident' : 'visitor';

  // Mock data - matching iOS sample data structure
  const community: Community = {
    id: params.id as string,
    name: 'The Highlands',
    city: 'Porter',
    state: 'TX',
    followers: 874,
    isVerified: true,
    about: "The Highlands is a vibrant, welcoming community nestled among rolling hills and scenic green spaces. Residents enjoy access to award-winning amenities including a resort-style pool, modern clubhouse, playgrounds, and miles of walking trails. With a strong sense of neighborly spirit, The Highlands offers year-round events, top-tier builders, and an active community dedicated to enhancing quality of life for all. Discover a place where families thrive, friendships flourish, and community pride runs deep.",
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600',
    logo: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=400',
    communityDues: '$1,200/yr',
    taxRate: '2.30%',
    homes: 542,
    residents: 1780,
    foundedYear: 2011,
  };

  const events: Event[] = [
    { date: '2024-04-20', title: 'Community Cleanup', subtitle: 'Help us clean up and beautify our neighborhood.' },
    { date: '2024-05-18', title: 'Picnic in the Park', subtitle: 'Join us for a communal picnic at Highlands Park.' },
    { date: '2024-06-07', title: 'Summer Concert Series', subtitle: 'Enjoy live music at the community pavilion' },
  ];

  const builders: Builder[] = [
    { id: '1', icon: 'leaf', name: 'Arbor Construction', subtitle: 'Eco-focused builds', followers: 3200, isVerified: true },
    { id: '2', icon: 'house', name: 'Crestwood Homes', subtitle: 'Custom homes', followers: 1890, isVerified: false },
    { id: '3', icon: 'h.circle', name: 'Holloway', subtitle: 'Modern developments', followers: 2540, isVerified: true },
  ];

  const amenities: Amenity[] = [
    { name: 'Community Pool', images: ['https://images.unsplash.com/photo-1505852679233-d9fd70aff56d?q=80&w=400'] },
    { name: 'Clubhouse', images: ['https://images.unsplash.com/photo-1578898887932-0c4a668e34a3?q=80&w=400'] },
    { name: 'Playground', images: ['https://images.unsplash.com/photo-1616077168079-7e6d45489389?q=80&w=400'] },
    { name: 'Walking Trails', images: ['https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=400'] },
    { name: 'Golf Course', images: [] },
    { name: 'Fitness Center', images: [] },
    { name: 'Tennis Courts', images: [] },
    { name: 'Basketball Court', images: [] },
  ];

  const admins: Admin[] = [
    { name: 'Sarah Thompson', role: 'President', email: 'sarah@example.com', phone: '5551234567' },
    { name: 'Mark Lee', role: 'Treasurer', email: 'mark@example.com', phone: '5559876543' },
  ];

  const awards: Award[] = [
    { title: 'Best Community Engagement', year: 2024, issuer: 'Civic Association', icon: 'rosette', note: 'Recognized for outstanding resident programs.' },
    { title: 'Sustainability Leadership', year: 2023, issuer: 'Green Living Council', icon: 'leaf.circle', note: 'Solar initiatives and water conservation.' },
  ];

  const threads: Thread[] = [
    { id: 1, title: 'Community dues increase proposal', category: 'Finance', replies: 42, lastActivity: '2h ago', isPinned: true },
    { id: 2, title: 'Pool hours for summer 2025', category: 'Amenities', replies: 18, lastActivity: 'yesterday', isPinned: false },
    { id: 3, title: 'Neighborhood watch volunteers', category: 'Safety', replies: 23, lastActivity: '3d ago', isPinned: false },
  ];

  const phases: Phase[] = [
    {
      name: 'Phase 1',
      lots: [
        { number: 101, builder: 'Arbor Construction', status: 'available', price: '$115,000' },
        { number: 102, builder: 'Arbor Construction', status: 'reserved', price: '$115,000' },
        { number: 103, builder: 'Crestwood Homes', status: 'available', price: '$112,500' },
        { number: 104, builder: 'Holloway', status: 'sold', price: '$118,000' },
      ],
    },
    {
      name: 'Phase 2',
      lots: [
        { number: 201, builder: 'Holloway', status: 'available', price: '$120,000' },
        { number: 202, builder: 'Holloway', status: 'available', price: '$120,000' },
      ],
    },
  ];

  const schools = {
    elementary: 'Highlands Elementary',
    middle: 'White Oak Middle School',
    high: 'Porter High School',
  };

  // Intro video URL (optional)
  const introVideoURL = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  // Mock gallery media
  const galleryMedia = [
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=400',
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=400',
    'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=400',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400',
  ];

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* iOS ScrollView background */}
      {/* Top Navigation - Matching iOS */}
      <ArtitecTopNav
        showLogo={true}
        trailing={
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowNotifications(true)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              onClick={() => setShowDirectMessage(true)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        }
      />

      {/* Main Content - iOS VStack spacing: 0 */}
      <main className="max-w-2xl mx-auto">
        {/* Header Section - Cover Photo with Overlapping Logo */}
        <div className="px-3">
          <div className="relative">
            {/* Cover Photo - iOS: 200px height, continuous corners, shadow(radius: 10, y: 2) */}
            <div className="relative h-[200px] rounded-2xl overflow-hidden" style={{ boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)' }}>
              {community.coverImage ? (
                <Image
                  src={community.coverImage}
                  alt={`${community.name} cover`}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-teal-400 via-teal-500 to-teal-600 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white opacity-20" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>

            {/* Overlapping Circular Logo - iOS: offset(y: 25) */}
            <div className="absolute bottom-0 left-4" style={{ transform: 'translateY(25px)' }}>
              <div className="w-[110px] h-[110px] rounded-full bg-white p-1" style={{ boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)' }}>
                {community.logo ? (
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={community.logo}
                      alt={`${community.name} logo`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center">
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Community Info - iOS: .padding(.horizontal, 16) .padding(.top, 30) */}
        <div className="px-4" style={{ marginTop: '30px' }}>
          {/* iOS: HStack with spacing: 8 */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              {/* iOS: font(.system(size: 26, weight: .bold)) tracking(-0.6) */}
              <h1 className="text-[26px] font-bold mb-2" style={{ letterSpacing: '-0.6px', lineHeight: 1.2 }}>{community.name}</h1>
            </div>

            {/* Conditional buttons based on viewMode - Matching iOS */}
            {viewMode === 'visitor' ? (
              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isFollowing
                      ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
                <button
                  onClick={() => setShowContactForm(true)}
                  className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-900 text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  Contact
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowEditSheet(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500 text-white text-[13px] font-medium hover:bg-blue-600 transition-colors"
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
                Edit
              </button>
            )}
          </div>

          {/* First row - iOS: HStack spacing: 8 */}
          <div className="flex items-center gap-2 flex-wrap mb-2">
            {/* iOS: .padding(.horizontal, 10) .padding(.vertical, 6) */}
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-100 rounded-full">
              {/* iOS: font(.system(size: 12, weight: .semibold)) */}
              <svg className="w-3 h-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              {/* iOS: font(.system(size: 14, weight: .medium)) */}
              <span className="text-sm font-medium">{community.followers} followers</span>
            </div>

            {community.isVerified && (
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-100 rounded-full">
                <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Verified</span>
              </div>
            )}
          </div>

          {/* Second row - Location - iOS: HStack spacing: 8 */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-100 rounded-full inline-flex mb-2">
            <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">{community.city}, {community.state}</span>
          </div>

          {/* About Text - iOS: .padding(.top, 8) */}
          <div className="pt-2">
            {/* iOS: font(.system(size: 14, weight: .regular)) .foregroundStyle(.secondary) */}
            <p className={`text-sm text-gray-600 leading-tight ${!showFullAbout ? 'line-clamp-1' : ''}`}>
              {community.about}
            </p>
            {community.about.length > 80 && (
              <button
                onClick={() => setShowFullAbout(!showFullAbout)}
                className="text-[13px] font-semibold text-blue-500 mt-1"
              >
                {showFullAbout ? 'See less' : 'See more'}
              </button>
            )}
          </div>
        </div>

        {/* Tab Bar - Matching iOS screenshot exactly */}
        <div className="border-t border-gray-200 sticky top-[73px] bg-white z-10">
          <div className="flex px-4">
            <button
              onClick={() => setActiveTab('info')}
              className={`flex items-center gap-1.5 py-3 px-2 border-b-2 transition-colors ${
                activeTab === 'info'
                  ? 'border-gold-mid text-gray-900'
                  : 'border-transparent text-gray-400'
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium">Info</span>
            </button>
            <button
              onClick={() => setActiveTab('threads')}
              className={`flex items-center gap-1.5 py-3 px-2 border-b-2 transition-colors ${
                activeTab === 'threads'
                  ? 'border-gold-mid text-gray-900'
                  : 'border-transparent text-gray-400'
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
              </svg>
              <span className="text-sm font-medium">Threads</span>
            </button>
            <button
              onClick={() => setActiveTab('updates')}
              className={`flex items-center gap-1.5 py-3 px-2 border-b-2 transition-colors ${
                activeTab === 'updates'
                  ? 'border-gold-mid text-gray-900'
                  : 'border-transparent text-gray-400'
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
              <span className="text-sm font-medium">Updates</span>
            </button>
            <button
              onClick={() => setActiveTab('phases')}
              className={`flex items-center gap-1.5 py-3 px-2 border-b-2 transition-colors ${
                activeTab === 'phases'
                  ? 'border-gold-mid text-gray-900'
                  : 'border-transparent text-gray-400'
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Tab Content - iOS: VStack spacing: 12 */}
        <div className="px-3 py-3">
          {activeTab === 'info' && (
            <div className="space-y-3">
              {/* 1. Intro Video Section - iOS: CommunityVideoSection */}
              {introVideoURL && (
                <div>
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                    </svg>
                    Welcome Video
                  </h3>
                  <div className="relative w-full rounded-xl overflow-hidden bg-black" style={{ aspectRatio: '16/9' }}>
                    <video
                      controls
                      className="w-full h-full"
                      poster="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600"
                    >
                      <source src={introVideoURL} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              )}

              {/* 2. Facts & Features Section - Matching iOS screenshot exactly */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                    </svg>
                    <h3 className="text-lg font-bold">Facts and Features</h3>
                  </div>
                  <button className="text-blue-500 text-sm font-medium flex items-center gap-1">
                    View More
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {/* HOA Dues */}
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                        <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-600">HOA Dues</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{community.communityDues}</div>
                  </div>

                  {/* Total Homes */}
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center">
                        <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-600">Total Homes</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{community.homes}</div>
                  </div>

                  {/* Community Age */}
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-5 h-5 rounded-full bg-yellow-100 flex items-center justify-center">
                        <svg className="w-3 h-3 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-600">Community Age</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{new Date().getFullYear() - community.foundedYear} years</div>
                  </div>

                  {/* Residents */}
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                        <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                        </svg>
                      </div>
                      <span className="text-xs text-gray-600">Residents</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{community.residents}</div>
                  </div>

                  {/* Property Tax Rate - Full width */}
                  <div className="bg-gray-50 rounded-xl p-3 col-span-2">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-5 h-5 rounded-full bg-yellow-100 flex items-center justify-center">
                        <span className="text-xs font-bold text-yellow-600">%</span>
                      </div>
                      <span className="text-xs text-gray-600">Property Tax Rate</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900">{community.taxRate}</div>
                  </div>
                </div>
              </div>

              {/* 3. Location & Map Section - Matching iOS screenshot */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293A1 1 0 002 4v10a1 1 0 00.293.707L6 18.414V5.586L3.707 3.293zM17.707 5.293L14 1.586v12.828l2.293 2.293A1 1 0 0018 16V6a1 1 0 00-.293-.707z" clipRule="evenodd" />
                  </svg>
                  <h3 className="text-lg font-bold">Location & Map</h3>
                </div>
                <div className="relative w-full rounded-xl overflow-hidden" style={{ height: '200px' }}>
                  {/* Map placeholder - in real app, integrate actual map */}
                  <div className="w-full h-full bg-gradient-to-br from-green-100 via-green-50 to-blue-50 relative">
                    {/* Map streets simulation */}
                    <div className="absolute inset-0 opacity-30">
                      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#666" strokeWidth="2"/>
                        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#666" strokeWidth="2"/>
                        <line x1="0" y1="25%" x2="100%" y2="25%" stroke="#999" strokeWidth="1"/>
                        <line x1="0" y1="75%" x2="100%" y2="75%" stroke="#999" strokeWidth="1"/>
                      </svg>
                    </div>
                    {/* Location marker */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    {/* Street View Button */}
                    <button className="absolute bottom-3 right-3 px-3 py-1.5 bg-white rounded-lg shadow-lg flex items-center gap-1.5 text-sm font-medium hover:bg-gray-50 transition-colors">
                      <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span>Street View</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 4. Amenities Section - iOS: AmenitiesSection */}
              <div>
                <h3 className="text-lg font-bold mb-3">Amenities</h3>
                <div className="grid grid-cols-2 gap-2">
                  {amenities.map((amenity, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg"
                    >
                      <svg className="w-5 h-5 text-gold-mid flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm font-medium text-gray-900">{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Community Gallery Section - iOS: CommunityGallerySection */}
              <div>
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-gold-mid" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  Community Gallery
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {galleryMedia.map((image, index) => (
                    <div
                      key={index}
                      className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      <Image
                        src={image}
                        alt={`Gallery ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Schools Section - iOS: SchoolsSummarySection */}
              <div>
                <h3 className="text-lg font-bold mb-3">Schools</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-gold-mid mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{schools.elementary}</p>
                      <p className="text-xs text-gray-600">Elementary</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-gold-mid mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{schools.middle}</p>
                      <p className="text-xs text-gray-600">Middle School</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-gold-mid mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{schools.high}</p>
                      <p className="text-xs text-gray-600">High School</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 7. Builders Section - iOS: BuildersSection */}
              <div>
                <h3 className="text-lg font-bold mb-3">Builders</h3>
                <div className="space-y-3">
                  {builders.map((builder) => (
                    <div
                      key={builder.id}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => router.push(`/homefeed/builder/${builder.id}`)}
                    >
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">{builder.name.charAt(0)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <p className="text-sm font-semibold text-gray-900">{builder.name}</p>
                          {builder.isVerified && (
                            <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <p className="text-xs text-gray-600">{builder.subtitle}</p>
                        <p className="text-xs text-gray-500">{builder.followers.toLocaleString()} followers</p>
                      </div>
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>

              {/* 8. Admins Section - iOS: AdminsSection */}
              <div>
                <h3 className="text-lg font-bold mb-3">Community Admins</h3>
                <div className="space-y-3">
                  {admins.map((admin, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm font-semibold text-gray-900">{admin.name}</p>
                      <p className="text-xs text-gray-600 mb-2">{admin.role}</p>
                      {admin.email && (
                        <p className="text-xs text-gray-500">{admin.email}</p>
                      )}
                      {admin.phone && (
                        <p className="text-xs text-gray-500">{admin.phone}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'threads' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Community Discussions</h3>
                <button className="px-4 py-2 bg-gradient-to-r from-gold-mid to-gold-deep text-white rounded-lg text-sm font-medium">
                  New Thread
                </button>
              </div>
              {threads.map((thread) => (
                <div key={thread.id} className="bg-gray-50 rounded-lg p-4">
                  {thread.isPinned && (
                    <div className="flex items-center gap-1 mb-2">
                      <svg className="w-4 h-4 text-gold-mid" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                      </svg>
                      <span className="text-xs font-semibold text-gold-mid">Pinned</span>
                    </div>
                  )}
                  <h4 className="font-semibold text-gray-900 mb-1">{thread.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-gray-600">
                    <span className="px-2 py-1 bg-white rounded">{thread.category}</span>
                    <span>{thread.replies} replies</span>
                    <span>•</span>
                    <span>{thread.lastActivity}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'updates' && (
            <div className="space-y-3">
              {/* Events */}
              <div>
                <h3 className="text-lg font-bold mb-3">Upcoming Events</h3>
                <div className="space-y-3">
                  {events.map((event, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="text-center bg-white rounded-lg p-2 min-w-[50px]">
                          <div className="text-xs text-gray-600 font-medium">
                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
                          </div>
                          <div className="text-xl font-bold text-gray-900">
                            {new Date(event.date).getDate()}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">{event.title}</h4>
                          <p className="text-sm text-gray-600">{event.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Awards */}
              <div>
                <h3 className="text-lg font-bold mb-3">Awards & Recognition</h3>
                <div className="space-y-3">
                  {awards.map((award, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-mid to-gold-deep flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{award.title}</h4>
                          <p className="text-sm text-gray-600">{award.issuer} • {award.year}</p>
                          {award.note && (
                            <p className="text-xs text-gray-500 mt-1">{award.note}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'phases' && (
            <div className="space-y-3">
              {phases.map((phase, phaseIndex) => (
                <div key={phaseIndex}>
                  <h3 className="text-lg font-bold mb-3">{phase.name}</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {phase.lots.map((lot) => (
                      <div
                        key={lot.number}
                        className={`p-3 rounded-lg border-2 ${
                          lot.status === 'available'
                            ? 'border-green-200 bg-green-50'
                            : lot.status === 'reserved'
                            ? 'border-yellow-200 bg-yellow-50'
                            : 'border-gray-200 bg-gray-50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-1">
                          <span className="text-sm font-bold text-gray-900">Lot {lot.number}</span>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${
                              lot.status === 'available'
                                ? 'bg-green-200 text-green-800'
                                : lot.status === 'reserved'
                                ? 'bg-yellow-200 text-yellow-800'
                                : 'bg-gray-200 text-gray-800'
                            }`}
                          >
                            {lot.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">{lot.builder}</p>
                        <p className="text-sm font-semibold text-gold-mid">{lot.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <ArtitecBottomNav onCreateClick={() => router.push('/homefeed/create')} />
    </div>
  );
}
