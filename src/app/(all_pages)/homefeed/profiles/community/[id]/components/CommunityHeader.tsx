'use client';

import { LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import ArtitecHeader from '@/components/ArtitecHeader';

interface CommunityHeaderProps {
  communityName: string;
  communityId?: string;
  sidebarCollapsed?: boolean;
}

export default function CommunityHeader({ communityName, communityId, sidebarCollapsed = false }: CommunityHeaderProps) {
  const settingsHref = communityId
    ? `/homefeed/profiles/community/${communityId}/admin/settings`
    : '/settings';

  return (
    <ArtitecHeader settingsHref={settingsHref} communityId={communityId} showSearch={false}>
      <div className="flex items-center gap-6 flex-1">
        {/* Animated Title */}
        <div className="flex flex-col gap-0.5 overflow-hidden flex-shrink-0">
          <div className={`font-serif font-bold text-gray-900 leading-tight transition-all duration-300 ease-in-out ${
            sidebarCollapsed ? 'text-lg opacity-100 max-h-6' : 'text-[0px] opacity-0 max-h-0'
          }`}>
            Artitec
          </div>
          <div className={`font-franklin leading-tight transition-all duration-300 ease-in-out ${
            sidebarCollapsed ? 'text-xs text-gray-500 font-medium' : 'text-xl font-bold text-black tracking-tight'
          }`}>
            {communityName}
          </div>
        </div>

        {/* Breadcrumb - hidden when sidebar collapsed */}
        <div className={`flex items-center gap-2 text-sm text-gray-500 transition-all duration-300 ${
          sidebarCollapsed ? 'opacity-0 max-w-0 overflow-hidden' : 'opacity-100'
        }`}>
          <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-gray-500">
            <LayoutGrid size={14} />
          </div>
          <Link
            href="/homefeed"
            className="hover:text-slate-900 cursor-pointer transition-colors hidden sm:block whitespace-nowrap"
          >
            Communities
          </Link>
          <span className="hidden sm:block text-gray-300">/</span>
          <span className="font-medium text-slate-900 bg-gray-100 px-2 py-0.5 rounded text-xs whitespace-nowrap">
            {communityName}
          </span>
        </div>
      </div>
    </ArtitecHeader>
  );
}
