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
