/**
 * Scrapers Service
 * API client for web scraper system
 */

import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://100.94.199.71:8000/v1';

export interface ScraperConfig {
  name: string;
  enabled: boolean;
  base_url: string;
  rate_limit_delay: number;
  last_run?: string;
  total_runs?: number;
}

export interface ScraperRun {
  id: number;
  job_id: string;
  scraper_name: string;
  status: 'running' | 'completed' | 'failed';
  started_at: string;
  completed_at?: string;
  communities_discovered: number;
  communities_scraped: number;
  requests_made: number;
  requests_failed: number;
  error_message?: string;
}

export interface ScraperStats {
  total_scrapers: number;
  enabled_scrapers: number;
  total_runs: number;
  successful_runs: number;
  failed_runs: number;
  total_communities_scraped: number;
  last_run?: string;
}

export interface ScrapedCommunity {
  id: number;
  name: string;
  market: string;
  state: string;
  builder_name?: string;
  phone?: string;
  price_min?: number;
  price_max?: number;
  processed: boolean;
  scraped_at: string;
  source_url: string;
}

class ScrapersService {
  private client: AxiosInstance;
  private readonly baseUrl = '/admin/scrapers';

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000, // 30 second timeout (increased for long-running scraper operations)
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

  /**
   * Get all scraper configurations
   */
  async getScrapers(): Promise<ScraperConfig[]> {
    const response = await this.client.get<ScraperConfig[]>(`${this.baseUrl}/config`);
    return response.data;
  }

  /**
   * Get scraper statistics
   */
  async getScraperStats(): Promise<ScraperStats> {
    const response = await this.client.get<ScraperStats>(`${this.baseUrl}/stats`);
    return response.data;
  }

  /**
   * Get recent scraper runs
   */
  async getScraperRuns(params?: {
    scraper_name?: string;
    status?: string;
    limit?: number;
  }): Promise<ScraperRun[]> {
    const response = await this.client.get<ScraperRun[]>(`${this.baseUrl}/runs`, { params });
    return response.data;
  }

  /**
   * Get a specific scraper run
   */
  async getScraperRun(runId: number): Promise<ScraperRun> {
    const response = await this.client.get<ScraperRun>(`${this.baseUrl}/runs/${runId}`);
    return response.data;
  }

  /**
   * Trigger a scraper run
   */
  async triggerScraper(scraperName: string, dryRun: boolean = false): Promise<{ job_id: string }> {
    const response = await this.client.post<{ job_id: string }>(`${this.baseUrl}/trigger`, {
      scraper_name: scraperName,
      dry_run: dryRun,
    });
    return response.data;
  }

  /**
   * Get scraped communities
   */
  async getScrapedCommunities(params?: {
    processed?: boolean;
    scraper_name?: string;
    market?: string;
    limit?: number;
  }): Promise<ScrapedCommunity[]> {
    const response = await this.client.get<ScrapedCommunity[]>(
      `${this.baseUrl}/scraped-communities`,
      { params }
    );
    return response.data;
  }

  /**
   * Update scraper configuration
   */
  async updateScraperConfig(
    scraperName: string,
    config: Partial<ScraperConfig>
  ): Promise<void> {
    await this.client.put(`${this.baseUrl}/config/${scraperName}`, config);
  }

  /**
   * Enable/disable a scraper
   */
  async toggleScraper(scraperName: string, enabled: boolean): Promise<void> {
    await this.client.patch(`${this.baseUrl}/config/${scraperName}`, { enabled });
  }
}

export const scrapersService = new ScrapersService();
