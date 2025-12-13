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
