// src/types/community.ts

export interface Community {
  id: number;
  community_id?: string;  // e.g., "COM-WOODFOREST-77396"
  name: string;

  // Location
  city?: string;
  state?: string;
  postal_code?: string;
  latitude?: number;
  longitude?: number;

  // Contact
  phone?: string;
  email?: string;
  sales_office_address?: string;

  // Schools
  school_district?: string;
  elementary_school?: string;
  middle_school?: string;
  high_school?: string;

  // HOA
  hoa_management_company?: string;
  hoa_contact_phone?: string;
  hoa_contact_email?: string;
  community_dues?: string;
  monthly_fee?: number;

  // Financial
  tax_rate?: string;
  price_range_min?: number;
  price_range_max?: number;

  // Stats
  followers?: number;
  homes?: number;
  residents?: number;
  founded_year?: number;
  rating?: number;
  review_count?: number;

  // Development
  development_stage?: DevelopmentStage;
  development_start_year?: number;
  is_master_planned?: boolean;
  developer_name?: string;

  // Content
  about?: string;
  is_verified?: boolean;

  // Media
  intro_video_url?: string;
  community_website_url?: string;
  avatar_url?: string;
  cover_url?: string;

  // Metadata
  created_at?: string;
  updated_at?: string;
}

export type DevelopmentStage =
  | 'planned'
  | 'active'
  | 'sold_out';

export interface CommunityAmenity {
  id: number;
  community_id: number;
  name: string;
  category: AmenityCategory;
  description?: string;
  icon_name?: string;
  image_url?: string;
  display_order?: number;
}

export type AmenityCategory =
  | 'Recreation'
  | 'Sports'
  | 'Health'
  | 'Social'
  | 'Convenience'
  | 'Security';

export interface CommunityEvent {
  id: number;
  community_id: number;
  title: string;
  description?: string;
  event_date: string;
  event_time?: string;
  location?: string;
  is_recurring: boolean;
  recurrence_pattern?: string;
  max_attendees?: number;
  rsvp_count?: number;
  image_url?: string;
  created_at: string;
  updated_at?: string;
}

export interface CommunityThread {
  id: number;
  community_id: number;
  author_id: string;
  title: string;
  content: string;
  is_pinned: boolean;
  is_locked: boolean;
  view_count: number;
  reply_count: number;
  last_reply_at?: string;
  created_at: string;
  updated_at?: string;
}

export interface CommunityComment {
  id: number;
  thread_id: number;
  author_id: string;
  content: string;
  parent_comment_id?: number;
  like_count: number;
  created_at: string;
  updated_at?: string;
}
