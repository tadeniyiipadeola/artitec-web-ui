'use client';

/**
 * STANDALONE MESSAGES PAGE FOR COMMUNITY ADMINISTRATORS
 *
 * This page provides access to the same messages functionality as the admin dashboard
 * but can be accessed directly outside of the admin dashboard interface.
 */

import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/customer/AuthContext';
import { useEffect, useState } from 'react';
import { CommunityDataProvider } from '../../../../../dashboard/community/[id]/context/CommunityDataContext';
import MessagesPageContent from '../../../../../dashboard/community/[id]/messages/page';
import CommunitySideNav from '@/components/CommunitySideNav';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function StandaloneMessagesPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const communityId = params.id as string;
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Check if user has access (must be community admin)
  useEffect(() => {
    if (!user || user.role !== 'community_admin') {
      router.push(`/profile/community/${communityId}`);
    }
  }, [user, communityId, router]);

  if (!user || user.role !== 'community_admin') {
    return null;
  }

  return (
    <CommunityDataProvider>
      <div className="flex h-screen overflow-hidden bg-gray-50">
        <CommunitySideNav
          user={user}
          currentCommunity={{ id: communityId, name: 'The Highlands' }}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center gap-4">
              <Link
                href={`/profile/community/${communityId}`}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft size={16} />
                <span>Back to Community</span>
              </Link>
            </div>
          </header>

          {/* Messages Content */}
          <main className="flex-1 overflow-y-auto p-6">
            <MessagesPageContent />
          </main>
        </div>
      </div>
    </CommunityDataProvider>
  );
}
