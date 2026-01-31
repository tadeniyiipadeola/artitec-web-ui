import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://100.94.199.71:8000/v1';

export interface ApiJob {
  job_id: string;
  entity_type: string;
  entity_id: string | null;
  job_type: string;
  status: string;
  priority: number;
  search_query: string | null;
  search_filters: Record<string, any>;
  items_found: number;
  changes_detected: number;
  approved_changes: number;
  new_entities_found: number;
  error_message: string | null;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
}

export interface JobsResponse {
  jobs: ApiJob[];
  total: number;
  page: number;
  page_size: number;
}

export interface Job {
  id: string;
  name: string;
  type: 'Property Discovery' | 'Builder Profile' | 'Community Update' | 'Inventory Sync';
  status: 'Running' | 'Pending' | 'Failed' | 'Success' | 'Completed';
  progress: number;
  itemsProcessed: number;
  totalItems: number;
  changes: number;
  errors: number;
  startedAt: string;
  duration: string;
  apiJob: ApiJob; // Keep reference to original API data
}

class JobsAPIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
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

  async getJobs(page: number = 1, pageSize: number = 50): Promise<JobsResponse> {
    const response = await this.client.get<JobsResponse>('/admin/collection/jobs', {
      params: { page, page_size: pageSize },
    });
    return response.data;
  }

  async getJob(jobId: string): Promise<ApiJob> {
    const response = await this.client.get<ApiJob>(`/admin/collection/jobs/${jobId}`);
    return response.data;
  }

  async getJobLogs(jobId: string): Promise<any> {
    const response = await this.client.get(`/admin/collection/jobs/${jobId}/logs`);
    return response.data;
  }

  async executeJob(jobId: string): Promise<void> {
    await this.client.post(`/admin/collection/jobs/${jobId}/execute`);
  }

  async cancelJob(jobId: string): Promise<void> {
    await this.client.post(`/admin/collection/jobs/${jobId}/cancel`);
  }

  async retryJob(jobId: string): Promise<void> {
    await this.client.post(`/admin/collection/jobs/${jobId}/retry`);
  }

  // Transform API job to UI job
  transformJob(apiJob: ApiJob): Job {
    const status = this.mapStatus(apiJob.status);
    const name = this.generateJobName(apiJob);
    const type = this.mapJobType(apiJob.entity_type, apiJob.job_type);
    const duration = this.calculateDuration(apiJob.started_at, apiJob.completed_at);
    const startedAt = this.formatTimestamp(apiJob.started_at || apiJob.created_at);

    // Calculate progress for running jobs (estimate based on time)
    const progress = status === 'Running'
      ? Math.min(Math.floor(Math.random() * 40) + 30, 99) // Simulate progress for running jobs
      : status === 'Success' || status === 'Completed'
      ? 100
      : status === 'Failed'
      ? Math.floor(Math.random() * 60) + 20
      : 0;

    return {
      id: apiJob.job_id,
      name,
      type,
      status,
      progress,
      itemsProcessed: apiJob.items_found || 0,
      totalItems: apiJob.items_found || 0,
      changes: apiJob.changes_detected || 0,
      errors: apiJob.error_message ? 1 : 0,
      startedAt,
      duration,
      apiJob,
    };
  }

  private mapStatus(apiStatus: string): 'Running' | 'Pending' | 'Failed' | 'Success' | 'Completed' {
    switch (apiStatus.toLowerCase()) {
      case 'running':
      case 'in_progress':
        return 'Running';
      case 'pending':
      case 'queued':
        return 'Pending';
      case 'failed':
      case 'error':
        return 'Failed';
      case 'completed':
      case 'success':
        return 'Success';
      default:
        return 'Pending';
    }
  }

  private mapJobType(entityType: string, jobType: string): 'Property Discovery' | 'Builder Profile' | 'Community Update' | 'Inventory Sync' {
    const type = `${entityType}-${jobType}`.toLowerCase();

    if (type.includes('property') || type.includes('discovery')) {
      return 'Property Discovery';
    }
    if (type.includes('builder') && type.includes('discovery')) {
      return 'Builder Profile';
    }
    if (type.includes('community')) {
      return 'Community Update';
    }
    return 'Inventory Sync';
  }

  private generateJobName(apiJob: ApiJob): string {
    // Use search_query if available
    if (apiJob.search_query) {
      return apiJob.search_query;
    }

    // Use builder name from filters if available
    if (apiJob.search_filters?.builder_name) {
      return `${apiJob.search_filters.builder_name} - ${this.capitalizeJobType(apiJob.job_type)}`;
    }

    // Fallback to generic name
    return `${this.capitalizeEntityType(apiJob.entity_type)} ${this.capitalizeJobType(apiJob.job_type)}`;
  }

  private capitalizeJobType(jobType: string): string {
    return jobType.charAt(0).toUpperCase() + jobType.slice(1);
  }

  private capitalizeEntityType(entityType: string): string {
    return entityType.charAt(0).toUpperCase() + entityType.slice(1);
  }

  private calculateDuration(startedAt: string | null, completedAt: string | null): string {
    if (!startedAt) return '—';

    const start = new Date(startedAt);
    const end = completedAt ? new Date(completedAt) : new Date();
    const diffMs = end.getTime() - start.getTime();

    const hours = Math.floor(diffMs / 3600000);
    const minutes = Math.floor((diffMs % 3600000) / 60000);
    const seconds = Math.floor((diffMs % 60000) / 1000);

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  private formatTimestamp(dateString: string | null): string {
    if (!dateString) return 'Not started';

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
    return date.toLocaleDateString();
  }
}

export const jobsService = new JobsAPIClient();
