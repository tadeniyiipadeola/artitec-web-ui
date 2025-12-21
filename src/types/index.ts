// src/types/index.ts
// Central export file for all TypeScript types

// User Types
export type { User, Role, UserRole } from './user';

// Buyer Types
export type {
  BuyerProfile,
  Timeline,
  FinancingStatus,
  BuyerPreferences,
  BuyerTour,
  TourStatus,
  BuyerDocument,
  DocumentType,
} from './buyer';

// Builder Types
export type {
  BuilderProfile,
  BuilderSpecialty,
  BuilderCredential,
  BuilderAward,
  BuilderHomePlan,
} from './builder';

// Community Types
export type {
  Community,
  DevelopmentStage,
  CommunityAmenity,
  AmenityCategory,
  CommunityEvent,
  CommunityThread,
  CommunityComment,
} from './community';

// Property Types
export type {
  Property,
  PropertyType,
  ListingStatus,
  LotBacking,
  ConstructionStage,
  PoolType,
  PropertyMedia,
  MediaType,
} from './property';

// Phase & Lot Types
export type {
  Lot,
  Phase,
  LotStatus,
  PhaseStatus,
  ViewMode,
  FilterStatus,
  SortBy,
  CreatePhaseRequest,
  UpdatePhaseRequest,
  CreateLotRequest,
  UpdateLotRequest,
  UpdateLotStatusRequest,
  PhaseResponse,
  PhasesResponse,
  LotResponse,
  LotsResponse,
  PhaseFormData,
  LotFormData,
  ValidationError,
} from './phases';

// Sales Rep Types
export type {
  SalesRepProfile,
  EmployerType,
  Lead,
  LeadStatus,
  LeadSource,
  InterestLevel,
  Assignment,
} from './salesrep';

// Admin Types
export type { AdminStats, AuditLog } from './admin';

// API Types (from existing api.ts)
export type {
  LoginCredentials,
  RegisterData,
  AuthTokens,
  APIResponse,
  PaginatedResponse,
  PaginationParams,
  PropertySearchParams,
  CommunitySearchParams,
  APIError,
  // Additional existing types
  APIUserResponse,
  APILoginResponse,
  BuyerProfile as APIBuyerProfile,
  BuyerPreferences as APIBuyerPreferences,
  BuyerDocument as APIBuyerDocument,
  TourRequest,
  BuilderProfile as APIBuilderProfile,
  BuilderCommunity,
  CommunityProfile,
  Community as APICommunity,
  CommunityAmenity as APICommunityAmenity,
  CommunityEvent as APICommunityEvent,
  CommunityThread as APICommunityThread,
  ThreadComment,
  SchoolInfo,
  Property as APIProperty,
  Post,
  Story,
  Comment,
  Notification,
  Media,
} from './api';
