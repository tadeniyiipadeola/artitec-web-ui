import { apiClient } from './client';
import { User, UserRole } from '@/types/api';

// ============================================================================
// Request/Response Types (matching backend schema/auth.py)
// ============================================================================

export interface RoleSelectionIn {
  user_public_id: string;
  role: 'buyer' | 'builder' | 'community' | 'community_admin' | 'salesrep' | 'admin';
  selected_plan?: string;
  org_id?: string;
}

export interface RoleSelectionOut {
  user: {
    public_id: string;
    first_name: string;
    last_name: string;
    email: string;
    is_email_verified: boolean;
    created_at: string;
  };
  role: string;
  plan_label: string;
  requires_payment: boolean;
  next_step: 'finish' | 'checkout' | 'await_verification';
  messages: string[];
  parsed_org?: {
    is_existing: boolean;
    existing_active: boolean;
    tier?: 'free' | 'pro' | 'enterprise';
    org_type?: 'builder' | 'community';
    no_pay: boolean;
  };
}

export interface BuyerFormData {
  user_public_id: string;
  role: 'buyer';
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  budget_min?: number;
  budget_max?: number;
  preferred_locations?: string[];
  bedrooms?: number;
  bathrooms?: number;
  square_feet_min?: number;
  square_feet_max?: number;
  home_types?: string[];
  amenities?: string[];
  move_in_timeline?: string;
}

export interface BuilderFormData {
  user_public_id: string;
  role: 'builder';
  company_name?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  license_number?: string;
  website?: string;
  years_in_business?: number;
  specialties?: string[];
}

export interface CommunityFormData {
  user_public_id: string;
  role: 'community';
  community_name?: string;
  community_type?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  total_units?: number;
  hoa_fee?: number;
  amenities?: string[];
}

export interface FormPreviewOut {
  role: string;
  valid: boolean;
  next_step: 'commit' | 'fix_errors';
  missing: Record<string, string>;
  messages: string[];
}

export interface FormCommitOut {
  user: {
    public_id: string;
    first_name?: string;
    last_name?: string;
    email: string;
  };
  role: string;
  messages: string[];
  next_step: 'dashboard' | 'await_verification';
}

export interface OrgLookupOut {
  is_existing: boolean;
  existing_active: boolean;
  tier?: 'free' | 'pro' | 'enterprise';
  org_type?: 'builder' | 'community';
  no_pay: boolean;
}

// ============================================================================
// Onboarding Service
// ============================================================================

class OnboardingService {
  /**
   * Step 1: Preview role selection (no authentication required)
   */
  async previewRoleSelection(data: RoleSelectionIn): Promise<RoleSelectionOut> {
    return apiClient.post<RoleSelectionOut>('/auth/role/selection/preview', data);
  }

  /**
   * Step 1: Commit role selection (requires authentication)
   */
  async commitRoleSelection(data: RoleSelectionIn): Promise<RoleSelectionOut> {
    return apiClient.post<RoleSelectionOut>('/auth/role/selection/commit', data);
  }

  /**
   * Step 2: Preview form data (no authentication required)
   */
  async previewForm(data: BuyerFormData | BuilderFormData | CommunityFormData): Promise<FormPreviewOut> {
    return apiClient.post<FormPreviewOut>('/auth/role/form/preview', data);
  }

  /**
   * Step 2: Commit form data (no authentication required, but needs user_public_id)
   */
  async commitForm(data: BuyerFormData | BuilderFormData | CommunityFormData): Promise<FormCommitOut> {
    return apiClient.post<FormCommitOut>('/auth/role/form/commit', data);
  }

  /**
   * Lookup organization by ID
   */
  async lookupOrganization(organizationId: string): Promise<OrgLookupOut> {
    return apiClient.get<OrgLookupOut>(`/auth/role/org-lookup?id=${encodeURIComponent(organizationId)}`);
  }

  /**
   * Helper: Map frontend plan names to backend plan names
   */
  mapPlanName(frontendPlan: string): string {
    const planMapping: Record<string, string> = {
      'User Free': 'userFree',
      'User Buyer': 'userFree',
      'Builder Pro': 'builderPro',
      'Builder Enterprise': 'builderEnterprise',
      'Sales Rep': 'salesRep',
      'Community Admin': 'communityAdminVerify',
      'Community Enterprise': 'communityEnterprise',
    };

    return planMapping[frontendPlan] || 'userFree';
  }

  /**
   * Helper: Map frontend role to backend role
   */
  mapRole(role: UserRole): string {
    const roleMapping: Record<string, string> = {
      'sales_rep': 'salesrep',
      'buyer': 'buyer',
      'builder': 'builder',
      'community': 'community',
      'community_admin': 'community_admin',
      'admin': 'admin',
    };

    return roleMapping[role] || role;
  }
}

export const onboardingService = new OnboardingService();
