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

export interface SyncOptions {
  force_refresh?: boolean;
  media_only?: boolean;
  dry_run?: boolean;
  limit?: number;
}

export interface SyncResponse {
  job_id: string;
  run_id: string;
  sync_type: 'state' | 'city' | 'community' | 'full';
  sync_level: 'state' | 'city' | 'community';
  state_slug?: string;
  city_name?: string;
  community_url?: string;
  total_communities: number;
  status: string;
  estimated_duration_minutes?: number;
  message: string;
}

export interface SyncProgress {
  run_id: string;
  sync_type: string;
  status: 'in_progress' | 'completed' | 'completed_with_errors';
  total_processed: number;
  new_communities: number;
  updated_communities: number;
  unchanged_communities: number;
  failed_communities: number;
  total_changes: number;
  started_at: string;
  completed_at?: string;
  duration_seconds?: number;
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

export interface RecentCommunity {
  name: string;
  city: string | null;
  metro_area: string | null;
  state: string;
  created_at: string | null;
  updated_at: string | null;
}

export interface LogEntry {
  timestamp: string;
  level: string;
  logger: string;
  message: string;
}

export interface SyncLogs {
  run_id: string;
  logs: LogEntry[];
  total: number;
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
    this.baseUrl = `/admin/scrapers/${builderName}`;
  }

  /**
   * Get the complete builder hierarchy (States → Cities → Communities)
   * with sync metadata
   */
  async getHierarchy(stateSlug?: string): Promise<HierarchyData> {
    const url = stateSlug
      ? `${this.baseUrl}/hierarchy?state_slug=${stateSlug}`
      : `${this.baseUrl}/hierarchy`;

    const response = await apiClient.get<HierarchyData>(url);
    return response;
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
    return response;
  }

  /**
   * Sync all Perry Homes communities across all states (Texas and Florida)
   */
  async syncAll(options?: SyncOptions): Promise<SyncResponse> {
    const response = await apiClient.post<SyncResponse>(
      `${this.baseUrl}/sync/all`,
      {
        force_update: options?.force_update || false,
        compare_changes: options?.compare_changes || true
      }
    );
    return response;
  }

  /**
   * Sync all communities in a specific state
   */
  async syncState(stateSlug: string, options?: SyncOptions): Promise<SyncResponse> {
    const response = await apiClient.post<SyncResponse>(
      `${this.baseUrl}/sync/state/${stateSlug}`,
      { options: options || {} }
    );
    return response;
  }

  /**
   * Sync all communities in a specific city
   */
  async syncCity(stateSlug: string, cityName: string, options?: SyncOptions): Promise<SyncResponse> {
    const response = await apiClient.post<SyncResponse>(
      `${this.baseUrl}/sync/city/${stateSlug}/${cityName}`,
      { options: options || {} }
    );
    return response;
  }

  /**
   * Sync a single community by URL
   */
  async syncCommunity(communityUrl: string, options?: SyncOptions): Promise<SyncResponse> {
    const response = await apiClient.post<SyncResponse>(
      `${this.baseUrl}/sync/community`,
      { community_url: communityUrl, options: options || {} }
    );
    return response;
  }

  /**
   * Get status of a running or completed sync run
   */
  async getSyncStatus(runId: string): Promise<SyncProgress> {
    const response = await apiClient.get<SyncProgress>(
      `${this.baseUrl}/sync/status/${runId}`
    );
    return response;
  }

  /**
   * @deprecated Use getSyncStatus instead
   */
  async getSyncProgress(syncRunId: string): Promise<SyncProgress> {
    return this.getSyncStatus(syncRunId);
  }

  /**
   * Get all sync runs
   */
  async getSyncRuns(limit: number = 20): Promise<SyncProgress[]> {
    const response = await apiClient.get<SyncProgress[]>(
      `${this.baseUrl}/sync-runs?limit=${limit}`
    );
    return response;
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
   * Get recently scraped/updated communities for live activity feed
   */
  async getRecentCommunities(limit: number = 20): Promise<RecentCommunity[]> {
    const response = await apiClient.get<RecentCommunity[]>(
      `${this.baseUrl}/recent-communities?limit=${limit}`
    );
    return response;
  }

  /**
   * Get terminal logs for a specific sync run
   */
  async getSyncLogs(runId: string, limit?: number): Promise<SyncLogs> {
    const url = limit
      ? `${this.baseUrl}/sync/logs/${runId}?limit=${limit}`
      : `${this.baseUrl}/sync/logs/${runId}`;

    const response = await apiClient.get<SyncLogs>(url);
    return response;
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
   * Stop a running sync run
   */
  async stopSyncRun(runId: string): Promise<{ success: boolean; message: string; run_id: string }> {
    const response = await apiClient.post<{ success: boolean; message: string; run_id: string }>(
      `${this.baseUrl}/sync/stop/${runId}`
    );
    return response;
  }

  /**
   * Delete a sync run and its associated logs and results
   */
  async deleteSyncRun(runId: string): Promise<{ success: boolean; message: string; run_id: string }> {
    const response = await apiClient.delete<{ success: boolean; message: string; run_id: string }>(
      `${this.baseUrl}/sync/${runId}`
    );
    return response;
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
