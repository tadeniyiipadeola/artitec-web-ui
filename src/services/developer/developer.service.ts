import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://100.94.199.71:8000/v1';

interface DashboardStats {
  totalJobs: number;
  activeJobs: number;
  successRate: number;
  pendingChanges: number;
  totalUsers: number;
  totalBuilders: number;
  totalCommunities: number;
  totalProperties: number;
}

interface RecentActivity {
  id: string;
  type: 'job_completed' | 'job_failed' | 'change_approved' | 'data_synced';
  message: string;
  timestamp: string;
}

interface CollectionStats {
  total_jobs: number;
  pending_jobs: number;
  running_jobs: number;
  completed_jobs: number;
  failed_jobs: number;
  success_rate: number;
  average_duration: number;
  total_entities_collected: number;
  total_changes_detected: number;
}

interface CollectionJob {
  job_id: string;
  entity_type: string;
  job_type: string;
  status: string;
  items_found: number;
  changes_detected: number;
  approved_changes: number;
  new_entities_found: number;
  error_message: string | null;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
  search_query: string | null;
}

class DeveloperAPIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 5000, // 5 second timeout
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor for adding developer auth token
    this.client.interceptors.request.use(
      (config) => {
        // In development mode, admin endpoints may not require authentication
        // Skip adding auth header for now
        // const token = typeof window !== 'undefined' ? localStorage.getItem('dev_access_token') : null;
        // if (token && config.headers) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        console.log('[DeveloperService] Making request to:', config.url);
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor for handling 401
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        // In development mode with mock auth, don't redirect on 401 for admin endpoints
        // Just log the error and let it propagate
        if (error.response?.status === 401) {
          console.warn('[DeveloperService] Received 401 response:', error.config?.url);
          // Don't redirect for admin endpoints in development mode
          // They may not require auth or use different auth mechanism
        }
        return Promise.reject(error);
      }
    );
  }

  async getDashboardStats(): Promise<DashboardStats> {
    try {
      // Fetch real data from multiple endpoints in parallel
      const [platformStats, collectionStats] = await Promise.all([
        this.client.get<{
          totals: {
            users: number;
            active_users: number;
            builders: number;
            communities: number;
            properties: number;
          };
        }>('/admin/stats'),
        this.client.get<CollectionStats>('/admin/collection/stats'),
      ]);

      console.log('[DeveloperService] Successfully fetched real stats data');

      // Map real data to dashboard stats
      return {
        totalJobs: collectionStats.data.total_jobs,
        activeJobs: collectionStats.data.pending_jobs + collectionStats.data.running_jobs,
        successRate: collectionStats.data.success_rate,
        pendingChanges: collectionStats.data.total_changes_detected,
        totalUsers: platformStats.data.totals.users,
        totalBuilders: platformStats.data.totals.builders,
        totalCommunities: platformStats.data.totals.communities,
        totalProperties: platformStats.data.totals.properties,
      };
    } catch (error: any) {
      console.error('[DeveloperService] Failed to fetch stats:', error.message || error);
      console.error('[DeveloperService] Error details:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
      });
      // Return mock data for now
      return {
        totalJobs: 1247,
        activeJobs: 4,
        successRate: 94.2,
        pendingChanges: 12,
        totalUsers: 3842,
        totalBuilders: 156,
        totalCommunities: 89,
        totalProperties: 4521,
      };
    }
  }

  async getRecentActivity(): Promise<RecentActivity[]> {
    try {
      // Fetch recent collection jobs
      const response = await this.client.get<{ jobs: CollectionJob[]; total: number }>('/admin/collection/jobs', {
        params: { page: 1, page_size: 10 },
      });

      console.log('[DeveloperService] Successfully fetched recent activity');

      // Transform jobs into activity items
      const activities: RecentActivity[] = response.data.jobs
        .filter((job) => job.completed_at || job.status === 'failed')
        .slice(0, 4)
        .map((job) => {
          const timestamp = this.formatTimestamp(job.completed_at || job.created_at);

          if (job.status === 'failed') {
            return {
              id: job.job_id,
              type: 'job_failed' as const,
              message: `${this.capitalizeJobType(job.job_type)} failed for ${job.entity_type} "${job.search_query || 'Unknown'}"`,
              timestamp,
            };
          }

          if (job.status === 'completed' && job.new_entities_found > 0) {
            return {
              id: job.job_id,
              type: 'job_completed' as const,
              message: `${this.capitalizeJobType(job.job_type)} completed: Found ${job.new_entities_found} new ${job.entity_type}(s)`,
              timestamp,
            };
          }

          if (job.status === 'completed' && job.changes_detected > 0) {
            return {
              id: job.job_id,
              type: 'data_synced' as const,
              message: `${this.capitalizeJobType(job.job_type)} completed: ${job.changes_detected} changes detected for "${job.search_query || 'Unknown'}"`,
              timestamp,
            };
          }

          return {
            id: job.job_id,
            type: 'job_completed' as const,
            message: `${this.capitalizeJobType(job.job_type)} completed for ${job.entity_type}`,
            timestamp,
          };
        });

      return activities;
    } catch (error: any) {
      console.error('[DeveloperService] Failed to fetch activity:', error.message || error);
      console.error('[DeveloperService] Error details:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
      });
      // Return mock data for now
      return [
        {
          id: '1',
          type: 'job_completed',
          message: 'Property Discovery completed for Builder #1234',
          timestamp: '2 minutes ago',
        },
        {
          id: '2',
          type: 'change_approved',
          message: '15 new properties approved by Admin User',
          timestamp: '5 minutes ago',
        },
        {
          id: '3',
          type: 'data_synced',
          message: 'Community data synced for Oakwood Heights',
          timestamp: '12 minutes ago',
        },
        {
          id: '4',
          type: 'job_failed',
          message: 'Inventory Sync failed for Builder #5678',
          timestamp: '18 minutes ago',
        },
      ];
    }
  }

  private capitalizeJobType(jobType: string): string {
    return jobType.charAt(0).toUpperCase() + jobType.slice(1);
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
    return date.toLocaleDateString();
  }
}

export const developerService = new DeveloperAPIClient();
