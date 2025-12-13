# Artitec Web UI - iOS to Web Alignment Documentation

This document maps the iOS app structure to the web UI implementation, providing a comprehensive guide for building feature parity between platforms.

**Last Updated**: December 12, 2025
**iOS App Version**: Production-ready (313+ files, A+ architecture grade)
**Web UI Version**: In Development (Next.js 16, React 19)

---

## ⚠️ IMPORTANT ARCHITECTURE UPDATE (December 12, 2025)

**The web app now uses a UNIFIED SOCIAL FEED architecture**, similar to Instagram:

- ✅ **Unified Design**: All users see the same Instagram-style UI and layout
- ✅ **Personalized Content**: Each user sees different posts based on:
  - Who they follow (builders, communities, sales reps)
  - Their location (nearby properties and communities prioritized)
  - Their preferences (budget range, property types, amenities)
  - Their role (buyers see listings, builders see market trends)
  - Their engagement history (likes, saves, comments)
  - Trending content in their area
- ✅ **Unified `/homefeed`** - Same UI, personalized posts for each user
- ✅ **Unified `/homefeed/explore`** - Same UI, personalized search results for each user
- ✅ **Role-specific pages** are limited to profile, settings, and management pages
- ❌ **NO role-specific dashboard landing pages** - All users land on the same feed after login

This is similar to how Instagram or Facebook work - everyone has the same feed design, but each person sees personalized content. This is a significant departure from the iOS app's role-based dashboard approach. The web app prioritizes social discovery and community engagement over role-specific workflows.

---

## Table of Contents

1. [Authentication & User Flows](#authentication--user-flows)
2. [User Roles & Data Models](#user-roles--data-models)
3. [Route Structure by Role](#route-structure-by-role)
4. [TypeScript Type Definitions](#typescript-type-definitions)
5. [Component Architecture](#component-architecture)
6. [API Endpoints Reference](#api-endpoints-reference)
7. [Implementation Checklist](#implementation-checklist)

---

## Authentication & User Flows

### 1.1 Registration Flow

```mermaid
graph TD
    A[Visit /] --> B{Authenticated?}
    B -->|No| C[Redirect to /login]
    B -->|Yes| D[Check onboarding_completed]

    C --> E[Login Page - Register Tab]
    E --> F[Fill Registration Form]
    F --> G[Submit: POST /v1/auth/register]
    G --> H{Email Verification Required?}

    H -->|Yes| I[Navigate to /email-verification]
    I --> J[Enter Verification Code]
    J --> K[Verify: POST /v1/auth/verify-email]
    K --> L[Store Tokens & User Data]

    H -->|No| L

    L --> M[AuthContext: isAuthenticated = true]
    M --> N[Navigate to /onboarding/tier-selection]
```

#### Registration Page: `/login` (Create Account Tab)

**Form Fields**:
```typescript
interface RegistrationForm {
  firstName: string;          // Required, 2-50 chars
  lastName: string;           // Required, 2-50 chars
  email: string;              // Required, valid email format
  phoneE164?: string;         // Optional, E.164 format (+1234567890)
  password: string;           // Required, min 8 chars, 1 uppercase, 1 number
  confirmPassword: string;    // Required, must match password
  agreeToTerms: boolean;      // Required, must be true
}
```

**API Request**:
```typescript
POST /v1/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "password": "SecurePass123",
  "confirmPassword": "SecurePass123",
  "phoneE164": "+12345678901"
}
```

**API Response**:
```typescript
{
  "user": {
    "public_id": "usr_abc123...",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "phone_e164": "+12345678901",
    "role": null,  // Not assigned until onboarding
    "is_email_verified": false,
    "onboarding_completed": false,
    "plan_tier": null,
    "created_at": "2025-12-12T10:00:00Z",
    "updated_at": null
  },
  "access_token": "eyJhbGc...",
  "refresh_token": "eyJhbGc...",
  "requires_email_verification": true
}
```

**Next Steps**:
1. Store tokens in localStorage (or httpOnly cookies for production)
2. Store user data in AuthContext
3. If `requires_email_verification === true`: Navigate to `/email-verification`
4. If `requires_email_verification === false`: Navigate to `/onboarding/tier-selection`

---

### 1.2 Login Flow

```mermaid
graph TD
    A[Visit /] --> B{Authenticated?}
    B -->|No| C[Redirect to /login]
    B -->|Yes| D[Check onboarding_completed]

    C --> E[Login Page - Sign In Tab]
    E --> F[Enter Email & Password]
    F --> G[Submit: POST /v1/auth/login]
    G --> H{Success?}

    H -->|No| I[Show Error Message]
    I --> E

    H -->|Yes| J[Store Tokens & User Data]
    J --> K[AuthContext: isAuthenticated = true]
    K --> L{onboarding_completed?}

    L -->|No| M[Navigate to /onboarding/tier-selection]
    L -->|Yes| N[Extract user.role.key]
    N --> O[Navigate to Role Dashboard]

    O --> P{Role?}
    P -->|buyer| Q[/homefeed/buyer]
    P -->|builder| R[/homefeed/builder]
    P -->|community| S[/homefeed/community]
    P -->|communityadmin| S
    P -->|salesrep| T[/homefeed/sales]
    P -->|admin| U[/homefeed/admin]
```

#### Login Page: `/login` (Sign In Tab)

**Form Fields**:
```typescript
interface LoginForm {
  email: string;      // Required
  password: string;   // Required
  rememberMe?: boolean; // Optional (for extended session)
}
```

**API Request**:
```typescript
POST /v1/auth/login
Content-Type: application/json

{
  "email": "john.doe@example.com",
  "password": "SecurePass123"
}
```

**API Response**:
```typescript
{
  "user": {
    "public_id": "usr_abc123...",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john.doe@example.com",
    "phone_e164": "+12345678901",
    "role": {
      "key": "buyer",
      "name": "Buyer"
    },
    "is_email_verified": true,
    "onboarding_completed": true,
    "plan_tier": "pro",
    "created_at": "2025-12-12T10:00:00Z",
    "updated_at": "2025-12-12T11:00:00Z"
  },
  "access_token": "eyJhbGc...",
  "refresh_token": "eyJhbGc..."
}
```

**Routing Logic** (UPDATED - Unified Architecture):
```typescript
// After successful login
if (user.onboarding_completed === false) {
  router.push('/onboarding/tier-selection');
} else {
  // ALL users go to the unified social feed (not role-specific dashboards)
  router.push('/homefeed');
}

// Note: The app now uses a unified Instagram-style social feed.
// All users see the same centralized feed at /homefeed with posts from
// builders, communities, and sales reps. Role-specific pages (like
// /homefeed/buyer/profile) are accessed via the bottom navigation.
```

---

### 1.3 Onboarding Flow

```mermaid
graph TD
    A[New User Registered or<br/>onboarding_completed = false] --> B[Navigate to /onboarding/tier-selection]

    B --> C[Tier Selection Page]
    C --> D[Select Role: Buyer/Builder/Community/etc.]
    C --> E[Select Plan Tier: Free/Pro/Enterprise]

    D --> F[Click Continue]
    E --> F

    F --> G[API: Update user role & plan tier]
    G --> H[Navigate to /onboarding/profile-form]

    H --> I{Which Role?}

    I -->|Buyer| J[Buyer Profile Form]
    I -->|Builder| K[Builder Profile Form]
    I -->|Community| L[Community Profile Form]
    I -->|Sales Rep| M[Sales Rep Profile Form]
    I -->|Admin| N[Skip to Dashboard]

    J --> O[Fill Buyer Details]
    K --> P[Fill Builder Details]
    L --> Q[Fill Community Details]
    M --> R[Fill Sales Rep Details]

    O --> S[Submit Profile]
    P --> S
    Q --> S
    R --> S

    S --> T[API: Create/Update Profile]
    T --> U[Backend: Set onboarding_completed = true]
    U --> V[Update AuthContext currentUser]
    V --> W[Navigate to Role Dashboard]
```

#### Tier Selection Page: `/onboarding/tier-selection`

**Purpose**: User selects their role and subscription tier

**UI Components**:
- Role selector (radio buttons or cards)
- Plan tier selector (Free, Pro, Enterprise)
- Continue button

**Available Roles**:
```typescript
const ROLES = [
  { key: 'buyer', name: 'Home Buyer', description: 'I am looking to buy a home' },
  { key: 'builder', name: 'Builder', description: 'I build and sell homes' },
  { key: 'community', name: 'Community Manager', description: 'I manage a residential community' },
  { key: 'salesrep', name: 'Sales Representative', description: 'I represent builders or communities' },
  { key: 'admin', name: 'Platform Admin', description: 'System administrator (restricted)' }
];
```

**Available Plans**:
```typescript
const PLAN_TIERS = [
  { key: 'free', name: 'Free', price: '$0/month', features: ['Basic features', 'Limited listings'] },
  { key: 'pro', name: 'Pro', price: '$99/month', features: ['Advanced features', 'Unlimited listings', 'Analytics'] },
  { key: 'enterprise', name: 'Enterprise', price: 'Custom', features: ['All Pro features', 'White-label', 'API access', 'Dedicated support'] }
];
```

**API Request**:
```typescript
PATCH /v1/users/{public_id}
Content-Type: application/json

{
  "role": "buyer",
  "plan_tier": "pro"
}
```

#### Profile Form Pages: `/onboarding/profile-form`

The form content changes based on selected role:

---

##### **Buyer Profile Form**

**Route**: `/onboarding/profile-form` (role: buyer)

**Form Fields**:
```typescript
interface BuyerProfileForm {
  // Personal Info
  displayName?: string;
  bio?: string;
  profileImage?: File;

  // Location
  city: string;
  state: string;

  // Budget & Timeline
  budgetMin: number;
  budgetMax: number;
  timeline: 'immediately' | '0-3_months' | '3-6_months' | '6-12_months' | '12+_months';

  // Home Preferences
  propertyTypes: string[];  // ['single_family', 'townhome', 'condo']
  bedroomsMin: number;
  bathroomsMin: number;
  sqftMin?: number;
  sqftMax?: number;

  // Financing
  financingStatus: 'cash' | 'pre_approved' | 'not_pre_approved' | 'exploring';
  loanProgram?: string;
  downPaymentPercent?: number;

  // Demographics (optional)
  householdIncome?: number;
  familySize?: number;

  // Preferences (optional)
  amenitiesPreferred?: string[];
  schoolRatingMin?: number;
  maxCommuteMinutes?: number;
}
```

**API Request**:
```typescript
POST /v1/buyers/profile
Content-Type: application/json

{
  "display_name": "John D.",
  "bio": "Looking for a family home in Houston",
  "city": "Houston",
  "state": "TX",
  "budget_min": 300000,
  "budget_max": 500000,
  "timeline": "3-6_months",
  "property_types": ["single_family"],
  "bedrooms_min": 4,
  "bathrooms_min": 2.5,
  "financing_status": "pre_approved",
  "loan_program": "Conventional",
  "down_payment_percent": 20
}
```

---

##### **Builder Profile Form**

**Route**: `/onboarding/profile-form` (role: builder)

**Form Fields**:
```typescript
interface BuilderProfileForm {
  // Company Info
  companyName: string;
  builderId: string;  // Auto-generated (e.g., BLD-PERRYHOMES-9707)
  website?: string;

  // Contact
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;

  // Business Info
  about?: string;
  specialties: string[];  // ['luxury', 'custom', 'green', 'first_time']
  serviceAreas: string[];  // ['Houston', 'Dallas', 'Austin']

  // Credentials
  licenseNumber?: string;
  yearsInBusiness?: number;

  // Media
  logo?: File;
  coverImage?: File;

  // Social
  socialLinks?: {
    linkedin?: string;
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };
}
```

**API Request**:
```typescript
POST /v1/builders/profile
Content-Type: application/json

{
  "company_name": "Perry Homes",
  "website": "https://perryhomes.com",
  "phone": "+17135551234",
  "email": "info@perryhomes.com",
  "address": "123 Builder Lane",
  "city": "Houston",
  "state": "TX",
  "postal_code": "77001",
  "about": "Award-winning home builder...",
  "specialties": ["luxury", "custom"],
  "service_areas": ["Houston", "The Woodlands", "Katy"]
}
```

---

##### **Community Profile Form**

**Route**: `/onboarding/profile-form` (role: community)

**Form Fields**:
```typescript
interface CommunityProfileForm {
  // Basic Info
  communityName: string;
  communityId: string;  // Auto-generated (e.g., COM-WOODFOREST-77396)

  // Location
  city: string;
  state: string;
  postalCode: string;
  latitude?: number;
  longitude?: number;

  // Contact
  phone?: string;
  email?: string;
  salesOfficeAddress?: string;

  // HOA Info
  hoaManagementCompany?: string;
  hoaContactPhone?: string;
  hoaContactEmail?: string;
  monthlyFee?: number;

  // Development Info
  developmentStage: 'planned' | 'active' | 'sold_out';
  developmentStartYear?: number;
  isMasterPlanned: boolean;
  developerName?: string;

  // Pricing
  priceRangeMin?: number;
  priceRangeMax?: number;

  // Schools
  schoolDistrict?: string;
  elementarySchool?: string;
  middleSchool?: string;
  highSchool?: string;

  // Content
  about?: string;

  // Media
  avatar?: File;
  coverImage?: File;
  introVideoUrl?: string;
  websiteUrl?: string;

  // Amenities (array of amenity objects)
  amenities?: Array<{
    name: string;
    category: string;
    description?: string;
  }>;
}
```

**API Request**:
```typescript
POST /v1/communities/profile
Content-Type: application/json

{
  "community_name": "Woodforest",
  "city": "Montgomery",
  "state": "TX",
  "postal_code": "77396",
  "phone": "+19365551234",
  "email": "info@woodforest.com",
  "hoa_management_company": "FirstService Residential",
  "monthly_fee": 150,
  "development_stage": "active",
  "development_start_year": 2005,
  "is_master_planned": true,
  "developer_name": "Johnson Development Corp",
  "price_range_min": 250000,
  "price_range_max": 800000,
  "school_district": "Conroe ISD",
  "about": "Master-planned community with world-class amenities...",
  "amenities": [
    { "name": "Resort Pool", "category": "Recreation" },
    { "name": "Fitness Center", "category": "Health" },
    { "name": "Golf Course", "category": "Sports" }
  ]
}
```

---

##### **Sales Rep Profile Form**

**Route**: `/onboarding/profile-form` (role: salesrep)

**Form Fields**:
```typescript
interface SalesRepProfileForm {
  // Personal Info
  displayName: string;
  title?: string;
  bio?: string;
  profileImage?: File;

  // Contact
  phone: string;
  email: string;

  // Employment
  employerType: 'builder' | 'community' | 'independent';
  employerId?: number;  // Builder or Community ID
  licenseNumber?: string;

  // Specialization
  specializations?: string[];  // ['new_construction', 'luxury', 'first_time_buyers']
  serviceAreas?: string[];

  // Social
  linkedinUrl?: string;
}
```

**API Request**:
```typescript
POST /v1/sales-reps/profile
Content-Type: application/json

{
  "display_name": "Jane Smith",
  "title": "Senior Sales Consultant",
  "phone": "+17135559999",
  "email": "jane.smith@example.com",
  "employer_type": "builder",
  "employer_id": 123,
  "license_number": "TX-RE-123456",
  "specializations": ["new_construction", "luxury"],
  "service_areas": ["Houston", "Sugar Land"]
}
```

---

### 1.4 Post-Onboarding Flow

After profile creation is complete (UPDATED - Unified Architecture):

```typescript
// Backend automatically sets:
user.onboarding_completed = true

// Frontend updates AuthContext:
setUser({ ...user, onboarding_completed: true })

// Navigate to unified social feed (same for all roles):
router.push('/homefeed');

// Note: The app now uses a unified Instagram-style social feed.
// All users land on the same /homefeed page after onboarding, where they
// see posts from builders, communities, and sales reps. Users can then
// navigate to their role-specific pages via the bottom navigation bar.
```

---

## User Roles & Data Models

### 2.1 User Roles Overview

| Role | Key | Dashboard Route | Description |
|------|-----|----------------|-------------|
| **Buyer** | `buyer` | `/homefeed/buyer` | Home purchaser searching for properties |
| **Builder** | `builder` | `/homefeed/builder` | Construction company managing properties |
| **Community** | `community` | `/homefeed/community` | Community manager |
| **Community Admin** | `communityadmin` | `/homefeed/community` | Community administrator (elevated permissions) |
| **Sales Rep** | `salesrep` | `/homefeed/sales` | Sales representative |
| **Admin** | `admin` | `/homefeed/admin` | Platform administrator |

---

### 2.2 Core User Model

**TypeScript Interface** (based on iOS `UserOut`):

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
  key: 'buyer' | 'builder' | 'community' | 'communityadmin' | 'salesrep' | 'admin';
  name: string;
}

export type UserRole = 'buyer' | 'builder' | 'community' | 'communityadmin' | 'salesrep' | 'admin';

// Computed properties (add as getters or utility functions)
export const getUserDisplayName = (user: User): string =>
  `${user.first_name} ${user.last_name}`;

export const getUserInitials = (user: User): string =>
  `${user.first_name[0]}${user.last_name[0]}`.toUpperCase();

export const getUserLocationSummary = (user: User): string =>
  user.city && user.state ? `${user.city}, ${user.state}` : '';
```

---

### 2.3 Profile-Specific Models

#### Buyer Profile

```typescript
// src/types/buyer.ts

export interface BuyerProfile {
  id: number;
  user_id: string;  // References User.public_id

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
  timeline: 'immediately' | '0-3_months' | '3-6_months' | '6-12_months' | '12+_months';

  // Home Preferences
  property_types: string[];
  bedrooms_min: number;
  bathrooms_min: number;
  sqft_min?: number;
  sqft_max?: number;

  // Financing
  financing_status: 'cash' | 'pre_approved' | 'not_pre_approved' | 'exploring';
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

export interface BuyerPreferences {
  property_types: string[];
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
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  created_at: string;
}

export interface BuyerDocument {
  id: number;
  buyer_id: number;
  document_type: 'pre_approval' | 'proof_of_funds' | 'credit_report' | 'other';
  file_url: string;
  file_name: string;
  uploaded_at: string;
}
```

#### Builder Profile

```typescript
// src/types/builder.ts

export interface BuilderProfile {
  id: number;
  builder_id: string;  // e.g., "BLD-PERRYHOMES-9707"
  user_id: string;     // References User.public_id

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
  specialties?: string[];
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

  // Relationships
  properties?: PropertySummary[];
  communities?: CommunitySummary[];

  // Metadata
  created_at: string;
  updated_at?: string;
}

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
}
```

#### Community Profile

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
  member_count?: number;
  rating?: number;
  review_count?: number;

  // Development
  development_stage?: 'planned' | 'active' | 'sold_out';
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

  // Relationships
  amenities?: CommunityAmenity[];
  events?: CommunityEvent[];
  builders?: BuilderSummary[];

  // Metadata
  created_at?: string;
  updated_at?: string;
}

export interface CommunityAmenity {
  id: number;
  community_id: number;
  name: string;
  category: string;
  description?: string;
  icon_name?: string;
  image_url?: string;
}

export interface CommunityEvent {
  id: number;
  community_id: number;
  title: string;
  description?: string;
  event_date: string;
  event_time?: string;
  location?: string;
  is_recurring: boolean;
  max_attendees?: number;
  rsvp_count?: number;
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
  created_at: string;
  updated_at?: string;
}
```

#### Property Model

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
  property_type?: 'single_family' | 'townhome' | 'condo' | 'multi_family';
  listing_status?: 'active' | 'pending' | 'sold' | 'off_market';

  // Structure
  stories?: number;
  garage_spaces?: number;

  // Lot Characteristics
  corner_lot?: boolean;
  cul_de_sac?: boolean;
  lot_backing?: 'greenbelt' | 'golf_course' | 'water' | 'street';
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
  construction_stage?: 'pre_construction' | 'under_construction' | 'completed';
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
  pool_type?: 'private' | 'community' | 'none';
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

  // Collection Metadata
  source_url?: string;
  data_confidence?: number;

  // Associations
  builder_id?: number;
  community_id?: number;
  has_pool: boolean;

  // Related Data
  amenities?: string[];
  media?: PropertyMedia[];
  media_urls?: string[];

  // Timestamps
  created_at?: string;
  updated_at?: string;
  listed_at?: string;
}

export interface PropertyMedia {
  id: number;
  property_id: number;
  media_type: 'image' | 'video' | 'floor_plan' | 'virtual_tour';
  media_url: string;
  display_order: number;
  caption?: string;
}
```

---

## Route Structure by Role

**⚠️ ARCHITECTURE UPDATE**: The app now uses a **unified social feed** architecture like Instagram.

- **Same UI/Design**: All users see the same Instagram-style feed layout
- **Personalized Content**: Each user sees different posts based on their follows, location, preferences, role, and engagement
- **Think Instagram**: Everyone has the same feed design, but each person's feed shows personalized content

Rather than role-specific dashboard landing pages, all users land on `/homefeed` with personalized content.

### 3.1 Public Routes (Unauthenticated)

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | `HomePage` | Landing page, redirects to /login or /homefeed |
| `/login` | `LoginPage` | Sign in / Create account |
| `/register` | Redirect to `/login` | Backwards compatibility |
| `/forgot-password` | `ForgotPasswordPage` | Password reset request |
| `/reset-password/:token` | `ResetPasswordPage` | Password reset with token |
| `/email-verification` | `EmailVerificationPage` | Email verification |

---

### 3.2 Onboarding Routes (Authenticated, Incomplete Onboarding)

| Route | Component | Purpose |
|-------|-----------|---------|
| `/onboarding/tier-selection` | `TierSelectionPage` | Select role and plan |
| `/onboarding/profile-form` | `ProfileFormPage` | Role-specific profile form |

---

### 3.3 Unified Routes (ALL Users)

**All authenticated users access the same unified social feed UI, with personalized content.**

#### Bottom Navigation (5 Tabs)

| Tab | Route | Component | Description |
|-----|-------|-----------|-------------|
| **🏠 Home** | `/homefeed` | `UnifiedSocialFeed` | **Unified feed UI** - Personalized posts for each user |
| **🔍 Search** | `/homefeed/explore` | `UnifiedExplore` | **Unified search UI** - Personalized results for each user |
| **➕ Create** | Modal | `CreateModal` | Role-based post/listing creation |
| **❤️ Favorites** | Role-specific | `FavoritesView` | Saved properties/bookmarks |
| **👤 Profile** | Role-specific | `ProfileView` | User profile |

**Personalization**: While all users see the same Instagram-style UI, the content is personalized based on:
- User's follows (builders, communities, sales reps they follow)
- User's location (nearby properties and communities prioritized)
- User's preferences (budget range, property types, amenities)
- User's role (buyers see property listings, builders see market trends)
- User's engagement history (previous likes, saves, comments)
- Trending content in user's area

**Note**: The Favorites and Profile tabs route to role-specific pages based on user role:
- Buyer: `/homefeed/buyer/saved-properties` and `/homefeed/buyer/profile`
- Builder: `/homefeed/builder/favorites` and `/homefeed/builder/profile`
- Community: `/homefeed/community/favorites` and `/homefeed/community/profile`
- Sales Rep: `/homefeed/sales/favorites` and `/homefeed/sales/profile`
- Admin: `/homefeed/admin/favorites` and `/homefeed/admin/profile`

---

### 3.4 Buyer-Specific Routes

**Buyers use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for personal management.**

| Route | Component | Purpose |
|-------|-----------|---------|
| `/homefeed/buyer/profile` | `BuyerProfileView` | Personal profile and settings |
| `/homefeed/buyer/saved-properties` | `SavedPropertiesView` | List of saved/favorited properties |
| `/homefeed/buyer/tours` | `ToursView` | Scheduled and past tours |
| `/homefeed/buyer/preferences` | `PreferencesView` | Edit home search preferences |
| `/homefeed/buyer/documents` | `DocumentsView` | Uploaded financial documents |
| `/homefeed/buyer/settings` | `SettingsView` | Account settings |

---

### 3.5 Builder-Specific Routes

**Builders use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for business management.**

| Route | Component | Purpose |
|-------|-----------|---------|
| `/homefeed/builder/profile` | `BuilderProfileView` | Company profile |
| `/homefeed/builder/properties` | `BuilderPropertiesView` | Manage property listings |
| `/homefeed/builder/properties/create` | `CreatePropertyView` | Create new property listing |
| `/homefeed/builder/properties/:id/edit` | `EditPropertyView` | Edit property listing |
| `/homefeed/builder/communities` | `BuilderCommunitiesView` | Associated communities |
| `/homefeed/builder/home-plans` | `HomePlansView` | Home plan library |
| `/homefeed/builder/team` | `TeamManagementView` | Team member management |
| `/homefeed/builder/analytics` | `AnalyticsView` | Performance analytics |
| `/homefeed/builder/settings` | `SettingsView` | Account settings |

---

### 3.6 Community-Specific Routes

**Communities use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for community management.**

| Route | Component | Purpose |
|-------|-----------|---------|
| `/homefeed/community/profile` | `CommunityProfileView` | Community profile |
| `/homefeed/community/amenities` | `AmenitiesManagementView` | Manage amenities |
| `/homefeed/community/events` | `EventsManagementView` | Manage events |
| `/homefeed/community/events/create` | `CreateEventView` | Create new event |
| `/homefeed/community/events/:id/edit` | `EditEventView` | Edit event |
| `/homefeed/community/threads` | `ThreadsView` | Discussion threads |
| `/homefeed/community/threads/create` | `CreateThreadView` | Create new thread |
| `/homefeed/community/threads/:id` | `ThreadDetailView` | Thread details and comments |
| `/homefeed/community/builders` | `CommunityBuildersView` | Partner builders |
| `/homefeed/community/residents` | `ResidentsView` | Follower/resident list |
| `/homefeed/community/analytics` | `CommunityAnalyticsView` | Community stats |
| `/homefeed/community/settings` | `SettingsView` | Settings |

---

### 3.7 Sales Rep-Specific Routes

**Sales reps use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for sales management.**

| Route | Component | Purpose |
|-------|-----------|---------|
| `/homefeed/sales/profile` | `SalesRepProfileView` | Sales rep profile |
| `/homefeed/sales/leads` | `LeadsView` | Lead management |
| `/homefeed/sales/leads/:id` | `LeadDetailView` | Lead details and history |
| `/homefeed/sales/leads/create` | `CreateLeadView` | Create new lead |
| `/homefeed/sales/properties` | `SalesPropertiesView` | Assigned inventory |
| `/homefeed/sales/messages` | `MessagesView` | Client communications |
| `/homefeed/sales/assignments` | `AssignmentsView` | Builder/community assignments |
| `/homefeed/sales/performance` | `PerformanceView` | Sales stats and commissions |
| `/homefeed/sales/calendar` | `CalendarView` | Showing schedule |

---

### 3.8 Admin-Specific Routes

**Admins use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for platform management.**

| Route | Component | Purpose |
|-------|-----------|---------|
| `/homefeed/admin/profile` | `AdminProfileView` | Admin profile |
| `/homefeed/admin/enterprise` | `AdminEnterpriseView` | Enterprise management |
| `/homefeed/admin/users` | `AdminUsersView` | User administration |
| `/homefeed/admin/users/:id` | `UserDetailView` | User account details |
| `/homefeed/admin/users/:id/impersonate` | Redirect | Impersonate user for support |
| `/homefeed/admin/properties` | `AdminPropertiesView` | Property oversight |
| `/homefeed/admin/properties/:id/moderate` | `PropertyModerationView` | Moderate property listing |
| `/homefeed/admin/collection` | `CollectionDashboardView` | Data collection |
| `/homefeed/admin/collection/jobs` | `CollectionJobsView` | Web scraping jobs |
| `/homefeed/admin/collection/audit` | `CollectionAuditView` | Audit logs |
| `/homefeed/admin/analytics` | `AdminAnalyticsView` | Platform analytics |
| `/homefeed/admin/analytics/users` | `UserAnalyticsView` | User metrics |
| `/homefeed/admin/analytics/properties` | `PropertyAnalyticsView` | Property metrics |
| `/homefeed/admin/settings` | `AdminSettingsView` | System settings |
| `/homefeed/admin/settings/email-templates` | `EmailTemplatesView` | Email template editor |
| `/homefeed/admin/settings/feature-flags` | `FeatureFlagsView` | Feature toggle management |

---

### 3.9 Shared Detail Routes (All Users)

| Route | Component | Access Level |
|-------|-----------|--------------|
| `/property/:id` | `PropertyDetailView` | All roles |
| `/builder/:id` | `BuilderProfileView` | All roles |
| `/community/:id` | `CommunityView` | All roles |

---

## TypeScript Type Definitions

### 4.1 Complete Type Library Structure

```
src/types/
├── index.ts              # Re-exports all types
├── api.ts                # API request/response types
├── user.ts               # User and role types
├── buyer.ts              # Buyer-specific types
├── builder.ts            # Builder-specific types
├── community.ts          # Community-specific types
├── property.ts           # Property types
├── salesrep.ts           # Sales rep types
├── admin.ts              # Admin types
└── shared.ts             # Shared utility types
```

### 4.2 API Types

```typescript
// src/types/api.ts

// Auth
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

// Generic API Response
export interface APIResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
}

// Error Response
export interface APIError {
  message: string;
  errors?: Record<string, string[]>;
  status: number;
}
```

### 4.3 Shared Utility Types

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
  display_order?: number;
}

export interface SocialLinks {
  linkedin?: string;
  facebook?: string;
  instagram?: string;
  twitter?: string;
  website?: string;
}
```

---

## Component Architecture

### 5.1 Design System Components

Based on iOS design system, create reusable React components:

```
src/components/
├── ui/                          # Base UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Badge.tsx
│   ├── Card.tsx
│   ├── Modal.tsx
│   ├── Tabs.tsx
│   └── Avatar.tsx
│
├── navigation/                  # Navigation components
│   ├── IGTabBar.tsx            # Instagram-style bottom tabs
│   ├── TopNavBar.tsx           # Top navigation bar
│   ├── Sidebar.tsx             # Desktop sidebar
│   └── Breadcrumbs.tsx
│
├── layout/                      # Layout components
│   ├── DashboardLayout.tsx
│   ├── AuthLayout.tsx
│   ├── GridLayout.tsx
│   └── Container.tsx
│
├── media/                       # Media components
│   ├── ImageUploader.tsx
│   ├── ImageGallery.tsx
│   ├── VideoPlayer.tsx
│   └── AsyncImage.tsx
│
├── forms/                       # Form components
│   ├── FormInput.tsx
│   ├── FormSelect.tsx
│   ├── FormTextarea.tsx
│   ├── FormCheckbox.tsx
│   ├── FormRadio.tsx
│   ├── LocationPicker.tsx
│   └── DatePicker.tsx
│
├── property/                    # Property-specific components
│   ├── PropertyCard.tsx
│   ├── PropertyGrid.tsx
│   ├── PropertyFilters.tsx
│   └── PropertyMap.tsx
│
├── profile/                     # Profile components
│   ├── ProfileHeader.tsx
│   ├── ProfileStats.tsx
│   ├── ProfileAbout.tsx
│   └── FollowButton.tsx
│
└── shared/                      # Shared feature components
    ├── SearchBar.tsx
    ├── NotificationBell.tsx
    ├── UserMenu.tsx
    └── LoadingSpinner.tsx
```

### 5.2 Instagram-Style Tab Bar Component

```typescript
// src/components/navigation/IGTabBar.tsx

'use client';

import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

interface Tab {
  id: string;
  label: string;
  icon: React.ReactNode;
  activeIcon: React.ReactNode;
  href: string;
}

interface IGTabBarProps {
  tabs: Tab[];
  onCreateClick?: () => void;
}

export function IGTabBar({ tabs, onCreateClick }: IGTabBarProps) {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="grid grid-cols-5 h-16">
        {tabs.map((tab, index) => {
          const isActive = pathname === tab.href;

          // Center create button
          if (index === 2 && onCreateClick) {
            return (
              <button
                key={tab.id}
                onClick={onCreateClick}
                className="flex flex-col items-center justify-center -mt-4"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 flex items-center justify-center shadow-lg">
                  {tab.icon}
                </div>
              </button>
            );
          }

          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex flex-col items-center justify-center ${
                isActive ? 'text-amber-600' : 'text-gray-600'
              }`}
            >
              {isActive ? tab.activeIcon : tab.icon}
              <span className={`text-xs mt-1 ${isActive ? 'font-semibold' : ''}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

// Usage in Buyer Dashboard
export function BuyerDashboard() {
  const tabs = [
    {
      id: 'home',
      label: 'Home',
      icon: <HomeIcon className="w-6 h-6" />,
      activeIcon: <HomeIconSolid className="w-6 h-6" />,
      href: '/homefeed/buyer'
    },
    {
      id: 'explore',
      label: 'Explore',
      icon: <SearchIcon className="w-6 h-6" />,
      activeIcon: <SearchIconSolid className="w-6 h-6" />,
      href: '/homefeed/explore'
    },
    {
      id: 'create',
      label: 'Create',
      icon: <PlusIcon className="w-8 h-8 text-white" />,
      activeIcon: <PlusIcon className="w-8 h-8 text-white" />,
      href: '#'
    },
    {
      id: 'activity',
      label: 'Activity',
      icon: <BellIcon className="w-6 h-6" />,
      activeIcon: <BellIconSolid className="w-6 h-6" />,
      href: '/homefeed/buyer/activity'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: <UserIcon className="w-6 h-6" />,
      activeIcon: <UserIconSolid className="w-6 h-6" />,
      href: '/homefeed/buyer/profile'
    }
  ];

  return (
    <div className="min-h-screen pb-16">
      {/* Content */}
      <main>
        {/* Feed content */}
      </main>

      <IGTabBar tabs={tabs} onCreateClick={() => {/* Open create modal */}} />
    </div>
  );
}
```

---

## API Endpoints Reference

### 6.1 Authentication Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| POST | `/v1/auth/register` | Register new user | `RegisterData` | `AuthResponse` |
| POST | `/v1/auth/login` | User login | `LoginCredentials` | `AuthResponse` |
| POST | `/v1/auth/logout` | User logout | - | `{ message: string }` |
| POST | `/v1/auth/refresh` | Refresh access token | `{ refresh_token: string }` | `AuthTokens` |
| POST | `/v1/auth/verify-email` | Verify email address | `{ code: string }` | `{ message: string }` |
| POST | `/v1/auth/resend-verification` | Resend verification email | - | `{ message: string }` |
| POST | `/v1/auth/forgot-password` | Request password reset | `{ email: string }` | `{ message: string }` |
| POST | `/v1/auth/reset-password` | Reset password | `{ token: string, password: string }` | `{ message: string }` |
| GET | `/v1/auth/me` | Get current user | - | `User` |

### 6.2 User Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| GET | `/v1/users/{public_id}` | Get user by ID | - | `User` |
| PATCH | `/v1/users/{public_id}` | Update user | Partial `User` | `User` |
| DELETE | `/v1/users/{public_id}` | Delete user account | - | `{ message: string }` |

### 6.3 Buyer Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| GET | `/v1/buyers/profile` | Get buyer profile | - | `BuyerProfile` |
| POST | `/v1/buyers/profile` | Create buyer profile | `BuyerProfileCreate` | `BuyerProfile` |
| PATCH | `/v1/buyers/profile` | Update buyer profile | `BuyerProfileUpdate` | `BuyerProfile` |
| GET | `/v1/buyers/preferences` | Get preferences | - | `BuyerPreferences` |
| PATCH | `/v1/buyers/preferences` | Update preferences | `BuyerPreferences` | `BuyerPreferences` |
| GET | `/v1/buyers/saved-properties` | Get saved properties | - | `Property[]` |
| POST | `/v1/buyers/saved-properties` | Save property | `{ property_id: number }` | `{ message: string }` |
| DELETE | `/v1/buyers/saved-properties/{id}` | Unsave property | - | `{ message: string }` |
| GET | `/v1/buyers/tours` | Get tours | - | `BuyerTour[]` |
| POST | `/v1/buyers/tours` | Request tour | `BuyerTourCreate` | `BuyerTour` |
| GET | `/v1/buyers/documents` | Get documents | - | `BuyerDocument[]` |
| POST | `/v1/buyers/documents` | Upload document | FormData | `BuyerDocument` |
| POST | `/v1/buyers/avatar` | Upload avatar | FormData | `{ avatar_url: string }` |

### 6.4 Builder Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| GET | `/v1/builders/profiles` | List builder profiles | - | `BuilderProfile[]` |
| GET | `/v1/builders/{builder_id}` | Get builder by ID | - | `BuilderProfile` |
| POST | `/v1/builders/profile` | Create builder profile | `BuilderProfileCreate` | `BuilderProfile` |
| PATCH | `/v1/builders/{builder_id}` | Update builder profile | `BuilderProfileUpdate` | `BuilderProfile` |
| GET | `/v1/builders/{builder_id}/properties` | Get builder properties | - | `Property[]` |
| GET | `/v1/builders/{builder_id}/communities` | Get builder communities | - | `Community[]` |
| POST | `/v1/builders/{builder_id}/home-plans` | Add home plan | `BuilderHomePlan` | `BuilderHomePlan` |
| GET | `/v1/builders/{builder_id}/analytics` | Get analytics | - | `BuilderAnalytics` |

### 6.5 Community Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| GET | `/v1/communities` | List communities | Query params | `PaginatedResponse<Community>` |
| GET | `/v1/communities/{community_id}` | Get community | - | `Community` |
| POST | `/v1/communities` | Create community | `CommunityCreate` | `Community` |
| PATCH | `/v1/communities/{community_id}` | Update community | `CommunityUpdate` | `Community` |
| GET | `/v1/communities/{community_id}/amenities` | Get amenities | - | `CommunityAmenity[]` |
| POST | `/v1/communities/{community_id}/amenities` | Add amenity | `CommunityAmenity` | `CommunityAmenity` |
| GET | `/v1/communities/{community_id}/events` | Get events | - | `CommunityEvent[]` |
| POST | `/v1/communities/{community_id}/events` | Create event | `CommunityEvent` | `CommunityEvent` |
| GET | `/v1/communities/{community_id}/threads` | Get threads | - | `CommunityThread[]` |
| POST | `/v1/communities/{community_id}/threads` | Create thread | `CommunityThread` | `CommunityThread` |
| POST | `/v1/communities/{community_id}/follow` | Follow community | - | `{ message: string }` |
| DELETE | `/v1/communities/{community_id}/follow` | Unfollow community | - | `{ message: string }` |

### 6.6 Property Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| GET | `/v1/properties` | List properties | Query params | `PaginatedResponse<Property>` |
| GET | `/v1/properties/search` | Search properties | Query params | `Property[]` |
| GET | `/v1/properties/{id}` | Get property | - | `Property` |
| POST | `/v1/properties` | Create property | `PropertyCreate` | `Property` |
| PATCH | `/v1/properties/{id}` | Update property | `PropertyUpdate` | `Property` |
| DELETE | `/v1/properties/{id}` | Delete property | - | `{ message: string }` |
| POST | `/v1/properties/{id}/media` | Upload media | FormData | `PropertyMedia` |
| GET | `/v1/properties/recent` | Get recent listings | Limit param | `Property[]` |

### 6.7 Sales Rep Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| GET | `/v1/sales-reps/profile` | Get sales rep profile | - | `SalesRepProfile` |
| POST | `/v1/sales-reps/profile` | Create profile | `SalesRepProfileCreate` | `SalesRepProfile` |
| PATCH | `/v1/sales-reps/profile` | Update profile | `SalesRepProfileUpdate` | `SalesRepProfile` |
| GET | `/v1/sales-reps/leads` | Get leads | - | `Lead[]` |
| POST | `/v1/sales-reps/leads` | Create lead | `LeadCreate` | `Lead` |
| GET | `/v1/sales-reps/assignments` | Get assignments | - | `Assignment[]` |

### 6.8 Admin Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| GET | `/v1/admin/users` | List all users | Query params | `PaginatedResponse<User>` |
| GET | `/v1/admin/properties` | List all properties | Query params | `PaginatedResponse<Property>` |
| GET | `/v1/admin/communities` | List all communities | Query params | `PaginatedResponse<Community>` |
| GET | `/v1/admin/stats` | Platform statistics | - | `AdminStats` |
| GET | `/v1/admin/audit-logs` | Audit logs | Query params | `AuditLog[]` |
| POST | `/v1/admin/users/{id}/verify` | Verify user | - | `User` |
| POST | `/v1/admin/users/{id}/ban` | Ban user | `{ reason: string }` | `User` |

---

## Implementation Checklist

### 7.1 Phase 1: Core Authentication (Week 1-2)

- [ ] **Setup Base Project Structure**
  - [ ] Create `/docs` directory
  - [ ] Create `/src/types` directory with all type definitions
  - [ ] Setup TypeScript strict mode
  - [ ] Configure path aliases (@/components, @/types, etc.)

- [ ] **Authentication Flow**
  - [ ] Create `AuthContext` with login/register/logout
  - [ ] Implement token storage (localStorage or cookies)
  - [ ] Create `/login` page with sign in/register tabs
  - [ ] Create `/email-verification` page
  - [ ] Create `/forgot-password` page
  - [ ] Create `/reset-password/:token` page
  - [ ] Implement route protection middleware
  - [ ] Add token refresh logic

- [ ] **Onboarding Flow**
  - [ ] Create `/onboarding/tier-selection` page
  - [ ] Create `/onboarding/profile-form` page
  - [ ] Implement role-based form rendering
  - [ ] Add form validation
  - [ ] Integrate with backend APIs

### 7.2 Phase 2: Buyer Dashboard (Week 3-4)

- [ ] **Buyer Routes**
  - [ ] Create `/homefeed/buyer` home feed page
  - [ ] Create `/homefeed/buyer/profile` page
  - [ ] Create `/homefeed/buyer/saved-properties` page
  - [ ] Create `/homefeed/buyer/tours` page
  - [ ] Create `/homefeed/buyer/preferences` page
  - [ ] Create `/homefeed/buyer/documents` page

- [ ] **Components**
  - [ ] Build `IGTabBar` component (Instagram-style navigation)
  - [ ] Build `PropertyCard` component
  - [ ] Build `PropertyGrid` component
  - [ ] Build `PropertyFilters` component
  - [ ] Build `BuyerProfileHeader` component
  - [ ] Build `SavedPropertiesList` component

- [ ] **API Integration**
  - [ ] Implement buyer profile API calls
  - [ ] Implement saved properties API
  - [ ] Implement tour scheduling API
  - [ ] Implement preferences API

### 7.3 Phase 3: Explore & Property Details (Week 5)

- [ ] **Shared Routes**
  - [ ] Create `/homefeed/explore` page (Instagram-style grid)
  - [ ] Create `/property/:id` detail page
  - [ ] Create `/builder/:id` profile page
  - [ ] Create `/community/:id` detail page

- [ ] **Components**
  - [ ] Build `ExploreGrid` (3-column Instagram layout)
  - [ ] Build `PropertyDetailView` with media gallery
  - [ ] Build `PropertyMap` with location
  - [ ] Build `PropertySpecs` display
  - [ ] Build `ContactButtons` (message, tour, save)

- [ ] **API Integration**
  - [ ] Implement property search API
  - [ ] Implement property detail API
  - [ ] Implement builder profile API
  - [ ] Implement community detail API

### 7.4 Phase 4: Builder Dashboard (Week 6-7)

- [ ] **Builder Routes**
  - [ ] Create `/homefeed/builder` home feed page
  - [ ] Create `/homefeed/builder/profile` page
  - [ ] Create `/homefeed/builder/properties` management page
  - [ ] Create `/homefeed/builder/properties/create` page
  - [ ] Create `/homefeed/builder/communities` page
  - [ ] Create `/homefeed/builder/analytics` page

- [ ] **Components**
  - [ ] Build `BuilderProfileHeader` component
  - [ ] Build `PropertyManagementList` component
  - [ ] Build `CreatePropertyForm` (multi-step)
  - [ ] Build `BuilderStatsCards` component
  - [ ] Build `BuilderProjectCard` component

- [ ] **API Integration**
  - [ ] Implement builder profile creation/update
  - [ ] Implement property creation/update
  - [ ] Implement property media upload
  - [ ] Implement builder analytics

### 7.5 Phase 5: Community Dashboard (Week 8-9)

- [ ] **Community Routes**
  - [ ] Create `/homefeed/community` home feed page
  - [ ] Create `/homefeed/community/profile` page
  - [ ] Create `/homefeed/community/amenities` management page
  - [ ] Create `/homefeed/community/events` management page
  - [ ] Create `/homefeed/community/threads` page
  - [ ] Create `/homefeed/community/threads/:id` detail page

- [ ] **Components**
  - [ ] Build `CommunityProfileHeader` component
  - [ ] Build `AmenityManagementList` component
  - [ ] Build `EventCalendar` component
  - [ ] Build `CreateEventForm` component
  - [ ] Build `ThreadList` component
  - [ ] Build `ThreadDetail` with comments component

- [ ] **API Integration**
  - [ ] Implement community profile APIs
  - [ ] Implement amenity management APIs
  - [ ] Implement event management APIs
  - [ ] Implement thread/comment APIs

### 7.6 Phase 6: Sales Rep & Admin Dashboards (Week 10-11)

- [ ] **Sales Rep Routes**
  - [ ] Create `/homefeed/sales` home feed page
  - [ ] Create `/homefeed/sales/leads` page
  - [ ] Create `/homefeed/sales/leads/:id` detail page
  - [ ] Create `/homefeed/sales/properties` page
  - [ ] Create `/homefeed/sales/messages` page

- [ ] **Admin Routes**
  - [ ] Create `/homefeed/admin` dashboard
  - [ ] Create `/homefeed/admin/users` page
  - [ ] Create `/homefeed/admin/properties` page
  - [ ] Create `/homefeed/admin/collection` page
  - [ ] Create `/homefeed/admin/analytics` page

- [ ] **Components**
  - [ ] Build `LeadList` component
  - [ ] Build `LeadDetail` component
  - [ ] Build `AdminUserTable` component
  - [ ] Build `AdminStatsCards` component

- [ ] **API Integration**
  - [ ] Implement sales rep APIs
  - [ ] Implement admin APIs
  - [ ] Implement collection management APIs

### 7.7 Phase 7: Polish & Optimization (Week 12)

- [ ] **Performance**
  - [ ] Implement image lazy loading
  - [ ] Add route-based code splitting
  - [ ] Optimize bundle size
  - [ ] Add loading states
  - [ ] Add skeleton screens

- [ ] **UX Improvements**
  - [ ] Add error handling and error boundaries
  - [ ] Add toast notifications
  - [ ] Add confirmation dialogs
  - [ ] Add form validation feedback
  - [ ] Add accessibility (ARIA labels, keyboard navigation)

- [ ] **Testing**
  - [ ] Write unit tests for components
  - [ ] Write integration tests for auth flow
  - [ ] Write E2E tests for critical user journeys
  - [ ] Test on mobile devices

- [ ] **Documentation**
  - [ ] Document component API
  - [ ] Create Storybook stories
  - [ ] Write deployment guide
  - [ ] Create user guides

---

## Notes & Best Practices

### iOS Parity Checklist

When implementing features, ensure:

✅ **Data Models Match**: TypeScript types should mirror iOS Swift structs
✅ **API Contracts Match**: Request/response formats identical to iOS
✅ **Role Logic Match**: Same role keys and permissions as iOS
✅ **Navigation Pattern**: Use Instagram-style tabs where iOS uses IGTabBar
✅ **Onboarding Flow**: Same steps (tier selection → profile form)
✅ **Form Fields Match**: Profile forms should have same fields as iOS

### Key Differences to Account For

| Aspect | iOS | Web |
|--------|-----|-----|
| **Navigation** | Native SwiftUI navigation | Next.js routing |
| **State Management** | @Published (Combine) | React Context + useState |
| **Image Handling** | Native image caching | next/image optimization |
| **Auth Storage** | Keychain (secure) | localStorage (or httpOnly cookies for production) |
| **Media Upload** | Native file picker | HTML input or drag-drop |

### Security Considerations

1. **Never store tokens in localStorage in production** - Use httpOnly cookies
2. **Implement CSRF protection** for cookie-based auth
3. **Add rate limiting** to auth endpoints
4. **Validate all user input** on client and server
5. **Sanitize HTML** in user-generated content (threads, comments)
6. **Use HTTPS only** in production
7. **Implement Content Security Policy** headers

### Performance Tips

1. **Use Next.js Image component** for automatic optimization
2. **Implement infinite scroll** for property/community feeds
3. **Cache API responses** with React Query or SWR
4. **Use route-based code splitting** (automatic with Next.js)
5. **Lazy load Instagram-style explore grid** (only load visible images)
6. **Debounce search inputs** to reduce API calls
7. **Use optimistic updates** for save/follow actions

---

## Conclusion

This documentation provides a complete blueprint for building the Artitec web UI to match the iOS app's feature set and user experience. Follow the implementation phases sequentially, ensuring each phase is complete and tested before moving to the next.

**Questions or Issues?**
Refer to the iOS app codebase at `/Users/adeniyi_family_executor/Documents/Development/Artitec-iOS-UI` for reference implementations.

**Last Updated**: December 12, 2025
**Maintained By**: Development Team
**Version**: 1.0.0
