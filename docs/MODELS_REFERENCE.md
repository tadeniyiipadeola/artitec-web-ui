# Artitec Web UI - Data Models Reference

Complete TypeScript type definitions based on iOS app models.

---

## Core Models

### User

```typescript
// src/types/user.ts

export interface User {
  public_id: string;
  first_name: string;
  last_name: string;
  email: string;
  address?: string;
  city?: string;
  state?: string;
  phone_e164?: string;
  role?: Role;
  is_email_verified: boolean;
  onboarding_completed?: boolean;
  plan_tier?: string;
  created_at: string;
  updated_at?: string;
}

export interface Role {
  key: UserRole;
  name: string;
}

export type UserRole =
  | 'buyer'
  | 'builder'
  | 'community'
  | 'communityadmin'
  | 'salesrep'
  | 'admin';
```

---

## Buyer Models

### BuyerProfile

```typescript
// src/types/buyer.ts

export interface BuyerProfile {
  id: number;
  user_id: string;

  // Personal
  display_name?: string;
  bio?: string;
  profile_image_url?: string;

  // Location
  city: string;
  state: string;

  // Budget & Timeline
  budget_min: number;
  budget_max: number;
  timeline: Timeline;

  // Home Preferences
  property_types: PropertyType[];
  bedrooms_min: number;
  bathrooms_min: number;
  sqft_min?: number;
  sqft_max?: number;

  // Financing
  financing_status: FinancingStatus;
  loan_program?: string;
  down_payment_percent?: number;

  // Demographics
  household_income?: number;
  family_size?: number;

  // Preferences
  amenities_preferred?: string[];
  school_rating_min?: number;
  max_commute_minutes?: number;

  // Metadata
  created_at: string;
  updated_at?: string;
}

export type Timeline =
  | 'immediately'
  | '0-3_months'
  | '3-6_months'
  | '6-12_months'
  | '12+_months';

export type FinancingStatus =
  | 'cash'
  | 'pre_approved'
  | 'not_pre_approved'
  | 'exploring';
```

### BuyerPreferences

```typescript
export interface BuyerPreferences {
  property_types: PropertyType[];
  bedrooms_min: number;
  bathrooms_min: number;
  price_min: number;
  price_max: number;
  cities: string[];
  amenities: string[];
  school_rating_min?: number;
}
```

### BuyerTour

```typescript
export interface BuyerTour {
  id: number;
  buyer_id: number;
  property_id: number;
  requested_date: string;
  status: TourStatus;
  notes?: string;
  created_at: string;
  updated_at?: string;
}

export type TourStatus =
  | 'pending'
  | 'confirmed'
  | 'completed'
  | 'cancelled';
```

### BuyerDocument

```typescript
export interface BuyerDocument {
  id: number;
  buyer_id: number;
  document_type: DocumentType;
  file_url: string;
  file_name: string;
  file_size?: number;
  uploaded_at: string;
}

export type DocumentType =
  | 'pre_approval'
  | 'proof_of_funds'
  | 'credit_report'
  | 'other';
```

---

## Builder Models

### BuilderProfile

```typescript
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
```

### BuilderCredential

```typescript
export interface BuilderCredential {
  id: number;
  builder_id: number;
  credential_type: string;
  credential_value: string;
  verified: boolean;
  verified_at?: string;
}
```

### BuilderAward

```typescript
export interface BuilderAward {
  id: number;
  builder_id: number;
  award_name: string;
  award_year: number;
  awarding_body: string;
  description?: string;
}
```

### BuilderHomePlan

```typescript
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
```

---

## Community Models

### Community

```typescript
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
```

### CommunityAmenity

```typescript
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
```

### CommunityEvent

```typescript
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
```

### CommunityThread

```typescript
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
```

### CommunityComment

```typescript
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
```

---

## Property Models

### Property

```typescript
// src/types/property.ts

export interface Property {
  // Identifiers
  id: number;
  owner_id?: number;

  // Basic Info
  title: string;
  description?: string;

  // Address
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postal_code: string;
  latitude?: number;
  longitude?: number;

  // Core Specs
  price: number;
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  lot_sqft?: number;
  year_built?: number;

  // Classification
  property_type?: PropertyType;
  listing_status?: ListingStatus;

  // Structure
  stories?: number;
  garage_spaces?: number;

  // Lot Characteristics
  corner_lot?: boolean;
  cul_de_sac?: boolean;
  lot_backing?: LotBacking;
  views?: string;

  // Schools
  school_district?: string;
  elementary_school?: string;
  middle_school?: string;
  high_school?: string;
  school_ratings?: Record<string, number>;

  // Builder-Specific
  model_home?: boolean;
  quick_move_in?: boolean;
  construction_stage?: ConstructionStage;
  estimated_completion?: string;
  builder_plan_name?: string;
  builder_series?: string;
  elevation_options?: string;

  // Interior
  flooring_types?: string;
  countertop_materials?: string;
  appliances?: string;
  game_room?: boolean;
  study_office?: boolean;
  bonus_rooms?: string;

  // Outdoor
  pool_type?: PoolType;
  covered_patio?: boolean;
  outdoor_kitchen?: boolean;
  landscaping?: string;

  // Pricing & Market
  price_per_sqft?: number;
  days_on_market?: number;
  builder_incentives?: string;
  upgrades_included?: string;
  upgrades_value?: number;

  // HOA
  hoa_fee_monthly?: number;
  pet_restrictions?: string;
  lease_allowed?: boolean;

  // Energy & Utilities
  energy_rating?: string;
  internet_providers?: string;

  // Financial
  annual_property_tax?: number;
  assumable_loan?: boolean;

  // Media
  virtual_tour_url?: string;
  floor_plan_url?: string;
  matterport_link?: string;

  // Availability
  move_in_date?: string;
  showing_instructions?: string;

  // Associations
  builder_id?: number;
  community_id?: number;
  has_pool: boolean;

  // Related Data
  amenities?: string[];
  media?: PropertyMedia[];

  // Timestamps
  created_at?: string;
  updated_at?: string;
  listed_at?: string;
}

export type PropertyType =
  | 'single_family'
  | 'townhome'
  | 'condo'
  | 'multi_family';

export type ListingStatus =
  | 'active'
  | 'pending'
  | 'sold'
  | 'off_market';

export type LotBacking =
  | 'greenbelt'
  | 'golf_course'
  | 'water'
  | 'street'
  | 'other';

export type ConstructionStage =
  | 'pre_construction'
  | 'under_construction'
  | 'completed';

export type PoolType =
  | 'private'
  | 'community'
  | 'none';
```

### PropertyMedia

```typescript
export interface PropertyMedia {
  id: number;
  property_id: number;
  media_type: MediaType;
  media_url: string;
  display_order: number;
  caption?: string;
  width?: number;
  height?: number;
}

export type MediaType =
  | 'image'
  | 'video'
  | 'floor_plan'
  | 'virtual_tour';
```

---

## Sales Rep Models

### SalesRepProfile

```typescript
// src/types/salesrep.ts

export interface SalesRepProfile {
  id: number;
  user_id: string;

  // Personal
  display_name: string;
  title?: string;
  bio?: string;
  profile_image_url?: string;

  // Contact
  phone: string;
  email: string;

  // Employment
  employer_type: EmployerType;
  employer_id?: number;
  license_number?: string;

  // Specialization
  specializations?: string[];
  service_areas?: string[];

  // Social
  linkedin_url?: string;

  // Stats
  active_leads?: number;
  closed_deals?: number;
  total_sales?: number;

  // Metadata
  created_at: string;
  updated_at?: string;
}

export type EmployerType =
  | 'builder'
  | 'community'
  | 'independent';
```

### Lead

```typescript
export interface Lead {
  id: number;
  sales_rep_id: number;

  // Contact Info
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;

  // Lead Details
  status: LeadStatus;
  source: LeadSource;
  interest_level: InterestLevel;

  // Property Interest
  property_id?: number;
  community_id?: number;
  budget_range?: string;

  // Notes & Follow-ups
  notes?: string;
  next_follow_up?: string;

  // Metadata
  created_at: string;
  updated_at?: string;
  last_contacted?: string;
}

export type LeadStatus =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'toured'
  | 'offer'
  | 'closed'
  | 'lost';

export type LeadSource =
  | 'website'
  | 'referral'
  | 'event'
  | 'social_media'
  | 'walk_in'
  | 'other';

export type InterestLevel =
  | 'hot'
  | 'warm'
  | 'cold';
```

### Assignment

```typescript
export interface Assignment {
  id: number;
  sales_rep_id: number;
  assignee_type: 'builder' | 'community';
  assignee_id: number;
  role: string;
  start_date: string;
  end_date?: string;
  is_active: boolean;
}
```

---

## Admin Models

### AdminStats

```typescript
// src/types/admin.ts

export interface AdminStats {
  total_users: number;
  total_properties: number;
  total_communities: number;
  total_builders: number;

  users_by_role: Record<UserRole, number>;

  active_users_today: number;
  active_users_week: number;
  active_users_month: number;

  new_users_today: number;
  new_users_week: number;
  new_users_month: number;

  properties_listed_today: number;
  properties_listed_week: number;
  properties_listed_month: number;

  revenue_today: number;
  revenue_week: number;
  revenue_month: number;

  avg_response_time_ms: number;
  uptime_percent: number;
}
```

### AuditLog

```typescript
export interface AuditLog {
  id: number;
  user_id?: string;
  action: string;
  resource_type: string;
  resource_id?: string;
  changes?: Record<string, any>;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
}
```

---

## API Models

### Auth

```typescript
// src/types/api.ts

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneE164?: string;
}

export interface AuthResponse {
  user: User;
  access_token: string;
  refresh_token: string;
  requires_email_verification?: boolean;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}
```

### Pagination

```typescript
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
}

export interface PaginationParams {
  page?: number;
  per_page?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}
```

### Search & Filters

```typescript
export interface PropertySearchParams {
  // Location
  city?: string;
  state?: string;
  postal_code?: string;

  // Price
  price_min?: number;
  price_max?: number;

  // Specs
  bedrooms_min?: number;
  bedrooms_max?: number;
  bathrooms_min?: number;
  bathrooms_max?: number;
  sqft_min?: number;
  sqft_max?: number;

  // Type & Status
  property_type?: PropertyType[];
  listing_status?: ListingStatus[];

  // Features
  has_pool?: boolean;
  model_home?: boolean;
  quick_move_in?: boolean;

  // Associations
  builder_id?: number;
  community_id?: number;

  // Pagination
  page?: number;
  per_page?: number;
}

export interface CommunitySearchParams {
  city?: string;
  state?: string;
  price_min?: number;
  price_max?: number;
  is_master_planned?: boolean;
  has_amenities?: string[];
  page?: number;
  per_page?: number;
}
```

---

## Shared Utility Types

```typescript
// src/types/shared.ts

export type Timestamp = string; // ISO 8601 format

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Address {
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postal_code: string;
}

export interface PriceRange {
  min: number;
  max: number;
}

export interface MediaFile {
  id: number;
  url: string;
  type: 'image' | 'video' | 'document';
  file_name?: string;
  file_size?: number;
  mime_type?: string;
  display_order?: number;
}

export interface SocialLinks {
  linkedin?: string;
  facebook?: string;
  instagram?: string;
  twitter?: string;
  youtube?: string;
  website?: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  website?: string;
  address?: Address;
}
```

---

## Form Data Types

```typescript
// Create/Update DTOs

export type BuyerProfileCreate = Omit<BuyerProfile, 'id' | 'user_id' | 'created_at' | 'updated_at'>;
export type BuyerProfileUpdate = Partial<BuyerProfileCreate>;

export type BuilderProfileCreate = Omit<BuilderProfile, 'id' | 'builder_id' | 'user_id' | 'created_at' | 'updated_at' | 'verified' | 'rating' | 'property_count' | 'community_count' | 'follower_count'>;
export type BuilderProfileUpdate = Partial<BuilderProfileCreate>;

export type CommunityCreate = Omit<Community, 'id' | 'community_id' | 'created_at' | 'updated_at' | 'followers' | 'homes' | 'residents' | 'rating' | 'review_count' | 'is_verified'>;
export type CommunityUpdate = Partial<CommunityCreate>;

export type PropertyCreate = Omit<Property, 'id' | 'created_at' | 'updated_at' | 'listed_at' | 'price_per_sqft' | 'days_on_market'>;
export type PropertyUpdate = Partial<PropertyCreate>;
```

---

## Validation Schemas

```typescript
// Example using Zod for validation

import { z } from 'zod';

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters')
});

export const RegisterSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  email: z.string().email(),
  password: z.string().min(8).regex(/[A-Z]/, 'Must contain uppercase').regex(/[0-9]/, 'Must contain number'),
  confirmPassword: z.string(),
  phoneE164: z.string().regex(/^\+[1-9]\d{1,14}$/).optional()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

export const BuyerProfileSchema = z.object({
  display_name: z.string().max(100).optional(),
  bio: z.string().max(500).optional(),
  city: z.string().min(1),
  state: z.string().length(2),
  budget_min: z.number().min(0),
  budget_max: z.number().min(0),
  timeline: z.enum(['immediately', '0-3_months', '3-6_months', '6-12_months', '12+_months']),
  property_types: z.array(z.string()).min(1),
  bedrooms_min: z.number().min(1).max(10),
  bathrooms_min: z.number().min(1).max(10),
  financing_status: z.enum(['cash', 'pre_approved', 'not_pre_approved', 'exploring'])
}).refine((data) => data.budget_max >= data.budget_min, {
  message: "Max budget must be greater than min budget",
  path: ["budget_max"]
});
```

---

**Last Updated**: December 12, 2025
**File**: `/docs/MODELS_REFERENCE.md`
