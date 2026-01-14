'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, Plus } from 'lucide-react';
import Image from 'next/image';

interface Community {
  id: string;
  name: string;
  avatar?: string;
}

interface CommunitiesNavProps {
  communities: Community[];
  currentCommunity?: Community;
  collapsed?: boolean;
  onCommunityChange?: (community: Community) => void;
  showCreateButton?: boolean;
}

export function CommunitiesNav({
  communities,
  currentCommunity,
  collapsed = false,
  onCommunityChange,
  showCreateButton = true,
}: CommunitiesNavProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showDropdown]);

  // Close dropdown when sidebar collapses
  useEffect(() => {
    if (collapsed) {
      setShowDropdown(false);
    }
  }, [collapsed]);

  if (collapsed) {
    // Show simplified view when collapsed
    return (
      <div className="space-y-1">
        {communities.slice(0, 3).map((community) => (
          <Link
            key={community.id}
            href={`/profile/community/${community.id}`}
            className="group relative flex items-center justify-center rounded-lg p-2 text-gray-300 transition-colors hover:bg-white/5"
          >
            {community.avatar ? (
              <Image
                src={community.avatar}
                alt={community.name}
                width={24}
                height={24}
                className="rounded-full"
              />
            ) : (
              <div className="h-6 w-6 rounded-full bg-gradient-to-br from-brand-400 to-brand-600" />
            )}
            <div className="absolute left-full ml-2 hidden rounded-md bg-gray-900 px-2 py-1 text-xs text-white shadow-lg group-hover:block whitespace-nowrap z-50">
              {community.name}
            </div>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Communities
        </h3>
        {showCreateButton && (
          <Link
            href="/communities/create"
            className="rounded p-1 text-gray-400 transition-colors hover:bg-white/5 hover:text-brand-400"
            title="Create Community"
          >
            <Plus className="h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Community Switcher Dropdown */}
      {currentCommunity && communities.length > 1 && (
        <div className="relative px-3" ref={dropdownRef}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex w-full items-center gap-2 rounded-lg border border-gray-800/50 bg-white/5 px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/10"
          >
            {currentCommunity.avatar ? (
              <Image
                src={currentCommunity.avatar}
                alt={currentCommunity.name}
                width={20}
                height={20}
                className="rounded-full"
              />
            ) : (
              <div className="h-5 w-5 rounded-full bg-gradient-to-br from-brand-400 to-brand-600" />
            )}
            <span className="flex-1 truncate text-left">{currentCommunity.name}</span>
            <ChevronDown className="h-4 w-4 flex-shrink-0" />
          </button>

          {showDropdown && (
            <div className="absolute left-3 right-3 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-lg border border-gray-800 bg-[#0F1117] shadow-xl">
              {communities.map((community) => (
                <button
                  key={community.id}
                  onClick={() => {
                    onCommunityChange?.(community);
                    setShowDropdown(false);
                  }}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-sm transition-colors ${
                    community.id === currentCommunity.id
                      ? 'bg-white/10 text-brand-400'
                      : 'text-gray-300 hover:bg-white/5'
                  }`}
                >
                  {community.avatar ? (
                    <Image
                      src={community.avatar}
                      alt={community.name}
                      width={20}
                      height={20}
                      className="rounded-full"
                    />
                  ) : (
                    <div className="h-5 w-5 rounded-full bg-gradient-to-br from-brand-400 to-brand-600" />
                  )}
                  <span className="truncate">{community.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Communities List */}
      <div className="space-y-1 px-3">
        {communities.slice(0, 5).map((community) => (
          <Link
            key={community.id}
            href={`/profile/community/${community.id}`}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            {community.avatar ? (
              <Image
                src={community.avatar}
                alt={community.name}
                width={20}
                height={20}
                className="rounded-full"
              />
            ) : (
              <div className="h-5 w-5 rounded-full bg-gradient-to-br from-brand-400 to-brand-600" />
            )}
            <span className="truncate">{community.name}</span>
          </Link>
        ))}
        {communities.length > 5 && (
          <Link
            href="/communities"
            className="block px-2 py-1.5 text-sm text-brand-400 transition-colors hover:text-brand-300"
          >
            View all communities
          </Link>
        )}
      </div>
    </div>
  );
}
