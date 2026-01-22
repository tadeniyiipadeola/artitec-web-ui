/**
 * Phase and Lot API Service
 * Handles all API calls to the backend for phase and lot management
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/v1';

// ========== TYPES ==========

export interface Coordinate {
  x: number;
  y: number;
}

export interface LotBackend {
  id: number;
  phase_id: number;
  community_id: string;
  lot_number: string;
  status: 'available' | 'reserved' | 'sold' | 'unavailable' | 'on_hold';
  boundary_coordinates?: Array<{ x: number; y: number }>;
  square_footage?: number;
  price?: string;
  bedrooms?: number;
  bathrooms?: string;
  stories?: number;
  garage_spaces?: number;
  model?: string;
  notes?: string;
  reserved_by?: string;
  reserved_at?: string;
  sold_to?: string;
  sold_at?: string;
  move_in_date?: string;
  detection_method?: string;
  detection_confidence?: string;
  created_at: string;
  updated_at: string;
}

export interface PhaseBackend {
  id: number;
  community_id: string;
  name: string;
  description?: string;
  status: string;
  start_date?: string;
  target_completion_date?: string;
  actual_completion_date?: string;
  total_lots: number;
  site_plan_image_url?: string;
  map_url?: string;
  image_width?: number;
  image_height?: number;
  created_at: string;
  updated_at: string;
  lot_records?: LotBackend[];
}

export interface PhaseCreate {
  name: string;
  description?: string;
  status?: 'planning' | 'active' | 'completed' | 'on_hold';
  start_date?: string;
  target_completion_date?: string;
}

export interface PhaseUpdate {
  name?: string;
  description?: string;
  status?: 'planning' | 'active' | 'completed' | 'on_hold';
  start_date?: string;
  target_completion_date?: string;
  actual_completion_date?: string;
}

export interface LotCreate {
  phase_id: number;
  community_id: string;
  lot_number: string;
  status?: 'available' | 'reserved' | 'sold' | 'unavailable' | 'on_hold';
  boundary_coordinates?: Coordinate[];
  square_footage?: number;
  price?: string;
  bedrooms?: number;
  bathrooms?: string;
  stories?: number;
  garage_spaces?: number;
  model?: string;
  notes?: string;
  move_in_date?: string;
  detection_method?: 'manual' | 'yolo' | 'line_detection';
  detection_confidence?: string;
  builder_id?: string;
}

export interface LotUpdate {
  lot_number?: string;
  status?: 'available' | 'reserved' | 'sold' | 'unavailable' | 'on_hold';
  boundary_coordinates?: Coordinate[];
  square_footage?: number;
  price?: string;
  bedrooms?: number;
  bathrooms?: string;
  stories?: number;
  garage_spaces?: number;
  model?: string;
  notes?: string;
  move_in_date?: string;
  builder_id?: string;
}

export interface PhaseMapUploadResponse {
  phase_id: number;
  site_plan_image_url: string;
  image_width: number;
  image_height: number;
  file_type: string;
  message: string;
}

// ========== API FUNCTIONS ==========

/**
 * Get all phases for a community
 */
export async function getPhases(communityId: string): Promise<PhaseBackend[]> {
  const response = await fetch(`${API_BASE_URL}/communities/${communityId}/phases`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch phases: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get a single phase with lots
 */
export async function getPhase(communityId: string, phaseId: number, includeLots = true): Promise<PhaseBackend> {
  const response = await fetch(
    `${API_BASE_URL}/communities/${communityId}/phases/${phaseId}?include_lots=${includeLots}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch phase: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Create a new phase
 */
export async function createPhase(communityId: string, phase: PhaseCreate): Promise<PhaseBackend> {
  const response = await fetch(`${API_BASE_URL}/communities/${communityId}/phases`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...phase,
      community_id: communityId,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(error.detail || `Failed to create phase: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Update a phase
 */
export async function updatePhase(
  communityId: string,
  phaseId: number,
  updates: PhaseUpdate
): Promise<PhaseBackend> {
  const response = await fetch(`${API_BASE_URL}/communities/${communityId}/phases/${phaseId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(error.detail || `Failed to update phase: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Delete a phase
 */
export async function deletePhase(communityId: string, phaseId: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/communities/${communityId}/phases/${phaseId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Failed to delete phase: ${response.statusText}`);
  }
}

/**
 * Upload a phase map image
 */
export async function uploadPhaseMap(
  communityId: string,
  phaseId: number,
  file: File
): Promise<PhaseMapUploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(
    `${API_BASE_URL}/communities/${communityId}/phases/${phaseId}/upload-map`,
    {
      method: 'POST',
      body: formData,
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(error.detail || `Failed to upload phase map: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get all lots for a phase
 */
export async function getLots(communityId: string, phaseId: number): Promise<{ items: LotBackend[]; total: number; statistics: any }> {
  const response = await fetch(`${API_BASE_URL}/communities/${communityId}/phases/${phaseId}/lots`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch lots: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Create a new lot
 */
export async function createLot(communityId: string, phaseId: number, lot: LotCreate): Promise<LotBackend> {
  const response = await fetch(`${API_BASE_URL}/communities/${communityId}/phases/${phaseId}/lots`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...lot,
      phase_id: phaseId,
      community_id: communityId,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(error.detail || `Failed to create lot: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Update a lot
 */
export async function updateLot(
  communityId: string,
  phaseId: number,
  lotId: number,
  updates: LotUpdate
): Promise<LotBackend> {
  const response = await fetch(
    `${API_BASE_URL}/communities/${communityId}/phases/${phaseId}/lots/${lotId}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(error.detail || `Failed to update lot: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Delete a lot
 */
export async function deleteLot(communityId: string, phaseId: number, lotId: number): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/communities/${communityId}/phases/${phaseId}/lots/${lotId}`,
    {
      method: 'DELETE',
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to delete lot: ${response.statusText}`);
  }
}
