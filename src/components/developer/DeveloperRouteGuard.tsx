'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDeveloperAuth } from '@/contexts/developer/DeveloperAuthContext';

export function DeveloperRouteGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useDeveloperAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      console.log('[DeveloperRouteGuard] No authenticated user, redirecting to login');
      router.push('/developer-login');
    }
  }, [user, loading, router]);

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-zinc-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-400 mx-auto mb-4"></div>
          <p className="text-sm text-zinc-400">Loading...</p>
        </div>
      </div>
    );
  }

  // If no user after loading, return null (redirect happens in useEffect)
  if (!user) {
    return null;
  }

  // User is authenticated, render children
  return <>{children}</>;
}
