import { apiClient } from './client';
import {
  Phase,
  Lot,
  LotHistory,
  CreatePhaseRequest,
  UpdatePhaseRequest,
  CreateLotRequest,
  UpdateLotRequest,
  UpdateLotStatusRequest,
  FilterStatus,
} from '@/types/phases';

/**
 * Phase Management Service
 * Handles all API calls for phase and lot management
 */
class PhasesService {
  // ========== PHASE OPERATIONS ==========

  /**
   * Get all phases for a community
   */
  async getPhases(communityId: string | number): Promise<Phase[]> {
    return await apiClient.get<Phase[]>(`/communities/${communityId}/phases`);
  }

  /**
   * Get a single phase by ID
   */
  async getPhase(communityId: string | number, phaseId: string | number): Promise<Phase> {
    return await apiClient.get<Phase>(`/communities/${communityId}/phases/${phaseId}`);
  }

  /**
   * Create a new phase
   * Note: To upload a site plan image, create the phase first, then use uploadPhaseMap()
   */
  async createPhase(communityId: string | number, data: CreatePhaseRequest): Promise<Phase> {
    // Extract only the phase data (no file upload)
    const { sitePlanImage, ...phaseData } = data;

    // Create phase with JSON only (backend doesn't accept files in this endpoint)
    return await apiClient.post<Phase>(
      `/communities/${communityId}/phases`,
      phaseData
    );
  }

  /**
   * Update a phase
   * Note: To upload a site plan image, use uploadPhaseMap() instead
   */
  async updatePhase(
    communityId: string | number,
    phaseId: string | number,
    data: UpdatePhaseRequest
  ): Promise<Phase> {
    // Extract only the phase data (no file upload)
    const { sitePlanImage, ...phaseData } = data;

    // Update phase with JSON only (backend doesn't accept files in this endpoint)
    return await apiClient.put<Phase>(
      `/communities/${communityId}/phases/${phaseId}`,
      phaseData
    );
  }

  /**
   * Delete a phase
   */
  async deletePhase(communityId: string | number, phaseId: string | number): Promise<void> {
    await apiClient.delete(`/communities/${communityId}/phases/${phaseId}`);
  }

  /**
   * Upload or update site plan image for a phase
   */
  async uploadSitePlan(
    communityId: string | number,
    phaseId: string | number,
    file: File
  ): Promise<{ sitePlanImageUrl: string }> {
    const formData = new FormData();
    formData.append('sitePlanImage', file);

    return await apiClient.post<{ sitePlanImageUrl: string }>(
      `/communities/${communityId}/phases/${phaseId}/site-plan`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  }

  // ========== LOT OPERATIONS ==========

  /**
   * Get all lots for a phase
   */
  async getLots(communityId: string | number, phaseId: string | number): Promise<Lot[]> {
    const response = await apiClient.get<{ items: Lot[]; total: number; statistics: any }>(
      `/communities/${communityId}/phases/${phaseId}/lots`
    );
    return response.items;
  }

  /**
   * Get lots with filtering
   */
  async getFilteredLots(
    communityId: string | number,
    phaseId: string | number,
    filters?: {
      status?: FilterStatus;
      builder?: string;
      minPrice?: number;
      maxPrice?: number;
      minSqft?: number;
      maxSqft?: number;
    }
  ): Promise<Lot[]> {
    const params = new URLSearchParams();

    if (filters?.status && filters.status !== 'all') {
      params.append('status', filters.status);
    }
    if (filters?.builder) params.append('builder', filters.builder);
    if (filters?.minPrice) params.append('min_price', filters.minPrice.toString());
    if (filters?.maxPrice) params.append('max_price', filters.maxPrice.toString());
    if (filters?.minSqft) params.append('min_sqft', filters.minSqft.toString());
    if (filters?.maxSqft) params.append('max_sqft', filters.maxSqft.toString());

    const queryString = params.toString();
    const url = queryString
      ? `/communities/${communityId}/phases/${phaseId}/lots?${queryString}`
      : `/communities/${communityId}/phases/${phaseId}/lots`;

    return await apiClient.get<Lot[]>(url);
  }

  /**
   * Get a single lot
   */
  async getLot(
    communityId: string | number,
    phaseId: string | number,
    lotNumber: number
  ): Promise<Lot> {
    return await apiClient.get<Lot>(
      `/communities/${communityId}/phases/${phaseId}/lots/${lotNumber}`
    );
  }

  /**
   * Create a new lot
   */
  async createLot(
    communityId: string | number,
    phaseId: string | number,
    data: CreateLotRequest
  ): Promise<Lot> {
    return await apiClient.post<Lot>(
      `/communities/${communityId}/phases/${phaseId}/lots`,
      data
    );
  }

  /**
   * Update a lot
   */
  async updateLot(
    communityId: string | number,
    phaseId: string | number,
    lotNumber: number,
    data: UpdateLotRequest
  ): Promise<Lot> {
    return await apiClient.put<Lot>(
      `/communities/${communityId}/phases/${phaseId}/lots/${lotNumber}`,
      data
    );
  }

  /**
   * Update lot status only
   */
  async updateLotStatus(
    communityId: string | number,
    phaseId: string | number,
    lotNumber: number,
    data: UpdateLotStatusRequest
  ): Promise<Lot> {
    return await apiClient.patch<Lot>(
      `/communities/${communityId}/phases/${phaseId}/lots/${lotNumber}/status`,
      data
    );
  }

  /**
   * Delete a lot
   */
  async deleteLot(
    communityId: string | number,
    phaseId: string | number,
    lotNumber: number
  ): Promise<void> {
    await apiClient.delete(
      `/communities/${communityId}/phases/${phaseId}/lots/${lotNumber}`
    );
  }

  /**
   * Bulk create lots
   */
  async bulkCreateLots(
    communityId: string | number,
    phaseId: string | number,
    lots: CreateLotRequest[]
  ): Promise<Lot[]> {
    return await apiClient.post<Lot[]>(
      `/communities/${communityId}/phases/${phaseId}/lots/bulk`,
      { lots }
    );
  }

  /**
   * Bulk update lot statuses
   */
  async bulkUpdateLotStatus(
    communityId: string | number,
    phaseId: string | number,
    updates: { lotNumber: number; status: string }[]
  ): Promise<Lot[]> {
    return await apiClient.patch<Lot[]>(
      `/communities/${communityId}/phases/${phaseId}/lots/bulk-status`,
      { updates }
    );
  }

  // ========== UTILITY OPERATIONS ==========

  /**
   * Get phase statistics
   */
  async getPhaseStats(communityId: string | number, phaseId: string | number): Promise<{
    totalLots: number;
    available: number;
    reserved: number;
    sold: number;
    unavailable: number;
    averagePrice: number;
    totalRevenue: number;
  }> {
    return apiClient.get(
      `/communities/${communityId}/phases/${phaseId}/stats`
    );
  }

  /**
   * Get all builders in a phase
   */
  async getPhaseBuilders(communityId: string | number, phaseId: string | number): Promise<string[]> {
    return await apiClient.get<string[]>(
      `/communities/${communityId}/phases/${phaseId}/builders`
    );
  }

  // ========== PHASE MAP UPLOAD & DETECTION ==========

  /**
   * Upload phase map image
   */
  async uploadPhaseMap(
    communityId: string | number,
    phaseId: string | number,
    file: File
  ): Promise<{
    phase_id: number;
    site_plan_image_url: string;
    image_width: number;
    image_height: number;
    file_type: string;
    message: string;
  }> {
    const formData = new FormData();
    formData.append('file', file);

    return await apiClient.post(
      `/communities/${communityId}/phases/${phaseId}/upload-map`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  }

  /**
   * Auto-detect lots from phase map using AI
   */
  async autoDetectLots(
    communityId: string | number,
    phaseId: string | number,
    params: {
      detection_method?: 'yolo' | 'line_detection';
      min_confidence?: number;
      auto_save?: boolean;
    } = {}
  ): Promise<{
    phase_id: number;
    detection_method: string;
    detected_count: number;
    lots: Lot[];
    average_confidence?: number;
    message: string;
  }> {
    return await apiClient.post(
      `/communities/${communityId}/phases/${phaseId}/detect-lots`,
      {
        phase_id: phaseId,
        detection_method: params.detection_method || 'yolo',
        min_confidence: params.min_confidence || 0.7,
        auto_save: params.auto_save !== undefined ? params.auto_save : false,
      }
    );
  }

  /**
   * Update lot boundary coordinates
   */
  async updateLotBoundary(
    communityId: string | number,
    phaseId: string | number,
    lotId: number,
    boundaryCoordinates: Array<{ x: number; y: number }>
  ): Promise<Lot> {
    return await apiClient.put<Lot>(
      `/communities/${communityId}/phases/${phaseId}/lots/${lotId}`,
      {
        boundary_coordinates: boundaryCoordinates,
      }
    );
  }

  // ========== LOT HISTORY ==========

  /**
   * Get status change history for a lot
   */
  async getLotHistory(
    communityId: string | number,
    phaseId: string | number,
    lotId: number
  ): Promise<LotHistory[]> {
    return await apiClient.get<LotHistory[]>(
      `/communities/${communityId}/phases/${phaseId}/lots/${lotId}/history`
    );
  }
}

export const phasesService = new PhasesService();
