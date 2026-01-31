import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://100.94.199.71:8000/v1';

// API Response interfaces
export interface ApiChange {
  id: number;
  job_id: string;
  entity_type: string;
  entity_id: number | null;
  entity_name: string | null;
  parent_entity_type: string | null;
  parent_entity_id: number | null;
  associated_communities: any | null;
  property_bedrooms: number | null;
  property_bathrooms: number | null;
  entity_community_id: number | null;
  is_new_entity: boolean;
  field_name: string | null;
  old_value: string | null;
  new_value: string | null;
  change_type: string;
  change_category: 'new_entity' | 'status_update' | 'enrichment' | null;
  status: 'pending' | 'approved' | 'rejected' | 'applied';
  confidence: number;
  source_url: string | null;
  proposed_entity_data: Record<string, any> | null;
  scraped_media: any | null;
  reviewed_by: string | null;
  reviewed_by_name: string | null;
  reviewed_at: string | null;
  created_at: string;
}

export interface ChangesParams {
  page?: number;
  page_size?: number;
  status?: 'pending' | 'approved' | 'rejected' | 'applied' | 'all';
  job_id?: string;
  entity_type?: string;
}

// UI interfaces
export interface Change {
  id: string;
  jobId: string;
  jobName: string;
  type: 'New Property' | 'Price Update' | 'Status Change' | 'Image Update' | 'Field Update' | 'New Entity';
  confidence: number;
  entity: string;
  field: string;
  oldValue: string | null;
  newValue: string;
  timestamp: string;
  reviewed: boolean;
  entityType: string;
  changeType: string;
  changeCategory: 'new_entity' | 'status_update' | 'enrichment' | null;
  sourceUrl: string | null;
  apiChange: ApiChange; // Keep reference to original API data
}

class ChangesAPIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000, // 30 second timeout
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor for adding developer auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('dev_access_token') : null;
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for handling 401
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          if (typeof window !== 'undefined') {
            localStorage.removeItem('dev_access_token');
            localStorage.removeItem('dev_refresh_token');
            localStorage.removeItem('dev_user');
            window.location.href = '/developer-login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async getChanges(params: ChangesParams = {}): Promise<ApiChange[]> {
    const queryParams: Record<string, any> = {
      page: params.page || 1,
      page_size: params.page_size || 50,
    };

    // Add optional filters
    if (params.status && params.status !== 'all') {
      queryParams.status = params.status;
    }
    if (params.job_id) {
      queryParams.job_id = params.job_id;
    }
    if (params.entity_type) {
      queryParams.entity_type = params.entity_type;
    }

    const response = await this.client.get<ApiChange[]>('/admin/collection/changes', {
      params: queryParams,
    });

    return response.data;
  }

  async getChange(changeId: number): Promise<ApiChange> {
    const response = await this.client.get<ApiChange>(`/admin/collection/changes/${changeId}`);
    return response.data;
  }

  async approveChange(changeId: number): Promise<void> {
    console.log('[ChangesService] Approving change', changeId);
    await this.client.post(`/admin/collection/changes/${changeId}/review`, {
      action: 'approve',
      notes: null
    });
    console.log('[ChangesService] Change', changeId, 'approved successfully');
  }

  async rejectChange(changeId: number): Promise<void> {
    console.log('[ChangesService] Rejecting change', changeId);
    await this.client.post(`/admin/collection/changes/${changeId}/review`, {
      action: 'reject',
      notes: null
    });
    console.log('[ChangesService] Change', changeId, 'rejected successfully');
  }

  async bulkApprove(changeIds: number[]): Promise<void> {
    console.log('[ChangesService] Bulk approving', changeIds.length, 'changes');
    await this.client.post('/admin/collection/changes/review-bulk', {
      change_ids: changeIds,
      action: 'approve',
      notes: null
    });
    console.log('[ChangesService] Bulk approved', changeIds.length, 'changes successfully');
  }

  async bulkReject(changeIds: number[]): Promise<void> {
    console.log('[ChangesService] Bulk rejecting', changeIds.length, 'changes');
    await this.client.post('/admin/collection/changes/review-bulk', {
      change_ids: changeIds,
      action: 'reject',
      notes: null
    });
    console.log('[ChangesService] Bulk rejected', changeIds.length, 'changes successfully');
  }

  // Transform API change to UI change
  transformChange(apiChange: ApiChange): Change {
    const entityName = this.getEntityName(apiChange);
    const type = this.mapChangeType(apiChange);
    const timestamp = this.formatTimestamp(apiChange.created_at);
    const reviewed = apiChange.status === 'approved' || apiChange.status === 'rejected' || apiChange.status === 'applied';

    // Format values for display
    const oldValue = this.formatValue(apiChange.old_value);
    const newValue = this.formatValue(apiChange.new_value) || this.getNewEntityDescription(apiChange);

    return {
      id: String(apiChange.id),
      jobId: apiChange.job_id,
      jobName: this.generateJobName(apiChange),
      type,
      confidence: Math.round(apiChange.confidence * 100),
      entity: entityName,
      field: this.formatFieldName(apiChange.field_name),
      oldValue,
      newValue,
      timestamp,
      reviewed,
      entityType: apiChange.entity_type,
      changeType: apiChange.change_type,
      changeCategory: apiChange.change_category,
      sourceUrl: apiChange.source_url,
      apiChange,
    };
  }

  private getEntityName(apiChange: ApiChange): string {
    if (apiChange.entity_name) {
      return apiChange.entity_name;
    }

    if (apiChange.is_new_entity && apiChange.proposed_entity_data?.name) {
      return apiChange.proposed_entity_data.name;
    }

    // Fallback to entity type + ID
    return `${this.capitalizeEntityType(apiChange.entity_type)} #${apiChange.entity_id || 'New'}`;
  }

  private mapChangeType(apiChange: ApiChange): 'New Property' | 'Price Update' | 'Status Change' | 'Image Update' | 'Field Update' | 'New Entity' {
    // New entity creation
    if (apiChange.is_new_entity || apiChange.change_type === 'added') {
      if (apiChange.entity_type === 'property') {
        return 'New Property';
      }
      return 'New Entity';
    }

    // Field-specific changes
    if (apiChange.field_name) {
      const field = apiChange.field_name.toLowerCase();

      if (field.includes('price') || field.includes('cost') || field.includes('fee') || field.includes('dues')) {
        return 'Price Update';
      }

      if (field.includes('status') || field.includes('availability')) {
        return 'Status Change';
      }

      if (field.includes('image') || field.includes('photo') || field.includes('media')) {
        return 'Image Update';
      }
    }

    return 'Field Update';
  }

  private formatFieldName(fieldName: string | null): string {
    if (!fieldName) return 'Entity';

    // Convert snake_case to Title Case
    return fieldName
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  private formatValue(value: string | null): string | null {
    if (!value) return null;

    // If it's a JSON array or object, try to format it nicely
    if (value.startsWith('[') || value.startsWith('{')) {
      try {
        const parsed = JSON.parse(value);
        if (Array.isArray(parsed)) {
          // For arrays, show count if too long
          if (parsed.length > 5) {
            return `${parsed.length} items`;
          }
          return parsed.join(', ');
        }
        return JSON.stringify(parsed, null, 2);
      } catch {
        // If parsing fails, return as-is (truncated if too long)
        return value.length > 100 ? value.substring(0, 100) + '...' : value;
      }
    }

    // Truncate long values
    return value.length > 200 ? value.substring(0, 200) + '...' : value;
  }

  private getNewEntityDescription(apiChange: ApiChange): string {
    if (!apiChange.is_new_entity || !apiChange.proposed_entity_data) {
      return apiChange.new_value || 'New entity';
    }

    const data = apiChange.proposed_entity_data;

    // For properties, show key details
    if (apiChange.entity_type === 'property') {
      const details = [];
      if (data.bedrooms && data.bathrooms) {
        details.push(`${data.bedrooms}BR/${data.bathrooms}BA`);
      }
      if (data.square_feet) {
        details.push(`${data.square_feet} sqft`);
      }
      if (data.price) {
        details.push(`$${data.price.toLocaleString()}`);
      }
      return details.length > 0 ? details.join(', ') : 'New property';
    }

    // For communities, show location
    if (apiChange.entity_type === 'community') {
      const location = [];
      if (data.city) location.push(data.city);
      if (data.state) location.push(data.state);
      return location.length > 0 ? location.join(', ') : 'New community';
    }

    // For builders, show name
    if (apiChange.entity_type === 'builder' && data.name) {
      return data.name;
    }

    return 'New entity';
  }

  private generateJobName(apiChange: ApiChange): string {
    // Try to get job name from a related entity or just use job ID
    // In a real implementation, you might want to cache job names or fetch them
    return `Job ${apiChange.job_id}`;
  }

  private capitalizeEntityType(entityType: string): string {
    return entityType.charAt(0).toUpperCase() + entityType.slice(1);
  }

  private formatTimestamp(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) === 1 ? '' : 's'} ago`;
    return date.toLocaleDateString();
  }
}

export const changesService = new ChangesAPIClient();
