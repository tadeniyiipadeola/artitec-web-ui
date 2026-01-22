import React from 'react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { CommunityMember } from '@/types/communityProfile';

interface MemberCardProps {
  member: CommunityMember;
}

export default function MemberCard({ member }: MemberCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer">
      <div className="flex items-start gap-3">
        {/* Avatar with brand ring */}
        <div className="relative flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px]">
            <Image
              src={member.avatar}
              alt={member.name}
              width={48}
              height={48}
              className="w-full h-full rounded-full object-cover border-2 border-white"
            />
          </div>
          {member.verified && (
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-600 rounded-full flex items-center justify-center border-2 border-white">
              <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 text-sm truncate">{member.name}</h3>
              <p className="text-xs text-gray-500 truncate">@{member.username}</p>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-700 border border-gray-200 whitespace-nowrap">
              {member.role}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
            <div>
              <p className="text-xs text-gray-500">Posts</p>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">{member.postCount}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Joined</p>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">
                {member.joinedDate.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
              </p>
            </div>
          </div>

          {/* Address (if available) */}
          {member.address && (
            <div className="mt-2 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                <MapPin size={10} className="inline mr-1" />
                {member.address}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
