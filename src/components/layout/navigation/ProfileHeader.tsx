'use client';

import Image from 'next/image';
import { Building2, User } from 'lucide-react';
import { ProfileData } from '@/types/navigation';

interface ProfileHeaderProps {
  profile: ProfileData;
  collapsed?: boolean;
  showSubtitle?: boolean;
}

export function ProfileHeader({
  profile,
  collapsed = false,
  showSubtitle = true,
}: ProfileHeaderProps) {
  if (collapsed) {
    return (
      <div className="group relative mb-4 flex justify-center border-b border-gray-800/50 pb-4">
        {profile.avatar || profile.logo ? (
          <Image
            src={profile.avatar || profile.logo || ''}
            alt={profile.name}
            width={40}
            height={40}
            className="rounded-full"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600">
            {profile.role === 'builder' ? (
              <Building2 className="h-5 w-5 text-white" />
            ) : (
              <User className="h-5 w-5 text-white" />
            )}
          </div>
        )}
        <div className="absolute left-full ml-2 hidden rounded-md bg-gray-900 px-2 py-1 text-xs text-white shadow-lg group-hover:block whitespace-nowrap z-50">
          <div className="font-medium">{profile.name}</div>
          {profile.title && <div className="text-gray-400">{profile.title}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-4 border-b border-gray-800/50 pb-4">
      <div className="flex items-start gap-3 px-3">
        {profile.avatar || profile.logo ? (
          <Image
            src={profile.avatar || profile.logo || ''}
            alt={profile.name}
            width={48}
            height={48}
            className="rounded-full"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600">
            {profile.role === 'builder' ? (
              <Building2 className="h-6 w-6 text-white" />
            ) : (
              <User className="h-6 w-6 text-white" />
            )}
          </div>
        )}
        <div className="flex-1 overflow-hidden">
          <h2 className="truncate font-semibold text-white">{profile.name}</h2>
          {profile.title && (
            <p className="truncate text-sm text-gray-400">{profile.title}</p>
          )}
          {showSubtitle && profile.subtitle && (
            <p className="mt-1 text-xs text-gray-500">{profile.subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
