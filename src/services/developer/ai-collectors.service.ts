import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/v1';

// API Response interfaces
export interface ApiCollector {
  id: string;
  name: string;
  description: string;
  type: string;
  status: 'active' | 'idle' | 'running' | 'error';
  capabilities: string[];
  config: Record<string, any>;
  last_run_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiCollectorRun {
  id: string;
  collector_id: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  started_at: string;
  completed_at: string | null;
  duration_seconds: number | null;
  entities_found: number;
  entities_created: number;
  entities_updated: number;
  changes_detected: number;
  error_message: string | null;
  metadata: Record<string, any>;
}

export interface ApiCollectorStats {
  total_collectors: number;
  active_collectors: number;
  total_runs: number;
  successful_runs: number;
  failed_runs: number;
  total_entities_collected: number;
  success_rate: number;
}

// UI interfaces
export interface Collector {
  id: string;
  name: string;
  description: string;
  type: string;
  status: 'active' | 'idle' | 'running' | 'error';
  icon: string;
  capabilities: string[];
  lastRun: string | null;
  apiCollector: ApiCollector;
}

export interface CollectorRun {
  id: string;
  collectorId: string;
  collectorName: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt: string;
  completedAt: string | null;
  duration: string;
  entitiesFound: number;
  entitiesCreated: number;
  entitiesUpdated: number;
  changesDetected: number;
  errorMessage: string | null;
  apiRun: ApiCollectorRun;
}

export interface CollectorStats {
  totalCollectors: number;
  activeCollectors: number;
  totalRuns: number;
  successfulRuns: number;
  failedRuns: number;
  totalEntitiesCollected: number;
  successRate: number;
}

class AICollectorsAPIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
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

  async getCollectors(): Promise<ApiCollector[]> {
    const response = await this.client.get<{success: boolean, data: ApiCollector[]}>('/admin/ai-collectors');
    return response.data.data;
  }

  async getCollector(collectorId: string): Promise<ApiCollector> {
    console.warn('[AICollectorsService] MOCK: Getting collector', collectorId, '- Backend endpoint not implemented yet');
    // TODO: Implement backend endpoint GET /admin/ai-collectors/{id}
    // const response = await this.client.get<ApiCollector>(`/admin/ai-collectors/${collectorId}`);
    // return response.data;

    const collectors = await this.getCollectors();
    const collector = collectors.find(c => c.id === collectorId);
    if (!collector) {
      throw new Error(`Collector ${collectorId} not found`);
    }
    return collector;
  }

  async getCollectorRuns(collectorId?: string, limit: number = 10): Promise<ApiCollectorRun[]> {
    const response = await this.client.get<{success: boolean, data: ApiCollectorRun[]}>('/admin/ai-collectors/runs', {
      params: {
        ...(collectorId && { collector_id: collectorId }),
        limit
      }
    });
    return response.data.data;
  }

  async getStats(): Promise<ApiCollectorStats> {
    const response = await this.client.get<{success: boolean, data: ApiCollectorStats}>('/admin/ai-collectors/stats');
    return response.data.data;
  }

  async runCollector(collectorId: string, inputs?: Record<string, any>): Promise<ApiCollectorRun> {
    const response = await this.client.post<{success: boolean, data: ApiCollectorRun}>(
      `/admin/ai-collectors/${collectorId}/run`,
      { inputs: inputs || null }
    );
    return response.data.data;
  }

  async getRunLogs(runId: string, limit: number = 1000): Promise<{timestamp: string, level: string, message: string}[]> {
    const response = await this.client.get<{success: boolean, data: {run_id: string, logs: {timestamp: string, level: string, message: string}[]}}>(`/admin/ai-collectors/runs/${runId}/logs`, {
      params: { limit }
    });
    return response.data.data.logs;
  }

  // Transform API collector to UI collector
  transformCollector(apiCollector: ApiCollector): Collector {
    return {
      id: apiCollector.id,
      name: apiCollector.name,
      description: apiCollector.description,
      type: apiCollector.type,
      status: apiCollector.status,
      icon: this.getCollectorIcon(apiCollector.type),
      capabilities: apiCollector.capabilities,
      lastRun: apiCollector.last_run_at ? this.formatTimestamp(apiCollector.last_run_at) : null,
      apiCollector,
    };
  }

  // Transform API run to UI run
  transformRun(apiRun: ApiCollectorRun, collectorName?: string): CollectorRun {
    return {
      id: apiRun.id,
      collectorId: apiRun.collector_id,
      collectorName: collectorName || apiRun.collector_id,
      status: apiRun.status,
      startedAt: this.formatTimestamp(apiRun.started_at),
      completedAt: apiRun.completed_at ? this.formatTimestamp(apiRun.completed_at) : null,
      duration: this.formatDuration(apiRun.duration_seconds),
      entitiesFound: apiRun.entities_found,
      entitiesCreated: apiRun.entities_created,
      entitiesUpdated: apiRun.entities_updated,
      changesDetected: apiRun.changes_detected,
      errorMessage: apiRun.error_message,
      apiRun,
    };
  }

  // Transform API stats to UI stats
  transformStats(apiStats: ApiCollectorStats): CollectorStats {
    return {
      totalCollectors: apiStats.total_collectors,
      activeCollectors: apiStats.active_collectors,
      totalRuns: apiStats.total_runs,
      successfulRuns: apiStats.successful_runs,
      failedRuns: apiStats.failed_runs,
      totalEntitiesCollected: apiStats.total_entities_collected,
      successRate: apiStats.success_rate,
    };
  }

  private getCollectorIcon(type: string): string {
    const iconMap: Record<string, string> = {
      discovery: 'Building2',
      enrichment: 'Home',
      validation: 'CheckCircle2',
      scraper: 'Globe',
    };
    return iconMap[type] || 'Bot';
  }

  private formatTimestamp(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  }

  private formatDuration(seconds: number | null): string {
    if (!seconds) return '—';

    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;

    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${mins}m`;
  }
}

export const aiCollectorsService = new AICollectorsAPIClient();
