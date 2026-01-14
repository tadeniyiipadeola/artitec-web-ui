// src/types/user.ts

export interface User {
  id: string;
  public_id: string;
  first_name: string;
  last_name: string;
  name?: string; // Full name (computed or from API)
  email: string;
  address?: string;
  city?: string;
  state?: string;
  phone?: string; // Alias for phone_e164
  phone_e164?: string;
  role: UserRole; // Changed from Role to UserRole (string instead of object)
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
  | 'community_admin'
  | 'sales_rep'
  | 'corporate_management'
  | 'admin';
