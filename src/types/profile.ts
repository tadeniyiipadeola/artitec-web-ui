/**
 * Shared type definitions for profile pages
 * Supports Community, Builder, and Buyer account types
 */

import { ReactNode } from 'react';

export type ProfileType = 'community' | 'builder' | 'buyer';

export interface ProfileCoverMedia {
  type: 'video' | 'images' | 'both';
  images?: string[];
  video?: string;
  videoType?: 'youtube' | 'file';
}

export interface ProfileMetadata {
  icon: ReactNode;
  label: string;
  value: string;
  link?: boolean;
  url?: string;
}

export interface ProfileAction {
  label: string;
  onClick: () => void;
  variant: 'primary' | 'secondary' | 'outline';
  icon?: ReactNode;
  loading?: boolean;
}

export interface ProfileTab {
  id: string;
  label: string;
  badge?: number | string;
  content: ReactNode;
}

export interface ProfileData {
  id: string;
  type: ProfileType;
  avatar: string;
  name: string;
  tagline: string;
  description?: string;
  coverMedia: ProfileCoverMedia;
  location?: string;
  website?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface ProfileFeatures {
  showFollowButton?: boolean;
  showShareButton?: boolean;
  showMessageButton?: boolean;
  enableComments?: boolean;
  enableLikes?: boolean;
  enableSearch?: boolean;
}

export interface ProfileLayoutProps {
  // Core profile data
  profile: ProfileData;

  // Metadata rows (location, website, etc.)
  metadata: ProfileMetadata[];

  // Header action buttons
  actions: ProfileAction[];

  // Tab configuration
  tabs: ProfileTab[];

  // Sidebar content (optional)
  sidebar?: ReactNode;

  // Edit permissions
  canEdit: boolean;
  onProfileUpdate?: (updates: Partial<ProfileData>) => Promise<void>;

  // Optional features
  features?: ProfileFeatures;

  // Loading states
  loading?: boolean;

  // Breadcrumbs
  breadcrumbs?: Array<{
    label: string;
    href?: string;
  }>;
}
