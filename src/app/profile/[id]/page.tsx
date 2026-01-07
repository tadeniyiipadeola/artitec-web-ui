'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

// Import profile components (we'll create these next)
import CommunityProfile from '@/components/profiles/CommunityProfile';
import BuilderProfile from '@/components/profiles/BuilderProfile';
import BuyerProfile from '@/components/profiles/BuyerProfile';
import SalesRepProfile from '@/components/profiles/SalesRepProfile';
import AdminProfile from '@/components/profiles/AdminProfile';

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
        // Try to fetch user data from backend, fallback to mock data if API doesn't exist yet
        // ============================================================

        let userData;
        let userRole = 'community_admin'; // Default to community_admin for demo

        try {
          // Try to fetch actual user data from backend
          const response = await fetch(`http://localhost:8000/v1/users/public/${profileId}`, {
            credentials: 'include',
          });

          if (response.ok) {
            userData = await response.json();
            userRole = userData.role;
          } else {
            // API endpoint doesn't exist or returned error - use mock data
            console.log('API endpoint not available, using mock data');
            userData = null;
          }
        } catch (apiError) {
          console.log('API call failed, using mock data:', apiError);
          userData = null;
        }

        // If API call failed, use mock data
        if (!userData) {
          // Use current logged in user's data or default mock data
          userData = {
            id: profileId,
            public_id: profileId,
            role: user?.role || 'community_admin',
            name: user?.name || 'Alex Sterling',
            first_name: user?.firstName || 'Alex',
            last_name: user?.lastName || 'Sterling',
            email: user?.email || 'alex.sterling@community.dev',
            bio: 'Passionate about building sustainable neighborhoods. Managing development phases and community outreach for The Highlands since 2019.',
            title: 'Head of Community Operations',
            community: 'The Highlands',
            location: 'Portland, Oregon',
            tenure: '4 Years at The Highlands',
            followers: 1240,
          };
          userRole = userData.role;
        }

        // Map user role to profile type
        const profileType = getUserTypeFromRole(userRole);

        const profileData: ProfileData = {
          id: profileId,
          publicId: profileId,
          type: profileType,
          isPublic: true, // TODO: Check actual privacy settings from backend
          isOwner: user?.id === userData.id || user?.public_id === profileId,
          data: {
            name: userData.name || `${userData.first_name || ''} ${userData.last_name || ''}`.trim(),
            title: userData.title || formatRole(userRole),
            email: userData.email,
            avatar: userData.avatar_url,
            coverPhoto: userData.cover_photo_url,
            bio: userData.bio,
            role: userRole,
            community: userData.community,
            location: userData.location,
            tenure: userData.tenure,
            followers: userData.followers,
            ...userData,
          },
        };

        // Check privacy for buyer profiles
        if (profileData.type === 'buyer' && !profileData.isPublic && !profileData.isOwner) {
          setError('This profile is private');
          setLoading(false);
          return;
        }

        setProfile(profileData);
      } catch (err) {
        console.error('Error loading profile:', err);
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [profileId, user?.id]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-mid dark:border-gold-light mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-zinc-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-white dark:bg-zinc-900/50 border dark:border-zinc-800 rounded-lg shadow-md p-8 max-w-md">
            <svg
              className="w-16 h-16 text-red-500 dark:text-red-400 mx-auto mb-4"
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
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {error || 'Profile Not Found'}
            </h2>
            <p className="text-gray-600 dark:text-zinc-400 mb-6">
              {error === 'This profile is private'
                ? 'This user has chosen to keep their profile private.'
                : 'The profile you are looking for does not exist or has been removed.'}
            </p>
            <button
              onClick={() => router.push('/feed')}
              className="bg-gold-mid dark:bg-gold-light text-white dark:text-black px-6 py-2 rounded-lg hover:bg-gold-deep dark:hover:bg-gold-mid transition-colors"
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
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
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
        <AdminProfile
          profileId={profile.publicId}
          isOwner={profile.isOwner}
          data={profile.data}
        />
      )}
    </div>
  );
}

/**
 * Helper to map user role to profile type
 * Maps backend role to frontend profile component type
 */
function getUserTypeFromRole(role: string): UserType {
  // Map community_admin to admin type for profile rendering
  if (role === 'community_admin') return 'admin';

  // Direct mappings
  const roleMap: Record<string, UserType> = {
    'buyer': 'buyer',
    'builder': 'builder',
    'community': 'community',
    'sales_rep': 'sales_rep',
    'admin': 'admin',
  };

  return roleMap[role] || 'buyer';
}

/**
 * Helper to format role names for display
 */
function formatRole(role: string): string {
  const roleMap: Record<string, string> = {
    'buyer': 'Buyer',
    'builder': 'Builder',
    'community': 'Community',
    'community_admin': 'Community Admin',
    'sales_rep': 'Sales Representative',
    'admin': 'Administrator',
  };
  return roleMap[role] || role.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
