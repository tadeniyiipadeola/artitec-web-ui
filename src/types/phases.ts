// src/types/phases.ts

/**
 * Phase and Lot Management Types
 * Used for community development phase tracking and lot inventory
 */

// Coordinate for polygon boundaries
export interface Coordinate {
  x: number;
  y: number;
}

export interface Lot {
  // Identifiers
  id?: number;
  number: number;
  lotNumber: string; // String lot number for display (e.g., "101", "A-5")
  phase_id?: number;

  // Geometry
  boundaryCoordinates?: Coordinate[];

  // Builder Info
  builder: string;
  builder_id?: number;
  model?: string;

  // Status
  status: LotStatus;

  // Pricing
  price: string;
  price_numeric?: number; // For sorting/calculations

  // Property Details
  sqft?: number;
  bedrooms?: number;
  bathrooms?: number;
  stories?: number;
  garageSpaces?: number;

  // Dates
  moveInDate?: string;
  reservedDate?: string;
  soldDate?: string;

  // Additional Info
  notes?: string;

  // Timestamps
  created_at?: string;
  updated_at?: string;
}

export interface Phase {
  // Identifiers
  id: string | number;
  community_id?: number;

  // Basic Info
  name: string;
  description?: string;

  // Inventory Stats (computed)
  available: number;
  reserved?: number;
  sold?: number;
  totalLots?: number;
  total_lots?: number; // Backend snake_case version

  // Lots
  lots: Lot[];

  // Site Plan
  sitePlanImage?: string;
  sitePlanImageUrl?: string; // Cloud storage URL (camelCase)
  site_plan_image_url?: string; // Cloud storage URL (snake_case from backend)
  image_width?: number;
  image_height?: number;

  // Status
  status?: PhaseStatus;

  // Dates
  startDate?: string;
  targetCompletionDate?: string;
  actualCompletionDate?: string;

  // Timestamps
  created_at?: string;
  updated_at?: string;
}

export type LotStatus =
  | 'available'
  | 'reserved'
  | 'sold'
  | 'unavailable'
  | 'on_hold';

export type PhaseStatus =
  | 'planning'
  | 'active'
  | 'completed'
  | 'on_hold';

export type ViewMode = 'table' | 'siteplan';
export type FilterStatus = 'all' | LotStatus;
export type SortBy = 'number' | 'price' | 'sqft';

// API Request/Response Types
export interface CreatePhaseRequest {
  name: string;
  description?: string;
  community_id: number;
  sitePlanImage?: File;
  status?: PhaseStatus;
  startDate?: string;
  targetCompletionDate?: string;
}

export interface UpdatePhaseRequest {
  name?: string;
  description?: string;
  sitePlanImage?: File;
  status?: PhaseStatus;
  startDate?: string;
  targetCompletionDate?: string;
  actualCompletionDate?: string;
}

export interface CreateLotRequest {
  number: number;
  phase_id: number;
  builder: string;
  builder_id?: number;
  model?: string;
  status: LotStatus;
  price: string;
  sqft?: number;
  bedrooms?: number;
  bathrooms?: number;
  stories?: number;
  garageSpaces?: number;
  moveInDate?: string;
  notes?: string;
}

export interface UpdateLotRequest {
  builder?: string;
  builder_id?: number;
  model?: string;
  status?: LotStatus;
  price?: string;
  sqft?: number;
  bedrooms?: number;
  bathrooms?: number;
  stories?: number;
  garageSpaces?: number;
  moveInDate?: string;
  notes?: string;
}

export interface UpdateLotStatusRequest {
  status: LotStatus;
}

// API Response Types
export interface PhaseResponse {
  data: Phase;
  message?: string;
}

export interface PhasesResponse {
  data: Phase[];
  total?: number;
  message?: string;
}

export interface LotResponse {
  data: Lot;
  message?: string;
}

export interface LotsResponse {
  data: Lot[];
  total?: number;
  message?: string;
}

// Form State Types
export interface PhaseFormData {
  name: string;
  description?: string;
  sitePlanImage?: File | null;
  sitePlanImagePreview?: string;
  status?: PhaseStatus;
  startDate?: string;
  targetCompletionDate?: string;
}

export interface LotFormData {
  number?: number;
  builder: string;
  model?: string;
  status: LotStatus;
  price: string;
  sqft?: number;
  bedrooms?: number;
  bathrooms?: number;
  stories?: number;
  garageSpaces?: number;
  moveInDate?: string;
  notes?: string;
}

// Lot History Type
export interface LotHistory {
  id: number;
  lot_id: number;
  old_status?: LotStatus;
  new_status: LotStatus;
  changed_by?: string;
  change_reason?: string;
  changed_at: string;
}

// Validation Error Type
export interface ValidationError {
  field: string;
  message: string;
}
