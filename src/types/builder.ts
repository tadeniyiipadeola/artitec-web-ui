// src/types/builder.ts

export interface BuilderProfile {
  id: number;
  builder_id: string;  // e.g., "BLD-PERRYHOMES-9707"
  user_id: string;

  // Company Info
  name: string;
  website?: string;

  // Contact
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;

  // Business
  about?: string;
  specialties?: BuilderSpecialty[];
  service_areas?: string[];
  rating?: number;
  verified: boolean;

  // Credentials
  license_number?: string;
  years_in_business?: number;

  // Media
  logo_url?: string;
  cover_image_url?: string;

  // Social
  linkedin_url?: string;
  facebook_url?: string;
  instagram_url?: string;
  twitter_url?: string;

  // Stats
  property_count?: number;
  community_count?: number;
  follower_count?: number;

  // Metadata
  created_at: string;
  updated_at?: string;
}

export type BuilderSpecialty =
  | 'luxury'
  | 'custom'
  | 'green'
  | 'first_time'
  | 'production'
  | 'semi_custom';

export interface BuilderCredential {
  id: number;
  builder_id: number;
  credential_type: string;
  credential_value: string;
  verified: boolean;
  verified_at?: string;
}

export interface BuilderAward {
  id: number;
  builder_id: number;
  award_name: string;
  award_year: number;
  awarding_body: string;
  description?: string;
}

export interface BuilderHomePlan {
  id: number;
  builder_id: number;
  plan_name: string;
  series?: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  price_base: number;
  description?: string;
  floor_plan_url?: string;
  elevation_options?: string[];
  created_at: string;
}
