'use client';

import { ReactNode, use } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import ArtitecSideNav from '@/components/ArtitecSideNav';

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ id: string }>;
}

export default function CommunityLayout({ children, params }: LayoutProps) {
  const { user } = useAuth();
  const pathname = usePathname();
  const { id: communityId } = use(params);

  // Get community name from ID
  const communityName = communityId === 'CMY-1' ? 'The Highlands' : communityId === 'CMY-2' ? 'Oak Valley' : 'Community';

  // Check if we're on an admin page - if so, don't render ArtitecSideNav
  // The admin layout will provide its own navigation
  const isAdminPage = pathname?.includes('/admin');

  // For admin pages, just return children without the sidebar wrapper
  if (isAdminPage) {
    return <>{children}</>;
  }

  // For regular community pages, render with ArtitecSideNav
  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <ArtitecSideNav
        user={user}
        currentCommunity={{ id: communityId, name: communityName }}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#FAFAFA]">{children}</div>
    </div>
  );
}
