// src/types/buyer.ts

import { PropertyType } from './property';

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
