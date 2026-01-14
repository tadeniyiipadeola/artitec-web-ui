/**
 * CORPORATE MANAGEMENT PROFILE TYPES
 *
 * Scalable data structure for corporate management profiles
 * Designed to handle thousands of corporate managers across multiple companies and locations
 */

import { User } from './user';

// ============================================================================
// CORPORATE PROFILE SUB-ENTITIES
// ============================================================================

export interface Education {
  id: string;
  degree: string;
  school: string;
  year: string;
  display_order: number;
}

export interface Achievement {
  id: string;
  achievement: string;
  display_order: number;
}

export interface Expertise {
  id: string;
  skill: string;
  display_order: number;
}

// ============================================================================
// MAIN CORPORATE PROFILE
// ============================================================================

export interface CorporateProfile {
  id: string;
  user_id: string;

  // Professional Information
  title: string;
  company: string;
  department: string;
  years_with_company: number;

  // Bio & Media
  bio: string;
  cover_images: string[];

  // Social Links
  linkedin_url: string | null;

  // Nested Data Arrays
  expertise: Expertise[];
  education: Education[];
  achievements: Achievement[];

  // Timestamps
  created_at: string;
  updated_at: string;
}

// ============================================================================
// FULL CORPORATE USER (User + Profile Extension)
// ============================================================================

export interface CorporateUser extends User {
  role: 'corporate_management';
  avatar: string | null;
  location?: string;
  corporate_profile: CorporateProfile;
}

// ============================================================================
// API REQUEST/RESPONSE TYPES
// ============================================================================

export interface GetCorporateProfileResponse {
  success: boolean;
  data: CorporateUser;
}

export interface ListCorporateUsersResponse {
  success: boolean;
  data: {
    users: CorporateUserListItem[];
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
  };
}

export interface CorporateUserListItem {
  id: string;
  public_id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  department: string;
  avatar: string | null;
  years_with_company: number;
}

// ============================================================================
// UPDATE REQUEST TYPES
// ============================================================================

export interface UpdateCorporateProfileRequest {
  // User fields
  first_name?: string;
  last_name?: string;
  phone?: string;
  avatar?: string;
  location?: string;

  // Corporate profile fields
  corporate_profile?: {
    title?: string;
    company?: string;
    department?: string;
    years_with_company?: number;
    bio?: string;
    cover_images?: string[];
    linkedin_url?: string;
  };
}

export interface UpdateExpertiseRequest {
  expertise: Array<{
    id?: string; // If present, update; if not, create new
    skill: string;
    display_order: number;
  }>;
}

export interface UpdateEducationRequest {
  education: Array<{
    id?: string;
    degree: string;
    school: string;
    year: string;
    display_order: number;
  }>;
}

export interface UpdateAchievementsRequest {
  achievements: Array<{
    id?: string;
    achievement: string;
    display_order: number;
  }>;
}

// ============================================================================
// FILTER & SEARCH TYPES (for listing thousands of users)
// ============================================================================

export interface CorporateUserFilters {
  company?: string;
  department?: string;
  location?: string;
  state?: string;
  search?: string; // Search across name, title, company
}

export interface CorporateUserSearchParams extends CorporateUserFilters {
  page?: number;
  page_size?: number;
  sort_by?: 'name' | 'company' | 'title' | 'created_at' | 'years_with_company';
  sort_order?: 'asc' | 'desc';
}

// ============================================================================
// COMPANY & DEPARTMENT AGGREGATION (for filtering UI)
// ============================================================================

export interface CompanySummary {
  company: string;
  total_employees: number;
  departments: string[];
}

export interface DepartmentSummary {
  department: string;
  total_employees: number;
  companies: string[];
}

export interface LocationSummary {
  state: string;
  cities: Array<{
    city: string;
    total_employees: number;
  }>;
}
