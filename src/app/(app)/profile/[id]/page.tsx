'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';

/**
 * Catch-all profile router
 * Redirects to the appropriate profile type based on ID prefix
 */
export default function ProfileRedirect() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  useEffect(() => {
    if (!id) return;

    // Extract prefix from ID (e.g., USR, BLD, CMY, etc.)
    const prefix = id.split('-')[0];

    // Route based on ID prefix
    switch (prefix) {
      case 'BLD':
        // Builder profile
        router.replace(`/profile/builder/${id}`);
        break;

      case 'USR':
        // User profile - check if they're a community owner/admin
        // For now, redirect to buyer profile
        // TODO: Fetch user data to determine if they own a community

        // Temporary: If this specific user, redirect to The Highlands
        if (id === 'USR-1763002155-GRZVLL') {
          router.replace('/profile/community/CMY-1769127339-KYCXMZ');
        } else {
          router.replace(`/profile/buyer/${id}`);
        }
        break;

      case 'CMY':
        // Community profile
        router.replace(`/profile/community/${id}`);
        break;

      case 'CRP':
        // Corporate profile
        router.replace(`/profile/corporate-management/${id}`);
        break;

      default:
        // Unknown prefix, try buyer as default
        router.replace(`/profile/buyer/${id}`);
        break;
    }
  }, [id, router]);

  // Loading state while redirecting
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading profile...</p>
      </div>
    </div>
  );
}
