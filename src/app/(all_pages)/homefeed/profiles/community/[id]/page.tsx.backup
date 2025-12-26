'use client';

/**
 * COMMUNITY PROFILE PAGE
 *
 * Comprehensive community profile with grid layout:
 * - Cover photo with overlapping logo
 * - Community details (name, location, followers, verified badge)
 * - Tab navigation: Info, Threads, Updates & Awards, Phases
 * - Three-column grid: Left nav, Center content, Right sidebar
 */

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { usersService, communitiesService } from '@/services/api';
import { User } from '@/types/api';
import ArtitecEnhancedTopNav from '@/components/ArtitecEnhancedTopNav';
import ArtitecSideNav from '@/components/ArtitecSideNav';

type Tab = 'info' | 'threads' | 'updates' | 'phases';

export default function CommunityProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { user, adminMode } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('info');
  const [showFullAbout, setShowFullAbout] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [selectedPhaseIndex, setSelectedPhaseIndex] = useState(0);

  // Admin Mode States
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [communityAdmins, setCommunityAdmins] = useState<User[]>([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);

  // Edit Mode States
  const [isEditMode, setIsEditMode] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [editedAbout, setEditedAbout] = useState('');
  const [editedLocation, setEditedLocation] = useState('');

  // Mock community data
  const community = {
    id: params.id as string,
    name: 'The Highlands',
    location: 'Porter, TX',
    latitude: 30.1502,
    longitude: -95.3202,
    followers: 874,
    homes: 542,
    isVerified: true,
    ownerId: user?.id, // For demo purposes - in production, fetch from backend
    coverImage: 'https://images.unsplash.com/photo-1592595896555-28e62963b6a9?q=80&w=2000&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=200&auto=format&fit=crop',
    about: "The Highlands is a vibrant, welcoming community nestled among rolling hills and scenic green spaces. Residents enjoy access to award-winning amenities including a resort-style pool, modern clubhouse, playgrounds, and miles of walking trails. With a strong sense of neighborly spirit, The Highlands offers year-round events, top-tier builders, and an active Community dedicated to enhancing quality of life for all.",
    dues: '$1,200',
    duesInterval: 'yr',
    taxRate: '2.30%',
    residents: 1780,
    foundedYear: 2011,
  };

  // Check if current user can edit this community
  // User can edit if they own the community OR if they're a community admin with admin mode enabled
  const canEdit = user?.id === community.ownerId || (user?.role === 'community_admin' && adminMode);

  // Fetch community admins when page loads
  useEffect(() => {
    const fetchCommunityAdmins = async () => {
      if (community.id) {
        try {
          setLoadingAdmins(true);
          const admins = await communitiesService.getCommunityAdmins(community.id);
          setCommunityAdmins(admins);
        } catch (error) {
          console.error('Failed to fetch community admins:', error);
          // If API fails, keep empty array (will show no admins)
          setCommunityAdmins([]);
        } finally {
          setLoadingAdmins(false);
        }
      }
    };

    fetchCommunityAdmins();
  }, [community.id]);

  // Fetch all users when in admin mode
  useEffect(() => {
    const fetchUsers = async () => {
      if (adminMode && user?.role === 'community_admin') {
        try {
          setLoadingUsers(true);
          const response = await usersService.getUsers(1, 100);
          setAllUsers(response.users);
        } catch (error) {
          console.error('Failed to fetch users:', error);
        } finally {
          setLoadingUsers(false);
        }
      }
    };

    fetchUsers();
  }, [adminMode, user?.role]);

  // Handler Functions
  const handleEditMode = () => {
    setEditedName(community.name);
    setEditedAbout(community.about);
    setEditedLocation(community.location);
    setEditedCoverImage(community.coverImage);
    setEditedLogo(community.logo);
    setIsEditMode(true);
  };

  const handleSaveChanges = () => {
    // TODO: API call to save changes
    console.log('Saving changes:', {
      editedName,
      editedAbout,
      editedLocation,
      editedCoverImage,
      editedLogo
    });
    // In production: await updateCommunity({
    //   name: editedName,
    //   about: editedAbout,
    //   location: editedLocation,
    //   coverImage: editedCoverImage,
    //   logo: editedLogo
    // });
    setIsEditMode(false);
    // Show success toast
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);
    setEditedName('');
    setEditedAbout('');
    setEditedLocation('');
    setEditedCoverImage('');
    setEditedLogo('');
  };

  const handleCoverImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a preview URL for the uploaded image
      const previewUrl = URL.createObjectURL(file);
      setEditedCoverImage(previewUrl);
      // TODO: Upload to server and get URL
      console.log('Cover image selected:', file.name);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a preview URL for the uploaded image
      const previewUrl = URL.createObjectURL(file);
      setEditedLogo(previewUrl);
      // TODO: Upload to server and get URL
      console.log('Logo selected:', file.name);
    }
  };

  const handleFollowToggle = () => {
    // TODO: API call to follow/unfollow
    setIsFollowing(!isFollowing);
    console.log(isFollowing ? 'Unfollowing' : 'Following', community.name);
  };

  const handleContact = () => {
    // TODO: Open contact modal or redirect to contact page
    console.log('Contacting', community.name);
  };

  const amenitiesCategories = [
    {
      id: 'water',
      name: 'Water & Aquatics',
      icon: 'water',
      color: 'blue',
      count: 2,
      items: ['Community Pool', 'Splash Pad']
    },
    {
      id: 'sports',
      name: 'Sports & Recreation',
      icon: 'sports',
      color: 'green',
      count: 5,
      items: ['Basketball Court', 'Tennis Courts', 'Volleyball Court', 'Soccer Field', 'Baseball Diamond']
    },
    {
      id: 'fitness',
      name: 'Fitness & Wellness',
      icon: 'fitness',
      color: 'purple',
      count: 2,
      items: ['Fitness Center', 'Yoga Studio']
    },
    {
      id: 'family',
      name: 'Family & Kids',
      icon: 'family',
      color: 'amber',
      count: 2,
      items: ['Playground', 'Tot Lot']
    },
    {
      id: 'social',
      name: 'Social & Entertainment',
      icon: 'social',
      color: 'rose',
      count: 4,
      items: ['Clubhouse', 'Event Pavilion', 'BBQ Area', 'Outdoor Kitchen']
    },
    {
      id: 'facilities',
      name: 'Facilities & Services',
      icon: 'facilities',
      color: 'blue',
      count: 5,
      items: ['Walking Trails', 'Dog Park', 'Picnic Areas', 'Parking', 'Security Gates']
    }
  ];

  const totalAmenities = amenitiesCategories.reduce((sum, cat) => sum + cat.count, 0);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const schools = [
    { name: 'Highlands Elementary', level: 'E', color: 'blue' },
    { name: 'White Oak Middle School', level: 'M', color: 'indigo' },
    { name: 'Porter High School', level: 'H', color: 'purple' },
  ];

  const builders = [
    { id: '1', name: 'Arbor Construction', subtitle: 'Eco-focused builds', icon: 'leaf' },
    { id: '2', name: 'Crestwood Homes', subtitle: 'Custom homes', icon: 'home' },
  ];

  const threads = [
    { id: 1, title: 'Community dues increase proposal', category: 'Finance', replies: 42, time: '2h ago', isPinned: true },
    { id: 2, title: 'Pool hours for summer 2025', category: 'Amenities', replies: 18, time: 'yesterday', isPinned: false },
    { id: 3, title: 'Neighborhood watch volunteers needed', category: 'Safety', replies: 23, time: '3d ago', isPinned: false },
  ];

  const awards = [
    { title: 'Best Community Engagement', year: 2024, issuer: 'Civic Association', note: 'Recognized for outstanding resident programs.', color: 'amber' },
    { title: 'Sustainability Leadership', year: 2023, issuer: 'Green Living Council', note: 'Solar initiatives and water conservation.', color: 'emerald' },
  ];

  const events = [
    { month: 'APR', day: '20', title: 'Community Cleanup', subtitle: 'Help us clean up and beautify our neighborhood parks and trails.' },
    { month: 'MAY', day: '18', title: 'Picnic in the Park', subtitle: 'Join us for a communal picnic at Highlands Park with live music.' },
  ];

  const phases = [
    {
      name: 'Phase 1',
      available: 3,
      lots: [
        { number: 101, builder: 'Arbor Construction', status: 'available', price: '$115,000' },
        { number: 102, builder: 'Arbor Construction', status: 'reserved', price: '$115,000' },
        { number: 103, builder: 'Crestwood Homes', status: 'available', price: '$112,500' },
        { number: 104, builder: 'Holloway', status: 'sold', price: '$118,000' },
        { number: 105, builder: 'Crestwood Homes', status: 'available', price: '$112,500' },
      ],
    },
    {
      name: 'Phase 2',
      available: 4,
      lots: [
        { number: 201, builder: 'Summit Builders', status: 'available', price: '$120,000' },
        { number: 202, builder: 'Arbor Construction', status: 'available', price: '$118,500' },
        { number: 203, builder: 'Crestwood Homes', status: 'sold', price: '$122,000' },
        { number: 204, builder: 'Holloway', status: 'available', price: '$125,000' },
        { number: 205, builder: 'Summit Builders', status: 'reserved', price: '$121,000' },
        { number: 206, builder: 'Arbor Construction', status: 'available', price: '$119,500' },
      ],
    },
    {
      name: 'Phase 3',
      available: 2,
      lots: [
        { number: 301, builder: 'Crestwood Homes', status: 'reserved', price: '$128,000' },
        { number: 302, builder: 'Holloway', status: 'available', price: '$130,000' },
        { number: 303, builder: 'Summit Builders', status: 'sold', price: '$132,000' },
        { number: 304, builder: 'Arbor Construction', status: 'available', price: '$127,500' },
      ],
    },
    {
      name: 'Phase 4',
      available: 5,
      lots: [
        { number: 401, builder: 'Summit Builders', status: 'available', price: '$135,000' },
        { number: 402, builder: 'Crestwood Homes', status: 'available', price: '$133,000' },
        { number: 403, builder: 'Holloway', status: 'available', price: '$138,000' },
        { number: 404, builder: 'Arbor Construction', status: 'available', price: '$136,500' },
        { number: 405, builder: 'Summit Builders', status: 'available', price: '$134,000' },
      ],
    },
  ];


  return (
    <div className="min-h-screen bg-slate-50/40 relative">
      {/* Animated Background Layer */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-white">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gold-400/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-blob"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-400/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>
        <div className="absolute -bottom-64 left-1/4 w-[800px] h-[800px] bg-rose-400/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-blob" style={{ animationDelay: '8s' }}></div>
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')"
        }}></div>
      </div>

      {/* Top Navigation */}
      <ArtitecEnhancedTopNav />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Navigation */}
        <ArtitecSideNav activeTab="profile" />

        {/* Main Content Container */}
        <div className="flex-1 flex overflow-hidden">
          {/* Center Content: Community Profile */}
          <main className="flex-1 overflow-y-auto border-l border-gray-100">
            <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">

            {/* Profile Header Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

              {/* Cover Photo */}
              <div className="relative h-40 bg-gradient-to-br from-teal-400 via-teal-500 to-emerald-500">
                {/* Watermark Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                  </svg>
                </div>

                {/* Profile Logo - Overlapping */}
                <div className="absolute -bottom-12 left-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-white p-1 shadow-lg">
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
                        <svg className="w-12 h-12 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Info */}
              <div className="px-6 pt-16 pb-4">
                {/* Top Section: Title and Action Buttons */}
                <div className="flex items-start justify-between mb-4">
                  {isEditMode ? (
                    <input
                      type="text"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      className="text-3xl font-bold text-slate-900 tracking-tight border-b-2 border-amber-400 focus:outline-none focus:border-amber-500 bg-transparent"
                      placeholder="Community name"
                    />
                  ) : (
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{community.name}</h1>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {canEdit ? (
                      // Admin/Owner Mode
                      isEditMode ? (
                        <>
                          <button
                            onClick={handleSaveChanges}
                            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 rounded-full transition-all shadow-sm flex items-center gap-1.5"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            Save Changes
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="px-4 py-2 text-sm font-medium text-slate-700 bg-gray-100 hover:bg-gray-200 rounded-full transition-all shadow-sm"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={handleEditMode}
                          className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-full transition-all shadow-sm flex items-center gap-1.5"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit Profile
                        </button>
                      )
                    ) : (
                      // Viewer Mode
                      <>
                        <button
                          onClick={handleFollowToggle}
                          className={`px-4 py-2 text-sm font-medium rounded-full transition-all shadow-sm flex items-center gap-1.5 ${
                            isFollowing
                              ? 'text-slate-700 bg-gray-100 hover:bg-gray-200'
                              : 'text-white bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600'
                          }`}
                        >
                          {isFollowing ? (
                            <>
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              Following
                            </>
                          ) : (
                            <>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                              </svg>
                              Follow
                            </>
                          )}
                        </button>
                        <button
                          onClick={handleContact}
                          className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 rounded-full transition-all shadow-sm flex items-center gap-1.5"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          Contact
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Meta Information */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                    <span className="font-semibold">{community.followers}</span> followers
                  </span>

                  {community.isVerified && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  {isEditMode ? (
                    <input
                      type="text"
                      value={editedLocation}
                      onChange={(e) => setEditedLocation(e.target.value)}
                      className="flex-1 border-b border-gray-300 focus:border-blue-500 focus:outline-none bg-transparent"
                      placeholder="City, State"
                    />
                  ) : (
                    <span>{community.location}</span>
                  )}
                </div>

                {/* Expandable About Text */}
                <div className="relative">
                  {isEditMode ? (
                    <textarea
                      value={editedAbout}
                      onChange={(e) => setEditedAbout(e.target.value)}
                      rows={4}
                      className="w-full text-sm text-gray-600 leading-relaxed border border-gray-300 rounded-lg p-2 focus:border-blue-500 focus:outline-none resize-none"
                      placeholder="Describe your community..."
                    />
                  ) : (
                    <>
                      <p className={`text-sm text-gray-600 leading-relaxed ${!showFullAbout ? 'line-clamp-2' : ''} transition-all duration-300`}>
                        {community.about}
                      </p>
                      <button
                        onClick={() => setShowFullAbout(!showFullAbout)}
                        className="text-sm font-semibold text-blue-600 hover:text-blue-700 mt-1 focus:outline-none"
                      >
                        {showFullAbout ? 'Show less' : 'See more'}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="px-6 border-t border-gray-100">
                <nav className="flex gap-8 overflow-x-auto no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  <button
                    onClick={() => setActiveTab('info')}
                    className={`relative py-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                      activeTab === 'info'
                        ? 'text-slate-900'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      Info
                    </div>
                    {activeTab === 'info' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500"></div>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('threads')}
                    className={`relative py-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                      activeTab === 'threads'
                        ? 'text-slate-900'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                        <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                      </svg>
                      Threads
                    </div>
                    {activeTab === 'threads' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500"></div>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('updates')}
                    className={`relative py-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                      activeTab === 'updates'
                        ? 'text-slate-900'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                      </svg>
                      Updates
                    </div>
                    {activeTab === 'updates' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500"></div>
                    )}
                  </button>
                  <button
                    onClick={() => setActiveTab('phases')}
                    className={`relative py-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                      activeTab === 'phases'
                        ? 'text-slate-900'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                      </svg>
                    </div>
                    {activeTab === 'phases' && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500"></div>
                    )}
                  </button>
                </nav>
              </div>
            </div>

            {/* Tab Content: Info */}
            {activeTab === 'info' && (
              <div className="space-y-6 animate-fade">

                {/* Facts and Features */}
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                      <h3 className="text-base font-semibold text-slate-900">Facts and Features</h3>
                    </div>
                    <button className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                      View More
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Facts Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {/* HOA Dues - Green */}
                    {community.dues && (
                      <div className="bg-white p-4 rounded-xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all flex items-center gap-3">
                        <div className="h-10 w-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">HOA Dues</p>
                          <p className="text-sm font-semibold text-slate-900">
                            {community.dues}<span className="text-gray-400 font-normal">/{community.duesInterval}</span>
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Total Homes - Purple */}
                    {community.homes > 0 && (
                      <div className="bg-white p-4 rounded-xl border border-gray-100 hover:border-purple-200 hover:shadow-md transition-all flex items-center gap-3">
                        <div className="h-10 w-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Total Homes</p>
                          <p className="text-sm font-semibold text-slate-900">{community.homes.toLocaleString()}</p>
                        </div>
                      </div>
                    )}

                    {/* Community Age - Amber */}
                    {community.foundedYear > 0 && (
                      <div className="bg-white p-4 rounded-xl border border-gray-100 hover:border-amber-200 hover:shadow-md transition-all flex items-center gap-3">
                        <div className="h-10 w-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Community Age</p>
                          <p className="text-sm font-semibold text-slate-900">{new Date().getFullYear() - community.foundedYear} years</p>
                        </div>
                      </div>
                    )}

                    {/* Residents - Blue */}
                    {community.residents > 0 && (
                      <div className="bg-white p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all flex items-center gap-3">
                        <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Residents</p>
                          <p className="text-sm font-semibold text-slate-900">{community.residents.toLocaleString()}</p>
                        </div>
                      </div>
                    )}

                    {/* Property Tax Rate - Orange */}
                    {community.taxRate && (
                      <div className="bg-white p-4 rounded-xl border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all flex items-center gap-3">
                        <div className="h-10 w-10 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Property Tax Rate</p>
                          <p className="text-sm font-semibold text-slate-900">{community.taxRate}</p>
                        </div>
                      </div>
                    )}

                    {/* Additional Facts */}
                    {community.monthlyFee && (
                      <div className="bg-white p-4 rounded-xl border border-gray-100 hover:border-teal-200 hover:shadow-md transition-all flex items-center gap-3">
                        <div className="h-10 w-10 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-0.5">Monthly Fee</p>
                          <p className="text-sm font-semibold text-slate-900">{community.monthlyFee}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Community Features */}
                {(community.developerName || community.hoaManagementCompany || community.phone || community.email || community.communityWebsiteUrl) && (
                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <svg className="w-5 h-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.8a1 1 0 01.894 1.79l-1.233.616 1.738 5.42a1 1 0 01-.285 1.05A3.989 3.989 0 0115 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.715-5.349L11 6.477V16h2a1 1 0 110 2H7a1 1 0 110-2h2V6.477L6.237 7.582l1.715 5.349a1 1 0 01-.285 1.05A3.989 3.989 0 015 15a3.989 3.989 0 01-2.667-1.019 1 1 0 01-.285-1.05l1.738-5.42-1.233-.617a1 1 0 01.894-1.788l1.599.799L9 4.323V3a1 1 0 011-1zm-5 8.274l-.818 2.552c.25.112.526.174.818.174.292 0 .569-.062.818-.174L5 10.274zm10 0l-.818 2.552c.25.112.526.174.818.174.292 0 .569-.062.818-.174L15 10.274z" clipRule="evenodd" />
                      </svg>
                      <h3 className="text-base font-semibold text-slate-900">Community Information</h3>
                    </div>
                    <div className="space-y-3">
                      {community.developerName && (
                        <div className="flex items-start justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Developer</p>
                              <p className="text-sm font-medium text-slate-700">{community.developerName}</p>
                            </div>
                          </div>
                        </div>
                      )}
                      {community.hoaManagementCompany && (
                        <div className="flex items-start justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">HOA Management</p>
                              <p className="text-sm font-medium text-slate-700">{community.hoaManagementCompany}</p>
                              {(community.hoaContactPhone || community.hoaContactEmail) && (
                                <div className="mt-1 space-y-0.5">
                                  {community.hoaContactPhone && (
                                    <p className="text-xs text-gray-600">{community.hoaContactPhone}</p>
                                  )}
                                  {community.hoaContactEmail && (
                                    <p className="text-xs text-gray-600">{community.hoaContactEmail}</p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                      {community.phone && (
                        <div className="flex items-start justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Phone</p>
                              <a href={`tel:${community.phone}`} className="text-sm font-medium text-blue-600 hover:text-blue-700">{community.phone}</a>
                            </div>
                          </div>
                        </div>
                      )}
                      {community.email && (
                        <div className="flex items-start justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Email</p>
                              <a href={`mailto:${community.email}`} className="text-sm font-medium text-blue-600 hover:text-blue-700">{community.email}</a>
                            </div>
                          </div>
                        </div>
                      )}
                      {community.communityWebsiteUrl && (
                        <div className="flex items-start justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Website</p>
                              <a href={community.communityWebsiteUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-blue-600 hover:text-blue-700">Visit Website →</a>
                            </div>
                          </div>
                        </div>
                      )}
                      {community.salesOfficeAddress && (
                        <div className="flex items-start justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">Sales Office</p>
                              <p className="text-sm font-medium text-slate-700">{community.salesOfficeAddress}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Development Information */}
                {(community.developmentStage || community.developmentStartYear || community.isMasterPlanned !== undefined) && (
                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <svg className="w-5 h-5 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" />
                      </svg>
                      <h3 className="text-base font-semibold text-slate-900">Development Information</h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {community.developmentStage && (
                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <p className="text-xs text-gray-500 mb-1">Development Stage</p>
                          <p className="text-sm font-semibold text-slate-900">{community.developmentStage}</p>
                        </div>
                      )}
                      {community.developmentStartYear && (
                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <p className="text-xs text-gray-500 mb-1">Development Started</p>
                          <p className="text-sm font-semibold text-slate-900">{community.developmentStartYear}</p>
                        </div>
                      )}
                      {community.isMasterPlanned !== undefined && (
                        <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <p className="text-xs text-gray-500 mb-1">Master Planned</p>
                          <p className="text-sm font-semibold text-slate-900">{community.isMasterPlanned ? 'Yes' : 'No'}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* School District Information */}
                {community.schoolDistrict && (
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                      </svg>
                      <h3 className="text-base font-semibold text-blue-900">School District</h3>
                    </div>
                    <p className="text-2xl font-bold text-blue-900 mb-4">{community.schoolDistrict}</p>
                    {(community.elementarySchool || community.middleSchool || community.highSchool) && (
                      <div className="space-y-2">
                        {community.elementarySchool && (
                          <div className="flex items-center gap-3 p-2.5 bg-white/60 rounded-lg">
                            <div className="h-7 w-7 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xs">
                              E
                            </div>
                            <span className="text-sm font-medium text-slate-700">{community.elementarySchool}</span>
                          </div>
                        )}
                        {community.middleSchool && (
                          <div className="flex items-center gap-3 p-2.5 bg-white/60 rounded-lg">
                            <div className="h-7 w-7 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">
                              M
                            </div>
                            <span className="text-sm font-medium text-slate-700">{community.middleSchool}</span>
                          </div>
                        )}
                        {community.highSchool && (
                          <div className="flex items-center gap-3 p-2.5 bg-white/60 rounded-lg">
                            <div className="h-7 w-7 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold text-xs">
                              H
                            </div>
                            <span className="text-sm font-medium text-slate-700">{community.highSchool}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Amenities Section */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between p-5 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <h3 className="text-base font-semibold text-slate-900">Amenities</h3>
                    </div>
                    <span className="text-sm text-gray-400 font-medium">{totalAmenities}</span>
                  </div>

                  {/* Categorized Amenities */}
                  <div className="divide-y divide-gray-100">
                    {amenitiesCategories.map((category) => {
                      const isExpanded = expandedCategories.includes(category.id);
                      const iconColors = {
                        blue: 'text-blue-600',
                        green: 'text-green-600',
                        purple: 'text-purple-600',
                        amber: 'text-amber-600',
                        rose: 'text-rose-600'
                      };

                      return (
                        <div key={category.id}>
                          <button
                            onClick={() => toggleCategory(category.id)}
                            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              {/* Category Icon */}
                              <div className={iconColors[category.color as keyof typeof iconColors]}>
                                {category.icon === 'water' && (
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.5 3A2.5 2.5 0 003 5.5v9A2.5 2.5 0 005.5 17h9a2.5 2.5 0 002.5-2.5v-9A2.5 2.5 0 0014.5 3h-9zm4.5 11c-1.657 0-3-1.12-3-2.5S8.343 9 10 9s3 1.12 3 2.5-1.343 2.5-3 2.5z" clipRule="evenodd" />
                                  </svg>
                                )}
                                {category.icon === 'sports' && (
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 9a1 1 0 100-2 1 1 0 000 2zm3-1a1 1 0 11-2 0 1 1 0 012 0zm-1 4a1 1 0 100-2 1 1 0 000 2zm4-3a1 1 0 11-2 0 1 1 0 012 0z" />
                                  </svg>
                                )}
                                {category.icon === 'fitness' && (
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                                  </svg>
                                )}
                                {category.icon === 'family' && (
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                  </svg>
                                )}
                                {category.icon === 'social' && (
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
                                  </svg>
                                )}
                                {category.icon === 'facilities' && (
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                                  </svg>
                                )}
                              </div>
                              <span className="text-sm font-medium text-slate-900">{category.name}</span>
                              <span className="text-xs text-gray-400 ml-1">({category.count})</span>
                            </div>
                            <svg
                              className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              strokeWidth="2"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>

                          {/* Expanded Items */}
                          {isExpanded && (
                            <div className="px-4 pb-4 space-y-2 bg-gray-50/50">
                              {category.items.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2 py-2 px-3 bg-white rounded-lg border border-gray-100">
                                  <div className="h-2 w-2 bg-gray-300 rounded-full"></div>
                                  <span className="text-sm text-slate-700">{item}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Builders Section */}
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <h3 className="text-base font-semibold text-slate-900 mb-4">Builders</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {builders.map((builder) => (
                      <div key={builder.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-gold-300 transition-colors cursor-pointer">
                        <div className={`h-10 w-10 ${builder.icon === 'leaf' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'} rounded-full flex items-center justify-center`}>
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            {builder.icon === 'leaf' ? (
                              <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
                            ) : (
                              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                            )}
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{builder.name}</p>
                          <p className="text-xs text-gray-500">{builder.subtitle}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab Content: Threads */}
            {activeTab === 'threads' && (
              <div className="space-y-4 animate-fade">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-slate-900">Community Discussions</h3>
                  <button className="bg-slate-900 hover:bg-slate-800 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    New Topic
                  </button>
                </div>

                {threads.map((thread) => (
                  <div
                    key={thread.id}
                    className={`bg-white rounded-xl shadow-sm p-4 relative overflow-hidden group hover:border-gold-300 transition-all cursor-pointer ${
                      thread.isPinned ? 'border border-gold-200' : 'border border-gray-200'
                    }`}
                  >
                    {thread.isPinned && <div className="absolute top-0 left-0 w-1 h-full bg-gold-400"></div>}
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3">
                        {thread.isPinned && (
                          <div className="mt-1">
                            <svg className="w-4 h-4 text-gold-500 fill-gold-500" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M10 2l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6l2-6z" />
                            </svg>
                          </div>
                        )}
                        <div>
                          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border uppercase tracking-wide ${
                            thread.isPinned
                              ? 'text-gold-600 bg-gold-50 border-gold-100'
                              : 'text-gray-500 bg-gray-100'
                          }`}>
                            {thread.category}
                          </span>
                          <h4 className="text-sm font-semibold text-slate-900 mt-1 group-hover:text-gold-600 transition-colors">
                            {thread.title}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">
                            {thread.isPinned ? `Started by Sarah Thompson · ${thread.time}` : `Last activity ${thread.time}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-gray-400 bg-gray-50 px-2 py-1 rounded-md">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                        </svg>
                        <span className="text-xs font-medium">{thread.replies}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab Content: Updates */}
            {activeTab === 'updates' && (
              <div className="space-y-6 animate-fade">

                {/* Awards Section */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Awards</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {awards.map((award, idx) => (
                      <div key={idx} className={`bg-gradient-to-br ${award.color === 'amber' ? 'from-amber-50 to-white border-amber-100' : 'from-emerald-50 to-white border-emerald-100'} border rounded-xl p-4 flex gap-4`}>
                        <div className={`h-10 w-10 ${award.color === 'amber' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'} rounded-full flex items-center justify-center shrink-0`}>
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            {award.color === 'amber' ? (
                              <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                            ) : (
                              <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
                            )}
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{award.title}</p>
                          <p className={`text-xs ${award.color === 'amber' ? 'text-amber-700' : 'text-emerald-700'} font-medium mt-0.5`}>
                            {award.year} · {award.issuer}
                          </p>
                          <p className="text-xs text-gray-500 mt-2 leading-snug">{award.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming Events */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Upcoming Events</h3>
                  <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
                    {events.map((event, idx) => (
                      <div key={idx} className="p-4 flex gap-4 hover:bg-gray-50 transition-colors">
                        <div className="flex flex-col items-center justify-center h-14 w-12 bg-gray-100 rounded-lg shrink-0 border border-gray-200">
                          <span className="text-[10px] font-bold text-red-500 uppercase">{event.month}</span>
                          <span className="text-lg font-bold text-slate-900 leading-none">{event.day}</span>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900">{event.title}</h4>
                          <p className="text-xs text-gray-500 mt-1 line-clamp-1">{event.subtitle}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Tab Content: Phases */}
            {activeTab === 'phases' && (
              <div className="space-y-6 animate-fade">
                {/* Phase Selector */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <label htmlFor="phase-selector" className="text-sm font-semibold text-gray-700 whitespace-nowrap">
                      Select Phase:
                    </label>
                    <select
                      id="phase-selector"
                      value={selectedPhaseIndex}
                      onChange={(e) => setSelectedPhaseIndex(Number(e.target.value))}
                      className="flex-1 px-4 py-2.5 bg-white border-2 border-gray-200 rounded-lg text-sm font-medium text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all cursor-pointer hover:border-gray-300"
                    >
                      {phases.map((phase, idx) => (
                        <option key={idx} value={idx}>
                          {phase.name} - {phase.available} Available
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Selected Phase Display */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                  {/* Phase Header */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-50/50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-900">{phases[selectedPhaseIndex].name}</h3>
                    <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                      Available {phases[selectedPhaseIndex].available}
                    </span>
                  </div>

                    <div className="p-6 space-y-6">
                      {/* Interactive Lot Map */}
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200 p-6">
                        <svg
                          viewBox="0 0 800 400"
                          className="w-full h-auto"
                          style={{ maxHeight: '400px' }}
                        >
                          {/* Street/Road */}
                          <rect x="0" y="180" width="800" height="40" fill="#94a3b8" opacity="0.3" />
                          <text x="400" y="205" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="600">
                            Main Street
                          </text>

                          {/* Render Lots */}
                          {phases[selectedPhaseIndex].lots.map((lot, lotIdx) => {
                            // Calculate lot position (2-3 lots per row)
                            const lotsPerRow = Math.ceil(Math.sqrt(phases[selectedPhaseIndex].lots.length));
                            const row = Math.floor(lotIdx / lotsPerRow);
                            const col = lotIdx % lotsPerRow;
                            const lotWidth = 140;
                            const lotHeight = 100;
                            const spacing = 20;
                            const startX = (800 - (lotsPerRow * lotWidth + (lotsPerRow - 1) * spacing)) / 2;
                            const startY = row < Math.ceil(phases[selectedPhaseIndex].lots.length / lotsPerRow / 2) ? 30 : 260;

                            const x = startX + col * (lotWidth + spacing);
                            const y = startY + (row % Math.ceil(phases[selectedPhaseIndex].lots.length / lotsPerRow / 2)) * (lotHeight + spacing);

                            // Status colors
                            const colors = {
                              available: { fill: '#d1fae5', stroke: '#10b981', text: '#065f46' },
                              reserved: { fill: '#fed7aa', stroke: '#f97316', text: '#9a3412' },
                              sold: { fill: '#fee2e2', stroke: '#ef4444', text: '#991b1b' },
                            };
                            const lotColors = colors[lot.status as keyof typeof colors];

                            return (
                              <g key={lot.number} className="lot-group cursor-pointer transition-all hover:opacity-80">
                                {/* Lot Rectangle */}
                                <rect
                                  x={x}
                                  y={y}
                                  width={lotWidth}
                                  height={lotHeight}
                                  fill={lotColors.fill}
                                  stroke={lotColors.stroke}
                                  strokeWidth="3"
                                  rx="8"
                                  className="transition-all"
                                />

                                {/* Lot Number */}
                                <text
                                  x={x + lotWidth / 2}
                                  y={y + lotHeight / 2 - 10}
                                  textAnchor="middle"
                                  fill={lotColors.text}
                                  fontSize="24"
                                  fontWeight="bold"
                                >
                                  {lot.number}
                                </text>

                                {/* Status Badge */}
                                <text
                                  x={x + lotWidth / 2}
                                  y={y + lotHeight / 2 + 15}
                                  textAnchor="middle"
                                  fill={lotColors.text}
                                  fontSize="11"
                                  fontWeight="600"
                                  opacity="0.8"
                                >
                                  {lot.status.toUpperCase()}
                                </text>

                                {/* Price */}
                                <text
                                  x={x + lotWidth / 2}
                                  y={y + lotHeight / 2 + 32}
                                  textAnchor="middle"
                                  fill={lotColors.text}
                                  fontSize="12"
                                  fontWeight="500"
                                >
                                  {lot.price}
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      </div>

                      {/* Legend */}
                      <div className="flex items-center justify-center gap-6 py-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                          <span className="text-xs font-medium text-gray-700">Available</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                          <span className="text-xs font-medium text-gray-700">Reserved</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <span className="text-xs font-medium text-gray-700">Sold</span>
                        </div>
                      </div>

                      {/* Lot Cards Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {phases[selectedPhaseIndex].lots.map((lot) => (
                          <div
                            key={lot.number}
                            className={`bg-white rounded-lg border-2 p-4 transition-all ${
                              lot.status === 'available'
                                ? 'border-emerald-200 hover:border-emerald-400 hover:shadow-md'
                                : lot.status === 'reserved'
                                ? 'border-orange-200'
                                : 'border-gray-200 bg-gray-50/50'
                            }`}
                          >
                            {/* Lot Header */}
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h4 className={`text-lg font-bold ${
                                  lot.status === 'sold' ? 'text-gray-400' : 'text-slate-900'
                                }`}>
                                  Lot {lot.number}
                                </h4>
                                <div className="flex items-center gap-1.5 mt-1">
                                  <svg className={`w-4 h-4 ${lot.status === 'sold' ? 'text-gray-400' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                  </svg>
                                  <p className={`text-xs font-medium ${
                                    lot.status === 'sold' ? 'text-gray-400' : 'text-gray-600'
                                  }`}>
                                    {lot.builder}
                                  </p>
                                </div>
                              </div>
                              <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                                lot.status === 'available'
                                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                                  : lot.status === 'reserved'
                                  ? 'bg-orange-100 text-orange-700 border border-orange-300'
                                  : 'bg-red-100 text-red-700 border border-red-300'
                              }`}>
                                {lot.status}
                              </span>
                            </div>

                            {/* Price */}
                            <p className={`text-xl font-bold mb-4 ${
                              lot.status === 'sold' ? 'text-gray-400 line-through' : 'text-slate-900'
                            }`}>
                              {lot.price}
                            </p>

                            {/* Action Button */}
                            {lot.status === 'available' && (
                              <button className="w-full py-2.5 bg-gradient-to-r from-gold-mid to-gold-deep text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all hover:scale-[1.02]">
                                Purchase
                              </button>
                            )}
                            {lot.status === 'reserved' && (
                              <button className="w-full py-2.5 bg-gray-200 text-gray-700 rounded-lg font-semibold text-sm hover:bg-gray-300 transition-colors">
                                Join Waitlist
                              </button>
                            )}
                            {lot.status === 'sold' && (
                              <div className="w-full py-2.5 bg-gray-100 text-gray-400 rounded-lg font-semibold text-sm text-center cursor-not-allowed">
                                Sold Out
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
              </div>
            )}

          </div>
        </main>

          {/* Right Sidebar - Context */}
          <aside className="hidden xl:block xl:w-80 flex-shrink-0 overflow-y-auto bg-gray-50/30 border-l border-gray-100">
            <div className="sticky top-0 px-6 py-6 space-y-6 max-h-screen overflow-y-auto">

              {/* Location & Map */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-2 p-4 border-b border-gray-100">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <h3 className="text-base font-semibold text-slate-900">Location & Map</h3>
                </div>

                {/* Google Maps Embed */}
                <div className="relative">
                  <iframe
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3437.8!2d${community.longitude}!3d${community.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDA5JzAwLjciTiA5NcKwMTknMTIuNyJX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus`}
                    width="100%"
                    height="280"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                  ></iframe>

                  {/* Street View Button */}
                  <a
                    href={`https://www.google.com/maps/@${community.latitude},${community.longitude},3a,75y,90t/data=!3m6!1e1!3m4!1s0!2e0!7i13312!8i6656`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-xs font-medium text-amber-600 border border-amber-200"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                    </svg>
                    Street View
                  </a>
                </div>

                {/* Get Directions Button */}
                <div className="p-3 border-t border-gray-100">
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${community.latitude},${community.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-2 text-xs font-semibold text-center text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
                  >
                    Get Directions
                  </a>
                </div>
              </div>

              {/* Admins */}
              <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-900 tracking-tight">Community Admins</h3>
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    {loadingAdmins ? '...' : communityAdmins.length}
                  </span>
                </div>
                <div className="space-y-4">
                  {loadingAdmins ? (
                    <div className="text-center py-6">
                      <div className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-solid border-emerald-600 border-r-transparent"></div>
                      <p className="text-xs text-gray-500 mt-2">Loading admins...</p>
                    </div>
                  ) : communityAdmins.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-4">No community admins assigned yet</p>
                  ) : (
                    communityAdmins.map((admin) => (
                      <div key={admin.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-white">
                              {(admin.first_name?.[0] || admin.email[0]).toUpperCase()}
                            </span>
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-sm font-medium text-gray-900 truncate">
                              {admin.first_name && admin.last_name ? `${admin.first_name} ${admin.last_name}` : admin.email}
                            </span>
                          </div>
                        </div>
                        <button className="text-gray-400 hover:text-emerald-500 transition flex-shrink-0">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                          </svg>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* All Users (Admin Mode Only) */}
              {adminMode && user?.role === 'community_admin' && (
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 backdrop-blur-sm rounded-xl shadow-lg border-2 border-purple-200/50 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-purple-100">
                        <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      </div>
                      <h3 className="text-sm font-bold text-purple-900 tracking-tight">All Users</h3>
                    </div>
                    <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                      {loadingUsers ? '...' : allUsers.length} users
                    </span>
                  </div>

                  {/* Search Bar */}
                  <div className="mb-3">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search users..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/80"
                      />
                      <svg className="absolute left-3 top-2.5 w-3.5 h-3.5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>

                  {/* Users List */}
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {loadingUsers ? (
                      <div className="text-center py-8">
                        <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-solid border-purple-600 border-r-transparent"></div>
                        <p className="text-xs text-purple-600 mt-2">Loading users...</p>
                      </div>
                    ) : allUsers.length === 0 ? (
                      <p className="text-xs text-purple-500 text-center py-4">No users found</p>
                    ) : (
                      allUsers
                        .filter((u) => {
                          if (!searchQuery) return true;
                          const query = searchQuery.toLowerCase();
                          return (
                            u.email.toLowerCase().includes(query) ||
                            u.firstName?.toLowerCase().includes(query) ||
                            u.lastName?.toLowerCase().includes(query) ||
                            u.role.toLowerCase().includes(query)
                          );
                        })
                        .map((u) => (
                          <div key={u.id} className="flex items-center justify-between p-3 bg-white/80 rounded-lg hover:bg-white/100 transition-colors border border-purple-100/50">
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center flex-shrink-0">
                                <span className="text-xs font-bold text-white">
                                  {(u.firstName?.[0] || u.email[0]).toUpperCase()}
                                </span>
                              </div>
                              <div className="flex flex-col min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-semibold text-gray-900 truncate">
                                    {u.firstName && u.lastName ? `${u.firstName} ${u.lastName}` : u.email}
                                  </span>
                                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded flex-shrink-0 ${
                                    u.role === 'community_admin' ? 'bg-purple-100 text-purple-700' :
                                    u.role === 'builder' ? 'bg-amber-100 text-amber-700' :
                                    u.role === 'community' ? 'bg-emerald-100 text-emerald-700' :
                                    'bg-blue-100 text-blue-700'
                                  }`}>
                                    {u.role.replace('_', ' ')}
                                  </span>
                                </div>
                                <span className="text-[10px] text-gray-500 truncate">{u.email}</span>
                              </div>
                            </div>
                            <button className="text-purple-400 hover:text-purple-600 transition flex-shrink-0">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                              </svg>
                            </button>
                          </div>
                        ))
                    )}
                  </div>
                </div>
              )}

              {/* Footer Links */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 px-2">
                <a href="#" className="text-xs text-gray-400 hover:underline">Privacy</a>
                <a href="#" className="text-xs text-gray-400 hover:underline">Terms</a>
                <span className="text-xs text-gray-300">Artitec © 2024</span>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
