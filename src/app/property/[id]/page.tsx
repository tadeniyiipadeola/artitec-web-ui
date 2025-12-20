'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Image from 'next/image';

/**
 * PROPERTY DETAIL PAGE
 *
 * Aligned with iOS PropertyPage.swift structure
 *
 * Features:
 * - Premium header with carousel
 * - 3-tab system (Overview, Details, Gallery)
 * - Interactive engagement (likes, comments, saves)
 * - Comprehensive property information
 * - Builder and community navigation
 * - Sales rep contact
 * - Mortgage calculator
 * - Virtual tour integration
 * - Full-screen gallery modal
 */

type Tab = 'overview' | 'details' | 'gallery';

export default function PropertyDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [selectedTab, setSelectedTab] = useState<Tab>('overview');
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showFullScreenGallery, setShowFullScreenGallery] = useState(false);

  // Engagement state
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [commentCount, setCommentCount] = useState(0);
  const [saveCount, setSaveCount] = useState(0);
  const [comments, setComments] = useState<string[]>([]);
  const [newComment, setNewComment] = useState('');

  // About section
  const [showFullAbout, setShowFullAbout] = useState(false);

  const propertyId = params.id as string;

  useEffect(() => {
    loadPropertyData();
  }, [propertyId]);

  const loadPropertyData = async () => {
    try {
      setLoading(true);

      // TODO: Replace with actual API call
      // const response = await fetch(`/api/v1/properties/${params.id}`);
      // const data = await response.json();

      // Mock data for development
      const mockData = {
        id: propertyId,
        title: 'The Westfield Modern Farmhouse',
        price: '$825,000',
        beds: 4,
        baths: 3.0,
        sqft: 2860,
        lotSize: '0.24 ac (10,454 sqft)',
        yearBuilt: '2025',
        address: '1234 Meadow Vista Lane',
        location: 'Plano, TX 75024',
        about: 'This stunning modern farmhouse blends contemporary design with classic charm. Features include a vaulted great room with floor-to-ceiling windows, chef\'s kitchen with quartz countertops and premium appliances, spacious master suite with spa-inspired bathroom, and seamless indoor-outdoor living space perfect for entertaining.',
        gallery: [
          '/artitec_logo.png',
          '/artitec_logo.png',
          '/artitec_logo.png',
        ],
        builder: {
          id: '1',
          name: 'Artitec Builders',
          verified: true,
          rating: 4.7,
        },
        community: {
          id: '1',
          name: 'The Highlands',
          location: 'Plano, TX',
          verified: true,
          rating: 4.4,
        },
        salesRep: {
          id: '1',
          name: 'Morgan Reyes',
          title: 'New Home Consultant',
          email: 'morgan.reyes@artitec.com',
          phone: '+1 (832) 555-1234',
        },
        highlights: [
          'Vaulted Great Room',
          'Chef\'s Kitchen',
          'Energy-Efficient Windows',
          'Covered Patio',
          'Smart Home Pre-Wiring',
          'Hardwood Floors',
          '3-Car Garage',
          'Walk-In Pantry',
        ],
        status: 'Available',
        moveInDate: 'June 2025',
        isQuickMoveIn: false,
        virtualTourUrl: 'https://example.com/tour',
        hoaFees: '$85/month',
        propertyTax: '$8,450/year',
        schools: {
          elementary: { name: 'Meadow Elementary', rating: 9.2, distance: '0.8 mi' },
          middle: { name: 'Porter Middle School', rating: 8.8, distance: '1.2 mi' },
          high: { name: 'Plano Senior High', rating: 9.5, distance: '2.1 mi' },
        },
        utilities: {
          water: 'City Water',
          electricity: 'TXU Energy',
          gas: 'Atmos Energy',
          internet: 'AT&T Fiber, Spectrum',
        },
        features: [
          { category: 'Interior', items: ['Hardwood Floors', 'Granite Countertops', 'Stainless Appliances'] },
          { category: 'Exterior', items: ['Covered Patio', 'Sprinkler System', 'Professional Landscaping'] },
          { category: 'Efficiency', items: ['Energy Star Windows', 'LED Lighting', 'Smart Thermostat'] },
        ],
        incentives: [
          {
            title: '$10,000 Closing Cost Credit',
            description: 'Builder will credit up to $10,000 toward closing costs with preferred lender',
            expirationDate: '2025-03-31',
            type: 'closingCosts',
          },
        ],
        planImages: ['/artitec_logo.png'],
        specifications: {
          price: '$825,000',
          bedrooms: '4',
          bathrooms: '3.0',
          sqft: '2,860',
          lotSize: '0.24 ac',
          yearBuilt: '2025',
          stories: '1',
          garage: '3-car',
        },
        likeCount: 42,
        commentCount: 8,
        saveCount: 15,
      };

      setProperty(mockData);
      setLikeCount(mockData.likeCount);
      setCommentCount(mockData.commentCount);
      setSaveCount(mockData.saveCount);
    } catch (error) {
      console.error('Error loading property:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  const handleSave = () => {
    setSaved(!saved);
    setSaveCount(prev => saved ? prev - 1 : prev + 1);
  };

  const handlePostComment = () => {
    const trimmed = newComment.trim();
    if (!trimmed) return;
    setComments([...comments, trimmed]);
    setNewComment('');
    setCommentCount(prev => prev + 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-mid"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Not Found</h2>
          <p className="text-gray-600 mb-4">The property you're looking for doesn't exist.</p>
          <button
            onClick={() => router.push('/homefeed')}
            className="px-6 py-2 bg-gold-mid text-white rounded-lg hover:bg-gold-deep"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with back button and actions */}
      <div className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="font-medium">Back</span>
            </button>

            <div className="flex items-center gap-4">
              <button
                onClick={handleSave}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg
                  className={`w-6 h-6 ${saved ? 'fill-gold-mid text-gold-mid' : 'text-gray-600'}`}
                  fill={saved ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
              </button>

              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Premium Header with Image Carousel */}
        <div className="relative mb-6">
          <div className="relative h-[420px] rounded-xl overflow-hidden">
            {/* Image Carousel */}
            <div className="relative h-full">
              <Image
                src={property.gallery[currentImageIndex]}
                alt={property.title}
                fill
                className="object-cover"
                priority
              />

              {/* Gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Property info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h1 className="text-2xl font-bold mb-2 drop-shadow-lg">{property.title}</h1>

                {/* Builder & Community */}
                <div className="flex items-center gap-2 mb-2 text-sm">
                  <button
                    onClick={() => router.push(`/profile/${property.builder.id}`)}
                    className="font-semibold hover:underline"
                  >
                    {property.builder.name}
                  </button>
                  {property.builder.verified && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )}
                  <span>•</span>
                  <button
                    onClick={() => router.push(`/profile/${property.community.id}`)}
                    className="font-semibold hover:underline"
                  >
                    {property.community.name}
                  </button>
                  {property.community.verified && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )}
                </div>

                {/* Location */}
                <p className="text-sm opacity-90 mb-3">{property.location}</p>

                {/* Specs */}
                <div className="flex items-center gap-4 text-sm font-medium">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    {property.beds} beds
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {property.baths} baths
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                    {property.sqft.toLocaleString()} sqft
                  </span>
                </div>
              </div>

              {/* Navigation arrows */}
              {property.gallery.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? property.gallery.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev === property.gallery.length - 1 ? 0 : prev + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}

              {/* Image counter */}
              <div className="absolute top-4 right-4 px-3 py-1 bg-black/70 rounded-full text-white text-sm font-medium">
                {currentImageIndex + 1} / {property.gallery.length}
              </div>

              {/* Full screen button */}
              <button
                onClick={() => setShowFullScreenGallery(true)}
                className="absolute top-4 left-4 px-3 py-1 bg-black/70 hover:bg-black/80 rounded-full text-white text-sm font-medium flex items-center gap-2 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                View Gallery
              </button>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-3">About</h2>
          <p className={`text-gray-700 leading-relaxed ${!showFullAbout && 'line-clamp-3'}`}>
            {property.about}
          </p>
          <button
            onClick={() => setShowFullAbout(!showFullAbout)}
            className="text-gold-mid hover:text-gold-deep font-medium text-sm mt-2"
          >
            {showFullAbout ? 'Read less' : 'Read more'}
          </button>
        </div>

        {/* Stats Pills */}
        <div className="mb-6 space-y-4">
          {/* Price Card */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 shadow-sm border border-gold-mid/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-500 tracking-wider mb-1">ASKING PRICE</p>
                <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-deep to-gold-deep">
                  {property.price}
                </p>
              </div>
              <div className="p-3 bg-gold-mid/5 rounded-full">
                <svg className="w-6 h-6 text-gold-mid" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>

          {/* Engagement Stats */}
          <div className="grid grid-cols-4 gap-3">
            <button
              onClick={() => setShowFullScreenGallery(true)}
              className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-center gap-2 text-blue-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-bold">{property.gallery.length}</span>
              </div>
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 hover:border-orange-300 transition-colors"
            >
              <div className="flex items-center justify-center gap-2 text-orange-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span className="text-sm font-bold">{commentCount}</span>
              </div>
            </button>

            <button
              onClick={handleSave}
              className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 hover:border-purple-300 transition-colors"
            >
              <div className={`flex items-center justify-center gap-2 ${saved ? 'text-purple-600' : 'text-purple-600'}`}>
                <svg
                  className="w-5 h-5"
                  fill={saved ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
                <span className="text-sm font-bold">{saveCount}</span>
              </div>
            </button>

            <button
              onClick={handleLike}
              className="bg-white rounded-lg p-3 shadow-sm border border-gray-200 hover:border-red-300 transition-colors"
            >
              <div className={`flex items-center justify-center gap-2 ${liked ? 'text-red-600' : 'text-red-600'}`}>
                <svg
                  className="w-5 h-5"
                  fill={liked ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                <span className="text-sm font-bold">{likeCount}</span>
              </div>
            </button>
          </div>
        </div>

        {/* Primary CTAs */}
        <div className="flex gap-3 mb-6">
          <button className="flex-1 bg-gradient-to-r from-gold-deep to-gold-deep hover:from-gold-deep hover:to-gold-mid text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-gold-mid/40 hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Schedule Tour
          </button>

          <button className="px-8 py-4 bg-white border-2 border-gold-mid text-gold-deep font-bold rounded-xl hover:bg-gold-mid/5 transition-colors flex items-center gap-2 shadow-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Contact
          </button>
        </div>

        {/* Tab Bar */}
        <div className="bg-white border-b sticky top-[73px] z-10 mb-6 rounded-t-xl">
          <div className="flex">
            {(['overview', 'details', 'gallery'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
                  selectedTab === tab
                    ? 'text-gold-mid'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {selectedTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-mid" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {selectedTab === 'overview' && (
          <OverviewTab property={property} showComments={showComments} comments={comments} newComment={newComment} setNewComment={setNewComment} handlePostComment={handlePostComment} />
        )}

        {selectedTab === 'details' && (
          <DetailsTab property={property} />
        )}

        {selectedTab === 'gallery' && (
          <GalleryTab property={property} onImageClick={(index: number) => { setCurrentImageIndex(index); setShowFullScreenGallery(true); }} />
        )}
      </div>

      {/* Full Screen Gallery Modal */}
      {showFullScreenGallery && (
        <FullScreenGalleryModal
          images={property.gallery}
          initialIndex={currentImageIndex}
          onClose={() => setShowFullScreenGallery(false)}
        />
      )}
    </div>
  );
}

// Overview Tab Component
function OverviewTab({ property, showComments, comments, newComment, setNewComment, handlePostComment }: any) {
  return (
    <div className="space-y-6">
      {/* Highlights */}
      {property.highlights && property.highlights.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Highlights</h3>
          <div className="flex flex-wrap gap-2">
            {property.highlights.map((highlight: string, index: number) => (
              <span
                key={index}
                className="px-4 py-2 bg-gold-mid/5 text-gold-deep rounded-full text-sm font-medium border border-gold-mid/20"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Availability */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Availability</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b">
            <span className="text-gray-600">Status</span>
            <span className="font-semibold text-green-600">{property.status}</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <span className="text-gray-600">Move-In Date</span>
            <span className="font-semibold text-gray-900">{property.moveInDate}</span>
          </div>
        </div>
      </div>

      {/* Virtual Tour */}
      {property.virtualTourUrl && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Virtual Tour</h3>
          <a
            href={property.virtualTourUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-gradient-to-r from-gold-deep to-gold-deep text-white rounded-lg hover:from-gold-deep hover:to-gold-mid transition-all"
          >
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold">Take Virtual Tour</span>
            </div>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      )}

      {/* Fees & Dues */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Fees & Dues</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {property.hoaFees && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600">HOA Dues</p>
                  <p className="text-lg font-bold text-gray-900">{property.hoaFees}</p>
                </div>
              </div>
            </div>
          )}

          {property.propertyTax && (
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Property Tax</p>
                  <p className="text-lg font-bold text-gray-900">{property.propertyTax}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Schools */}
      {property.schools && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Schools & Neighborhood</h3>
          <div className="space-y-3">
            {Object.entries(property.schools).map(([level, school]: [string, any]) => (
              <div key={level} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">{school.name}</p>
                    <p className="text-xs text-gray-500">{level.charAt(0).toUpperCase() + level.slice(1)} • {school.distance}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-sm font-bold text-gray-900">{school.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Utilities */}
      {property.utilities && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Utilities & Services</h3>
          <div className="grid md:grid-cols-2 gap-3">
            {Object.entries(property.utilities).map(([utility, provider]: [string, any]) => (
              <div key={utility} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600 capitalize">{utility}</span>
                <span className="font-medium text-gray-900">{provider}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Features */}
      {property.features && property.features.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Features & Upgrades</h3>
          {property.features.map((category: any, index: number) => (
            <div key={index} className="mb-4 last:mb-0">
              <h4 className="font-semibold text-gray-700 mb-2">{category.category}</h4>
              <ul className="space-y-1">
                {category.items.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-600">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Incentives */}
      {property.incentives && property.incentives.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Special Offers</h3>
          {property.incentives.map((incentive: any, index: number) => (
            <div key={index} className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                  </svg>
                  <h4 className="font-bold text-gray-900">{incentive.title}</h4>
                </div>
                {incentive.expirationDate && (
                  <span className="text-xs text-orange-600 font-medium bg-orange-100 px-2 py-1 rounded">
                    Expires {new Date(incentive.expirationDate).toLocaleDateString()}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-700">{incentive.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Builder & Community */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Builder & Community</h3>
        <div className="space-y-3">
          {/* Builder */}
          <button
            onClick={() => window.location.href = `/profile/${property.builder.id}`}
            className="w-full flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-lg">
                {property.builder.name.charAt(0)}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-gray-900">{property.builder.name}</p>
                  {property.builder.verified && (
                    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )}
                </div>
                <p className="text-sm text-gray-600">Builder</p>
              </div>
            </div>
            <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Community */}
          <button
            onClick={() => window.location.href = `/profile/${property.community.id}`}
            className="w-full flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-gray-900">{property.community.name}</p>
                  {property.community.verified && (
                    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  )}
                </div>
                <p className="text-sm text-gray-600">{property.community.location}</p>
              </div>
            </div>
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Sales Rep */}
      {property.salesRep && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Sales Representative</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-bold text-2xl">
              {property.salesRep.name.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-gray-900">{property.salesRep.name}</p>
              <p className="text-sm text-gray-600">{property.salesRep.title}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <a
              href={`tel:${property.salesRep.phone}`}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call
            </a>
            <a
              href={`mailto:${property.salesRep.email}`}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email
            </a>
          </div>
        </div>
      )}

      {/* Comments Section */}
      {showComments && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Comments</h3>

          {comments.length === 0 ? (
            <p className="text-gray-500 text-sm mb-4">No comments yet. Be the first to comment!</p>
          ) : (
            <div className="space-y-3 mb-4">
              {comments.map((comment: string, index: number) => (
                <div key={index} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-gray-300" />
                  <p className="text-sm text-gray-700">{comment}</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handlePostComment()}
              placeholder="Write a comment..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-mid focus:border-transparent"
            />
            <button
              onClick={handlePostComment}
              className="px-6 py-2 bg-gold-mid hover:bg-gold-deep text-white font-semibold rounded-lg transition-colors"
            >
              Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Details Tab Component
function DetailsTab({ property }: any) {
  return (
    <div className="space-y-6">
      {/* House Plans */}
      {property.planImages && property.planImages.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">House Plans</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {property.planImages.map((image: string, index: number) => (
              <div key={index} className="relative h-64 rounded-lg overflow-hidden border border-gray-200">
                <Image
                  src={image}
                  alt={`Floor plan ${index + 1}`}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Specifications Grid */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Specifications</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {Object.entries(property.specifications).map(([key, value]: [string, any]) => (
            <div key={key} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                <p className="font-semibold text-gray-900">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mortgage Calculator */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Mortgage Calculator</h3>
        <MortgageCalculator price={parseFloat(property.price.replace(/[^0-9]/g, ''))} />
      </div>
    </div>
  );
}

// Gallery Tab Component
function GalleryTab({ property, onImageClick }: any) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Photo Gallery</h3>
      <div className="grid md:grid-cols-3 gap-4">
        {property.gallery.map((image: string, index: number) => (
          <button
            key={index}
            onClick={() => onImageClick(index)}
            className="relative h-64 rounded-lg overflow-hidden hover:opacity-90 transition-opacity"
          >
            <Image
              src={image}
              alt={`Property image ${index + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

// Full Screen Gallery Modal
function FullScreenGalleryModal({ images, initialIndex, onClose }: any) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  return (
    <div className="fixed inset-0 z-50 bg-black">
      <div className="relative h-full flex items-center justify-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative w-full h-full">
          <Image
            src={images[currentIndex]}
            alt={`Image ${currentIndex + 1}`}
            fill
            className="object-contain"
          />
        </div>

        {images.length > 1 && (
          <>
            <button
              onClick={() => setCurrentIndex((prev: number) => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentIndex((prev: number) => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/70 rounded-full text-white text-sm font-medium">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}

// Mortgage Calculator Component
function MortgageCalculator({ price }: { price: number }) {
  const [downPayment, setDownPayment] = useState(price * 0.2);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const loanAmount = price - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const numberOfPayments = loanTerm * 12;
  const monthlyPayment =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Down Payment: ${downPayment.toLocaleString()}
        </label>
        <input
          type="range"
          min={price * 0.05}
          max={price * 0.5}
          step={1000}
          value={downPayment}
          onChange={(e) => setDownPayment(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Interest Rate: {interestRate}%
        </label>
        <input
          type="range"
          min={3}
          max={10}
          step={0.1}
          value={interestRate}
          onChange={(e) => setInterestRate(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Loan Term: {loanTerm} years
        </label>
        <select
          value={loanTerm}
          onChange={(e) => setLoanTerm(Number(e.target.value))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-mid focus:border-transparent"
        >
          <option value={15}>15 years</option>
          <option value={20}>20 years</option>
          <option value={30}>30 years</option>
        </select>
      </div>

      <div className="p-6 bg-gradient-to-br from-gold-mid/5 to-orange-50 border-2 border-gold-mid/20 rounded-lg">
        <p className="text-sm text-gray-600 mb-1">Estimated Monthly Payment</p>
        <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-deep to-orange-600">
          ${Math.round(monthlyPayment).toLocaleString()}/mo
        </p>
        <p className="text-xs text-gray-500 mt-2">
          Principal & Interest only. Does not include taxes, insurance, or HOA fees.
        </p>
      </div>
    </div>
  );
}
