'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login');
        return;
      }

      // Route to role-specific dashboard
      switch (user.role) {
        case 'buyer':
          router.push('/dashboard/buyer');
          break;
        case 'builder':
          router.push('/dashboard/builder');
          break;
        case 'community_admin':
          router.push('/dashboard/community');
          break;
        case 'sales_rep':
          router.push('/dashboard/sales');
          break;
        case 'admin':
          router.push('/dashboard/admin');
          break;
        default:
          router.push('/login');
      }
    }
  }, [user, loading, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-amber-100">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 mb-6 animate-pulse">
          <span className="text-4xl font-bold text-white">A</span>
        </div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Loading Dashboard...</h2>
        <div className="flex items-center justify-center space-x-2 mt-4">
          <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
}
