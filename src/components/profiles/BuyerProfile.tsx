'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

/**
 * BUYER PROFILE COMPONENT
 *
 * Public/Private profile view for buyers.
 *
 * Features:
 * - Privacy Toggle: Buyers can make their profile private or public
 * - Header: Avatar, name, location, bio
 * - ViewMode: Owner (edit mode + privacy settings) vs Visitor (follow mode)
 * - Limited public information (buyers are mainly consumers, not content creators)
 * - Owner can see their saved properties, tours, preferences
 *
 * Privacy Levels:
 * - Private (default): Only owner can view full profile
 * - Public: Anyone can view basic profile information
 *
 * TODO: Align with iOS BuyerView.swift structure when available
 *
 * Props:
 * - profileId: Buyer public ID
 * - isOwner: Whether current user owns this profile
 * - isPublic: Whether this profile is set to public
 * - data: Buyer profile data
 */

interface BuyerProfileProps {
  profileId: string;
  isOwner: boolean;
  isPublic: boolean;
  data: any;
}

export default function BuyerProfile({ profileId, isOwner, isPublic, data }: BuyerProfileProps) {
  const router = useRouter();
  const [isFollowing, setIsFollowing] = useState(false);
  const [buyerData, setBuyerData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  useEffect(() => {
    loadBuyerData();
  }, [profileId]);

  const loadBuyerData = async () => {
    try {
      setLoading(true);

      // TODO: Replace with actual API call
      // const response = await fetch(`/api/v1/buyers/${profileId}/profile`);
      // const data = await response.json();

      // Mock data
      const mockData = {
        publicId: profileId,
        firstName: 'John',
        lastName: 'Smith',
        avatar: null,
        verified: false,
        followers: 45,
        following: 128,
        location: {
          city: 'Austin',
          state: 'TX',
        },
        bio: 'Looking for my dream home in the Austin area. Interested in modern design and smart home features.',
        memberSince: '2024-01-15',
        // Owner-only information
        savedPropertiesCount: 12,
        scheduledToursCount: 3,
        preferences: {
          priceRange: { min: 400000, max: 600000 },
          bedrooms: { min: 3, max: 5 },
          bathrooms: { min: 2, max: 3 },
        },
      };

      setBuyerData(mockData);
      setIsFollowing(false); // TODO: Get from user's follows
    } catch (error) {
      console.error('Error loading buyer data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    setIsFollowing(!isFollowing);
  };

  const handleEdit = () => {
    router.push(`/homefeed/buyer/profile`);
  };

  const handleTogglePrivacy = async () => {
    // TODO: Implement API call to toggle privacy
    console.log('Toggle privacy');
    setShowPrivacyModal(true);
  };

  if (loading || !buyerData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Avatar + Basic Info */}
          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="relative w-32 h-32 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-lg">
                {buyerData.avatar ? (
                  <Image src={buyerData.avatar} alt="Profile" fill className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                    <span className="text-4xl font-bold text-gray-600">
                      {buyerData.firstName.charAt(0)}
                      {buyerData.lastName.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              {/* Name + Verified */}
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">
                  {buyerData.firstName} {buyerData.lastName}
                </h1>
                {buyerData.verified && (
                  <svg className="w-7 h-7 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )}
              </div>

              {/* Location + Member Since */}
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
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
                  {buyerData.location.city}, {buyerData.location.state}
                </span>
                <span>•</span>
                <span>Member since {new Date(buyerData.memberSince).toLocaleDateString()}</span>
              </div>

              {/* Followers/Following */}
              <div className="flex items-center gap-4 text-sm mb-4">
                <span>
                  <span className="font-semibold text-gray-900">{buyerData.followers}</span>{' '}
                  <span className="text-gray-600">followers</span>
                </span>
                <span>
                  <span className="font-semibold text-gray-900">{buyerData.following}</span>{' '}
                  <span className="text-gray-600">following</span>
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                {isOwner ? (
                  <>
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
                      Edit Profile
                    </button>
                    <button
                      onClick={handleTogglePrivacy}
                      className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={
                            isPublic
                              ? 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                              : 'M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21'
                          }
                        />
                      </svg>
                      {isPublic ? 'Public Profile' : 'Private Profile'}
                    </button>
                  </>
                ) : (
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
                )}
              </div>
            </div>
          </div>

          {/* Bio */}
          {buyerData.bio && (
            <div className="mt-6">
              <p className="text-gray-700 leading-relaxed">{buyerData.bio}</p>
            </div>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {isOwner ? (
          // Owner View - Show personal stats and quick links
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Your Activity</h2>
              <div className="grid grid-cols-3 gap-6">
                <div
                  className="text-center p-4 bg-amber-50 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors"
                  onClick={() => router.push('/homefeed/buyer/saved-properties')}
                >
                  <div className="text-3xl font-bold text-amber-600">{buyerData.savedPropertiesCount}</div>
                  <div className="text-sm text-gray-600 mt-1">Saved Properties</div>
                </div>
                <div
                  className="text-center p-4 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                  onClick={() => router.push('/homefeed/buyer/tours')}
                >
                  <div className="text-3xl font-bold text-blue-600">{buyerData.scheduledToursCount}</div>
                  <div className="text-sm text-gray-600 mt-1">Scheduled Tours</div>
                </div>
                <div
                  className="text-center p-4 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors"
                  onClick={() => router.push('/homefeed/buyer/preferences')}
                >
                  <div className="text-3xl font-bold text-green-600">
                    ${(buyerData.preferences.priceRange.min / 1000).toFixed(0)}K-$
                    {(buyerData.preferences.priceRange.max / 1000).toFixed(0)}K
                  </div>
                  <div className="text-sm text-gray-600 mt-1">Budget Range</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid gap-3">
                <button
                  onClick={() => router.push('/homefeed/buyer/saved-properties')}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">Saved Properties</div>
                      <div className="text-sm text-gray-600">
                        View your {buyerData.savedPropertiesCount} saved homes
                      </div>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <button
                  onClick={() => router.push('/homefeed/buyer/tours')}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">Tour Schedule</div>
                      <div className="text-sm text-gray-600">
                        {buyerData.scheduledToursCount} upcoming tours
                      </div>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <button
                  onClick={() => router.push('/homefeed/buyer/preferences')}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                      />
                    </svg>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">Search Preferences</div>
                      <div className="text-sm text-gray-600">Update your home search criteria</div>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Visitor View - Limited public information
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <svg
              className="w-16 h-16 text-gray-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {buyerData.firstName}'s Profile
            </h3>
            <p className="text-gray-600">
              This buyer is actively searching for their dream home in {buyerData.location.city},{' '}
              {buyerData.location.state}.
            </p>
          </div>
        )}
      </div>

      {/* Privacy Settings Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Privacy Settings</h3>
            <p className="text-gray-600 mb-6">
              Choose who can see your profile. When set to private, only you can view your full profile
              information.
            </p>
            <div className="space-y-3 mb-6">
              <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-amber-600 transition-colors">
                <input type="radio" name="privacy" value="public" defaultChecked={isPublic} />
                <div>
                  <div className="font-semibold text-gray-900">Public Profile</div>
                  <div className="text-sm text-gray-600">Anyone can view your profile</div>
                </div>
              </label>
              <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-amber-600 transition-colors">
                <input type="radio" name="privacy" value="private" defaultChecked={!isPublic} />
                <div>
                  <div className="font-semibold text-gray-900">Private Profile</div>
                  <div className="text-sm text-gray-600">Only you can view your profile</div>
                </div>
              </label>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // TODO: Save privacy settings
                  setShowPrivacyModal(false);
                }}
                className="flex-1 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
