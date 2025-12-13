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
