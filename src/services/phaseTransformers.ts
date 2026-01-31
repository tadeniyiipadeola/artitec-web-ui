/**
 * Data Transformers for Phase and Lot Data
 * Converts between backend API format and frontend context format
 */

import type { PhaseBackend, LotBackend } from './phaseApi';
import type { Phase, Lot } from '../app/(all_pages)/dashboard/community/[id]/context/CommunityDataContext';

/**
 * Transform backend lot status to frontend status
 */
export function transformLotStatusToFrontend(backendStatus: string): Lot['status'] {
  // Backend: AVAILABLE, RESERVED, SOLD, ON_HOLD, UNAVAILABLE (uppercase)
  // Frontend: available, reserved, sold, hold (lowercase)
  const status = backendStatus.toUpperCase();
  switch (status) {
    case 'ON_HOLD':
    case 'UNAVAILABLE':
      return 'hold';
    case 'AVAILABLE':
      return 'available';
    case 'RESERVED':
      return 'reserved';
    case 'SOLD':
      return 'sold';
    default:
      return 'available';
  }
}

/**
 * Transform frontend lot status to backend status
 */
export function transformLotStatusToBackend(frontendStatus: Lot['status']): string {
  // Frontend: available, reserved, sold, hold (lowercase)
  // Backend API: AVAILABLE, RESERVED, SOLD, ON_HOLD (uppercase)
  switch (frontendStatus) {
    case 'hold':
      return 'ON_HOLD';
    case 'available':
      return 'AVAILABLE';
    case 'reserved':
      return 'RESERVED';
    case 'sold':
      return 'SOLD';
    default:
      return 'AVAILABLE';
  }
}

/**
 * Transform backend lot to frontend lot
 * Backend uses boundary_coordinates (polygon), frontend uses position (single x,y point)
 */
export function transformLotToFrontend(backendLot: LotBackend): Lot {
  // Calculate center position from boundary coordinates
  let position = { x: 0, y: 0 };

  if (backendLot.boundary_coordinates && backendLot.boundary_coordinates.length > 0) {
    // Calculate centroid of polygon
    const sumX = backendLot.boundary_coordinates.reduce((sum, coord) => sum + coord.x, 0);
    const sumY = backendLot.boundary_coordinates.reduce((sum, coord) => sum + coord.y, 0);
    position = {
      x: sumX / backendLot.boundary_coordinates.length,
      y: sumY / backendLot.boundary_coordinates.length
    };
  }

  return {
    id: String(backendLot.id),
    number: backendLot.lot_number,
    status: transformLotStatusToFrontend(backendLot.status),
    position,
    details: {
      price: backendLot.price,
      sqft: backendLot.square_footage?.toString(),
      bedrooms: backendLot.bedrooms?.toString(),
      bathrooms: backendLot.bathrooms,
    }
  };
}

/**
 * Transform frontend lot to backend lot creation format
 * Frontend uses position (single x,y), backend uses boundary_coordinates (polygon)
 */
export function transformLotToBackendCreate(
  frontendLot: Lot,
  phaseId: number,
  communityId: string
): {
  phase_id: number;
  community_id: string;
  lot_number: string;
  status: 'available' | 'sold' | 'reserved' | 'unavailable' | 'on_hold';
  boundary_coordinates: Array<{ x: number; y: number }>;
  square_footage?: number;
  price?: string;
  bedrooms?: number;
  bathrooms?: string;
} {
  // Create a small square polygon around the position point
  // This creates a 20x20 pixel square centered on the position
  const halfSize = 10;
  const boundary_coordinates = [
    { x: frontendLot.position.x - halfSize, y: frontendLot.position.y - halfSize },
    { x: frontendLot.position.x + halfSize, y: frontendLot.position.y - halfSize },
    { x: frontendLot.position.x + halfSize, y: frontendLot.position.y + halfSize },
    { x: frontendLot.position.x - halfSize, y: frontendLot.position.y + halfSize },
  ];

  return {
    phase_id: phaseId,
    community_id: communityId,
    lot_number: frontendLot.number,
    status: transformLotStatusToBackend(frontendLot.status),
    boundary_coordinates,
    square_footage: frontendLot.details?.sqft ? parseInt(frontendLot.details.sqft) : undefined,
    price: frontendLot.details?.price,
    bedrooms: frontendLot.details?.bedrooms ? parseInt(frontendLot.details.bedrooms) : undefined,
    bathrooms: frontendLot.details?.bathrooms,
  };
}

/**
 * Transform frontend lot to backend lot update format
 */
export function transformLotToBackendUpdate(frontendLot: Partial<Lot>): {
  lot_number?: string;
  status?: 'available' | 'sold' | 'reserved' | 'unavailable' | 'on_hold';
  boundary_coordinates?: Array<{ x: number; y: number }>;
  square_footage?: number;
  price?: string;
  bedrooms?: number;
  bathrooms?: string;
} {
  const update: any = {};

  if (frontendLot.number !== undefined) {
    update.lot_number = frontendLot.number;
  }

  if (frontendLot.status !== undefined) {
    update.status = transformLotStatusToBackend(frontendLot.status);
  }

  if (frontendLot.position !== undefined) {
    // Create polygon from position
    const halfSize = 10;
    update.boundary_coordinates = [
      { x: frontendLot.position.x - halfSize, y: frontendLot.position.y - halfSize },
      { x: frontendLot.position.x + halfSize, y: frontendLot.position.y - halfSize },
      { x: frontendLot.position.x + halfSize, y: frontendLot.position.y + halfSize },
      { x: frontendLot.position.x - halfSize, y: frontendLot.position.y + halfSize },
    ];
  }

  if (frontendLot.details?.sqft !== undefined) {
    update.square_footage = parseInt(frontendLot.details.sqft);
  }

  if (frontendLot.details?.price !== undefined) {
    update.price = frontendLot.details.price;
  }

  if (frontendLot.details?.bedrooms !== undefined) {
    update.bedrooms = parseInt(frontendLot.details.bedrooms);
  }

  if (frontendLot.details?.bathrooms !== undefined) {
    update.bathrooms = frontendLot.details.bathrooms;
  }

  return update;
}

/**
 * Calculate lot statistics from lot list
 */
export function calculateLotStats(lots: Lot[]): Phase['stats'] {
  return {
    total: lots.length,
    available: lots.filter(l => l.status === 'available').length,
    reserved: lots.filter(l => l.status === 'reserved').length,
    sold: lots.filter(l => l.status === 'sold').length,
  };
}

/**
 * Transform backend phase to frontend phase
 */
export function transformPhaseToFrontend(backendPhase: PhaseBackend): Phase {
  const lots = backendPhase.lot_records
    ? backendPhase.lot_records.map(transformLotToFrontend)
    : [];

  return {
    id: String(backendPhase.id),
    name: backendPhase.name,
    description: backendPhase.description || '',
    mapImage: backendPhase.site_plan_image_url || backendPhase.map_url || null,
    lots,
    stats: calculateLotStats(lots),
  };
}

/**
 * Transform frontend phase to backend phase creation format
 */
export function transformPhaseToBackendCreate(frontendPhase: Omit<Phase, 'id' | 'lots' | 'stats'>): {
  name: string;
  description?: string;
  status?: 'planning' | 'active' | 'completed' | 'on_hold';
} {
  return {
    name: frontendPhase.name,
    description: frontendPhase.description || undefined,
    status: 'planning', // Default status for new phases
  };
}
