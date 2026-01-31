/**
 * ProfileHeader - Reusable profile header component
 * Displays avatar, name, tagline, metadata, and action buttons
 */

'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Upload } from 'lucide-react';
import { ProfileMetadata, ProfileAction } from '@/types/profile';

interface ProfileHeaderProps {
  avatar: string;
  name: string;
  tagline: string;
  metadata: ProfileMetadata[];
  actions: ProfileAction[];
  canEdit: boolean;
  onAvatarChange?: (file: File) => void;
}

export default function ProfileHeader({
  avatar,
  name,
  tagline,
  metadata,
  actions,
  canEdit,
  onAvatarChange,
}: ProfileHeaderProps) {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const profileInputRef = useRef<HTMLInputElement>(null);

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
      if (onAvatarChange) {
        onAvatarChange(file);
      }
    }
  };

  return (
    <div className="relative -mt-14 px-8 pb-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        {/* Left Section: Avatar + Info */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-end">
          {/* Avatar */}
          <div className="group">
            <div className="w-28 h-28 rounded-xl bg-white p-1 shadow-xl shadow-slate-200/50">
              <div className="w-full h-full rounded-lg bg-gray-900 flex items-center justify-center text-white overflow-hidden relative">
                <Image
                  src={profileImage || avatar}
                  alt={name}
                  fill
                  className="object-cover"
                />
                {canEdit && (
                  <>
                    <input
                      ref={profileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleProfileImageChange}
                      className="hidden"
                    />
                    <div
                      onClick={() => profileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Upload size={20} />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Name & Metadata */}
          <div className="flex-1 min-w-0">
            <h1 className="text-3xl font-bold text-slate-900 mb-1">{name}</h1>
            <p className="text-sm text-slate-600 mb-3">{tagline}</p>

            {/* Metadata Row */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {metadata.map((item, index) => (
                <div key={index} className="flex items-center gap-1.5 text-slate-600">
                  <span className="text-slate-400">{item.icon}</span>
                  {item.link && item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brand-500 transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Section: Actions */}
        <div className="flex flex-wrap gap-2">
          {actions.map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              disabled={action.loading}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-colors
                ${action.variant === 'primary'
                  ? 'bg-brand-500 hover:bg-brand-600 text-white'
                  : action.variant === 'secondary'
                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  : 'border border-slate-300 hover:bg-slate-50 text-slate-700'
                }
                ${action.loading ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {action.icon && <span>{action.icon}</span>}
              {action.label}
              {action.loading && (
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
