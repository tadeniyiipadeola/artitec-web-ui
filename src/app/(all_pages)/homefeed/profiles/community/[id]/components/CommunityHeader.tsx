'use client';

import { LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import ArtitecHeader from '@/components/ArtitecHeader';

interface CommunityHeaderProps {
  communityName: string;
  communityId?: string;
}

export default function CommunityHeader({ communityName, communityId }: CommunityHeaderProps) {
  const settingsHref = communityId
    ? `/homefeed/profiles/community/${communityId}/admin/settings`
    : '/settings';

  return (
    <ArtitecHeader settingsHref={settingsHref} communityId={communityId}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-gray-500">
          <LayoutGrid size={14} />
        </div>
        <Link
          href="/homefeed"
          className="hover:text-slate-900 cursor-pointer transition-colors hidden sm:block"
        >
          Communities
        </Link>
        <span className="hidden sm:block text-gray-300">/</span>
        <span className="font-medium text-slate-900 bg-gray-100 px-2 py-0.5 rounded text-xs">
          {communityName}
        </span>
      </div>
    </ArtitecHeader>
  );
}
