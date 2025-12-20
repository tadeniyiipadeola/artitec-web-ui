'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

// Import profile components (we'll create these next)
import CommunityProfile from '@/components/profiles/CommunityProfile';
import BuilderProfile from '@/components/profiles/BuilderProfile';
import BuyerProfile from '@/components/profiles/BuyerProfile';
import SalesRepProfile from '@/components/profiles/SalesRepProfile';

/**
 * DYNAMIC PROFILE ROUTE - /profile/[id]
 *
 * This page displays public profiles for all user types:
 * - Community profiles (always public)
 * - Builder profiles (always public)
 * - Sales Rep profiles (always public)
 * - Buyer profiles (private with option to be public)
 * - Admin profiles (typically private)
 *
 * The page fetches user data by ID and renders the appropriate profile component.
 */

type UserType = 'buyer' | 'builder' | 'community' | 'sales_rep' | 'admin';

interface ProfileData {
  id: string;
  publicId: string;
  type: UserType;
  isPublic: boolean;
  isOwner: boolean;
  data: any; // Profile-specific data
}

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const profileId = params.id as string;

  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!profileId) return;

    const loadProfile = async () => {
      try {
        setLoading(true);
        setError(null);

        // ============================================================
        // PROFILE LOADER LOGIC
        // ============================================================
        // 1. Fetch profile data by ID
        // 2. Determine user type (buyer, builder, community, salesrep, admin)
        // 3. Check privacy settings (buyers can be private)
        // 4. Check if current user is the profile owner
        // 5. Return appropriate data structure
        //
        // API call: GET /v1/profiles/{id}
        // Response includes: type, isPublic, isOwner, profileData
        // ============================================================

        // TODO: Replace with actual API call
        // const response = await fetch(`/api/v1/profiles/${profileId}`);
        // const data = await response.json();

        // Mock profile data for development
        const mockProfile: ProfileData = {
          id: profileId,
          publicId: profileId,
          type: getMockUserType(profileId),
          isPublic: true,
          isOwner: user?.public_id === profileId,
          data: getMockProfileData(profileId),
        };

        // Check privacy for buyer profiles
        if (mockProfile.type === 'buyer' && !mockProfile.isPublic && !mockProfile.isOwner) {
          setError('This profile is private');
          setLoading(false);
          return;
        }

        setProfile(mockProfile);
      } catch (err) {
        console.error('Error loading profile:', err);
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [profileId, user?.public_id]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-mid mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-md">
            <svg
              className="w-16 h-16 text-red-500 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {error || 'Profile Not Found'}
            </h2>
            <p className="text-gray-600 mb-6">
              {error === 'This profile is private'
                ? 'This user has chosen to keep their profile private.'
                : 'The profile you are looking for does not exist or has been removed.'}
            </p>
            <button
              onClick={() => router.push('/homefeed')}
              className="bg-gold-mid text-white px-6 py-2 rounded-lg hover:bg-gold-deep transition-colors"
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render appropriate profile component based on user type
  return (
    <div className="min-h-screen bg-gray-50">
      {profile.type === 'community' && (
        <CommunityProfile
          profileId={profile.publicId}
          isOwner={profile.isOwner}
          data={profile.data}
        />
      )}
      {profile.type === 'builder' && (
        <BuilderProfile
          profileId={profile.publicId}
          isOwner={profile.isOwner}
          data={profile.data}
        />
      )}
      {profile.type === 'buyer' && (
        <BuyerProfile
          profileId={profile.publicId}
          isOwner={profile.isOwner}
          isPublic={profile.isPublic}
          data={profile.data}
        />
      )}
      {profile.type === 'sales_rep' && (
        <SalesRepProfile
          profileId={profile.publicId}
          isOwner={profile.isOwner}
          data={profile.data}
        />
      )}
      {profile.type === 'admin' && (
        <div className="text-center py-20">
          <p className="text-gray-600">Admin profiles are not public</p>
        </div>
      )}
    </div>
  );
}

/**
 * Mock helper to determine user type based on ID
 * In production, this comes from the API response
 */
function getMockUserType(id: string): UserType {
  // For demo purposes, determine type from ID pattern
  // In production, this comes from the API
  if (id.startsWith('comm')) return 'community';
  if (id.startsWith('build')) return 'builder';
  if (id.startsWith('sales')) return 'sales_rep';
  if (id.startsWith('admin')) return 'admin';
  return 'buyer';
}

/**
 * Mock helper to generate profile data
 * In production, this comes from the API response
 */
function getMockProfileData(id: string): any {
  const type = getMockUserType(id);

  // Return mock data based on type
  // This will be replaced with actual API data
  return {
    // Basic info present in all profiles
    name: `Mock ${type.charAt(0).toUpperCase() + type.slice(1)}`,
    avatar: null,
    coverPhoto: null,
    bio: 'This is a mock profile for development purposes.',
    verified: true,
    followers: Math.floor(Math.random() * 10000),
    following: Math.floor(Math.random() * 1000),
    // Type-specific data would be added here
  };
}
