// Generic service for builder scraper API interactions (Perry Homes, Lennar, Toll Brothers, etc.)
import { apiClient } from '../api/client';

export interface Community {
  name: string;
  url: string;
}

export interface City {
  name: string;
  communities: Community[];
}

export interface State {
  name: string;
  slug: string;
  cities: City[];
}

export interface HierarchyData {
  states: State[];
}

export interface SyncResponse {
  success: boolean;
  message: string;
  sync_run_id: string;
  estimated_duration?: number;
}

export interface SyncProgress {
  sync_run_id: string;
  status: 'running' | 'completed' | 'failed';
  total: number;
  processed: number;
  new: number;
  updated: number;
  unchanged: number;
  failed: number;
  current_community?: string;
  error_summary?: string;
}

export interface CommunityChange {
  field: string;
  old_value: string | null;
  new_value: string | null;
  change_type: 'created' | 'updated' | 'deleted';
  changed_at: string;
  sync_run_id: string;
}

export interface CommunityHistory {
  community_id: string;
  changes: CommunityChange[];
}

/**
 * Generic builder scraper service
 * Works with any builder: Perry Homes, Lennar, Toll Brothers, etc.
 */
class BuilderScraperService {
  private builderName: string;
  private baseUrl: string;

  constructor(builderName: string) {
    this.builderName = builderName;
    this.baseUrl = `/scrapers/${builderName}`;
  }

  /**
   * Get the complete builder hierarchy (States → Cities → Communities)
   */
  async getHierarchy(): Promise<HierarchyData> {
    const response = await apiClient.get<{ success: boolean; data: HierarchyData }>(
      `${this.baseUrl}/hierarchy`
    );
    return response.data;
  }

  /**
   * Get details for a specific state
   */
  async getState(stateSlug: string): Promise<State> {
    const response = await apiClient.get<{ success: boolean; data: State }>(
      `${this.baseUrl}/states/${stateSlug}`
    );
    return response.data;
  }

  /**
   * Get details for a specific city
   */
  async getCity(stateSlug: string, cityName: string): Promise<City> {
    const response = await apiClient.get<{ success: boolean; data: City }>(
      `${this.baseUrl}/states/${stateSlug}/cities/${cityName}`
    );
    return response.data;
  }

  /**
   * Sync all builder communities
   */
  async syncAll(): Promise<SyncResponse> {
    const response = await apiClient.post<SyncResponse>(
      `${this.baseUrl}/sync/all`
    );
    return response.data;
  }

  /**
   * Sync all communities in a specific state
   */
  async syncState(stateSlug: string): Promise<SyncResponse> {
    const response = await apiClient.post<SyncResponse>(
      `${this.baseUrl}/sync/state/${stateSlug}`
    );
    return response.data;
  }

  /**
   * Sync all communities in a specific city
   */
  async syncCity(stateSlug: string, cityName: string): Promise<SyncResponse> {
    const response = await apiClient.post<SyncResponse>(
      `${this.baseUrl}/sync/city/${stateSlug}/${cityName}`
    );
    return response.data;
  }

  /**
   * Sync a single community by ID
   */
  async syncCommunity(communityId: string): Promise<SyncResponse> {
    const response = await apiClient.post<SyncResponse>(
      `${this.baseUrl}/sync/community/${communityId}`
    );
    return response.data;
  }

  /**
   * Get progress of a running or completed sync run
   */
  async getSyncProgress(syncRunId: string): Promise<SyncProgress> {
    const response = await apiClient.get<{ success: boolean; data: SyncProgress }>(
      `${this.baseUrl}/sync-runs/${syncRunId}/progress`
    );
    return response.data;
  }

  /**
   * Get all sync runs
   */
  async getSyncRuns(limit: number = 20): Promise<SyncProgress[]> {
    const response = await apiClient.get<{ success: boolean; data: SyncProgress[] }>(
      `${this.baseUrl}/sync-runs?limit=${limit}`
    );
    return response.data;
  }

  /**
   * Get change history for a specific community
   */
  async getCommunityHistory(communityId: string): Promise<CommunityHistory> {
    const response = await apiClient.get<{ success: boolean; data: CommunityHistory }>(
      `${this.baseUrl}/communities/${communityId}/history`
    );
    return response.data;
  }

  /**
   * Get scraper statistics
   */
  async getStats(): Promise<{
    total_communities: number;
    total_sync_runs: number;
    last_sync_run: SyncProgress | null;
    success_rate: number;
  }> {
    const response = await apiClient.get<{
      success: boolean;
      data: {
        total_communities: number;
        total_sync_runs: number;
        last_sync_run: SyncProgress | null;
        success_rate: number;
      };
    }>(`${this.baseUrl}/stats`);
    return response.data;
  }

  /**
   * Get the builder name
   */
  getBuilderName(): string {
    return this.builderName;
  }
}

/**
 * Factory function to create a builder scraper service instance
 */
export function createBuilderScraperService(builderName: string): BuilderScraperService {
  return new BuilderScraperService(builderName);
}

// Export pre-configured instances for convenience
export const perryHomesScraperService = new BuilderScraperService('perry-homes');
export const lennarScraperService = new BuilderScraperService('lennar');
export const tollBrothersScraperService = new BuilderScraperService('toll-brothers');
