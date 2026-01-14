// ============================================================================
// User & Auth Types
// ============================================================================

export type UserRole = 'buyer' | 'builder' | 'community' | 'community_admin' | 'sales_rep' | 'admin' | 'corporate_management';

export interface User {
  id: string;
  public_id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  name?: string; // Full name (computed or from API)
  role: UserRole;
  onboardingCompleted: boolean;
  phoneNumber?: string;
  phone?: string; // Alias for phoneNumber
  isEmailVerified?: boolean;
  planTier?: string;
  avatar?: string; // Profile picture URL
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type?: string;
}

// API Response Types (from backend)
export interface APIUserResponse {
  public_id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  phone_e164?: string;
  role: {
    key: string;
    name: string;
  };
  is_email_verified: boolean;
  onboarding_completed: boolean;
  plan_tier: string;
  created_at?: string;
  updated_at?: string;
}

export interface APILoginResponse {
  user: APIUserResponse;
  access_token: string;
  refresh_token: string;
  requires_email_verification: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  phone_e164?: string;
  confirm_password?: string;
  role?: UserRole;
}

// ============================================================================
// Buyer Types
// ============================================================================

export interface BuyerProfile {
  id: string;
  userId: string;
  displayName?: string;
  bio?: string;
  location?: string;
  avatar?: string;
  phoneNumber?: string;
  budget?: number;
  preApproved: boolean;
  followersCount?: number;
  followingCount?: number;
  savedPropertiesCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface BuyerPreferences {
  budgetMin?: number;
  budgetMax?: number;
  bedrooms?: number;
  bathrooms?: number;
  squareFeet?: number;
  homeTypes?: string[];
  locations?: string[];
  amenities?: string[];
}

export interface BuyerDocument {
  id: string;
  buyerId: string;
  type: 'pre_approval' | 'id' | 'proof_of_funds' | 'other';
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
}

export interface TourRequest {
  id: string;
  buyerId: string;
  propertyId: string;
  requestedDate: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

// ============================================================================
// Builder Types
// ============================================================================

export interface BuilderProfile {
  id: string;
  userId: string;
  companyName: string;
  displayName?: string;
  bio?: string;
  logo?: string;
  profileImage?: string; // Alias for logo
  website?: string;
  phoneNumber?: string;
  email?: string;
  specialties?: string[];
  yearsInBusiness?: number;
  rating?: number;
  reviewCount?: number;
  propertyCount?: number; // Number of properties
  followersCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface BuilderCommunity {
  id: string;
  builderId: string;
  communityId: string;
  community?: CommunityProfile;
  role?: string;
}

// ============================================================================
// Community Types
// ============================================================================

export interface CommunityProfile {
  id: string;
  publicId: string;
  name: string;
  description?: string;
  location?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  latitude?: number;
  longitude?: number;
  coverImage?: string;
  introVideo?: string;
  priceRangeMin?: number;
  priceRangeMax?: number;
  totalHomes?: number;
  availableHomes?: number;
  hoaFeeMonthly?: number;
  hoaFeeYearly?: number;
  rating?: number;
  followersCount?: number;
  establishedYear?: number;
  createdAt?: string;
  updatedAt?: string;
}

// Alias for compatibility
export type Community = CommunityProfile;

export interface CommunityAmenity {
  id: string;
  communityId: string;
  name: string;
  description?: string;
  category?: string;
  icon?: string;
  images?: string[];
}

export interface CommunityEvent {
  id: string;
  communityId: string;
  title: string;
  description?: string;
  eventDate: string;
  location?: string;
  image?: string;
  rsvpRequired: boolean;
  maxAttendees?: number;
  attendeeCount?: number;
  createdAt: string;
}

export interface CommunityThread {
  id: string;
  communityId: string;
  authorId: string;
  title: string;
  content: string;
  category?: string;
  isPinned: boolean;
  isLocked: boolean;
  viewCount: number;
  commentCount: number;
  reactionCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ThreadComment {
  id: string;
  threadId: string;
  authorId: string;
  content: string;
  reactionCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SchoolInfo {
  id: string;
  communityId: string;
  name: string;
  type: 'elementary' | 'middle' | 'high';
  rating?: number;
  distance?: number;
  address?: string;
}

// ============================================================================
// Property Types
// ============================================================================

export interface Property {
  id: string;
  builderId?: string;
  builderName?: string; // Name of the builder
  communityId?: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  latitude?: number;
  longitude?: number;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  lotSize?: number;
  yearBuilt?: number;
  propertyType: 'single_family' | 'townhouse' | 'condo' | 'multi_family' | 'land';
  status: 'available' | 'pending' | 'sold' | 'coming_soon';
  title?: string; // Property title/name
  description?: string;
  features?: string[];
  images?: string[];
  mainImage?: string;
  virtualTourUrl?: string;
  moveInDate?: string;
  isModelHome: boolean;
  createdAt: string;
  updatedAt: string;
}

// ============================================================================
// Social/Feed Types
// ============================================================================

export interface Post {
  id: string;
  authorId: string;
  authorType: 'buyer' | 'builder' | 'community';
  content?: string;
  images?: string[];
  likeCount: number;
  commentCount: number;
  saveCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Story {
  id: string;
  authorId: string;
  authorType: 'buyer' | 'builder' | 'community';
  imageUrl: string;
  videoUrl?: string;
  duration?: number;
  viewCount: number;
  isViewed?: boolean;
  expiresAt: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  likeCount: number;
  isLiked?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'follow' | 'message' | 'tour_confirmed' | 'other';
  title: string;
  message: string;
  isRead: boolean;
  relatedEntityType?: string;
  relatedEntityId?: string;
  createdAt: string;
}

// ============================================================================
// Media Types
// ============================================================================

export interface Media {
  id: string;
  entityType: string;
  entityId: string;
  entityField?: string;
  fileType: 'image' | 'video' | 'document';
  fileName: string;
  fileUrl: string;
  thumbnailUrl?: string;
  fileSize?: number;
  mimeType?: string;
  width?: number;
  height?: number;
  duration?: number;
  displayOrder?: number;
  caption?: string;
  uploadedBy?: string;
  createdAt: string;
}

// ============================================================================
// Generic API Response Types
// ============================================================================

export interface APIResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface PaginationParams {
  page?: number;
  per_page?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface APIError {
  code: string;
  message: string;
  errors?: any[];
}

// ============================================================================
// Search & Filter Types
// ============================================================================

export interface PropertySearchParams extends PaginationParams {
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
  property_type?: string[];
  listing_status?: string[];

  // Features
  has_pool?: boolean;
  model_home?: boolean;
  quick_move_in?: boolean;

  // Associations
  builder_id?: number;
  community_id?: number;
}

export interface CommunitySearchParams extends PaginationParams {
  city?: string;
  state?: string;
  price_min?: number;
  price_max?: number;
  is_master_planned?: boolean;
  has_amenities?: string[];
}
