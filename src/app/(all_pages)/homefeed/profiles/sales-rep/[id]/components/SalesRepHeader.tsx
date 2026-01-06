'use client';

import { Briefcase } from 'lucide-react';
import Link from 'next/link';
import ArtitecHeader from '@/components/ArtitecHeader';

interface SalesRepHeaderProps {
  salesRepId?: string;
  sidebarCollapsed?: boolean;
}

export default function SalesRepHeader({ salesRepId, sidebarCollapsed = false }: SalesRepHeaderProps) {
  const settingsHref = salesRepId
    ? `/homefeed/profiles/sales-rep/${salesRepId}/settings`
    : '/settings';

  return (
    <ArtitecHeader settingsHref={settingsHref} showSearch={false}>
      <div className="flex items-center gap-6 flex-1">
        {/* Animated Title */}
        <div className={`font-serif font-bold text-gray-900 leading-tight transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? 'text-lg opacity-100 max-h-6' : 'text-[0px] opacity-0 max-h-0'
        }`}>
          Artitec
        </div>

        {/* Breadcrumb - hidden when sidebar collapsed */}
        <div className={`flex items-center gap-2 text-sm transition-all duration-300 ${
          sidebarCollapsed ? 'opacity-0 max-w-0 overflow-hidden' : 'opacity-100'
        }`}>
          <div className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-gray-500">
            <Briefcase size={14} />
          </div>
          <Link
            href="/homefeed"
            className="font-franklin font-bold text-black tracking-tight hover:text-gray-700 cursor-pointer transition-colors hidden sm:block whitespace-nowrap"
          >
            Sales Dashboard
          </Link>
        </div>
      </div>
    </ArtitecHeader>
  );
}
