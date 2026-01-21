'use client';

import { MapPin, ExternalLink, Play, MoreHorizontal } from 'lucide-react';

interface CommunityHeaderProps {
  name: string;
  city: string;
  state: string;
  address?: string;
  url?: string;
  status?: 'Active' | 'Inactive';
  nextScheduledRun?: string;
  onRunScraper?: () => void;
}

export function CommunityHeader({
  name,
  city,
  state,
  address,
  url,
  status = 'Active',
  nextScheduledRun = 'Today, 4:00 PM',
  onRunScraper,
}: CommunityHeaderProps) {
  return (
    <div className="px-6 py-5 border-b border-zinc-800/40 flex items-start justify-between bg-[#050505]">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl font-semibold text-white tracking-tight">{name}</span>
          <span className="px-2 py-0.5 rounded border border-zinc-700 bg-zinc-800/50 text-[10px] font-medium text-zinc-400">
            COMMUNITY
          </span>
          <span
            className={`px-2 py-0.5 rounded border text-[10px] font-medium ${
              status === 'Active'
                ? 'border-blue-900/30 bg-blue-900/10 text-blue-400'
                : 'border-zinc-700 bg-zinc-800/50 text-zinc-400'
            }`}
          >
            {status.toUpperCase()}
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3" />
            {city}, {state}
          </span>
          {address && (
            <>
              <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
              <span>{address}</span>
            </>
          )}
          {url && (
            <>
              <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-500 hover:underline flex items-center gap-1"
              >
                Visit Site <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right mr-2">
          <div className="text-xs text-zinc-400">Next Scheduled Run</div>
          <div className="text-sm font-medium text-zinc-200">{nextScheduledRun}</div>
        </div>
        <button
          onClick={onRunScraper}
          className="flex items-center gap-2 px-3 py-2 bg-white text-black text-sm font-medium rounded hover:bg-zinc-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        >
          <Play className="w-3.5 h-3.5" />
          Run Scraper
        </button>
        <button className="p-2 text-zinc-400 hover:text-white border border-zinc-800 rounded bg-[#0a0a0c] hover:bg-zinc-800 transition-colors">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
