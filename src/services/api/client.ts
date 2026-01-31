import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/v1';

class APIClient {
  private client: AxiosInstance;

  constructor() {
    // Log API URL for debugging
    if (typeof window !== 'undefined') {
      console.log('[APIClient] Using API URL:', API_BASE_URL);
    }

    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 60000, // 60 second timeout (increased for slow admin stats)
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use(
      (config) => {
        // Log all requests for debugging
        if (typeof window !== 'undefined') {
          console.log(`[APIClient] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
        }

        // Use dev token for admin routes, regular token for others
        const isAdminRoute = config.url?.includes('/admin/');
        const tokenKey = isAdminRoute ? 'dev_access_token' : 'access_token';
        const token = typeof window !== 'undefined' ? localStorage.getItem(tokenKey) : null;

        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          if (typeof window !== 'undefined') {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async get<T>(url: string, config?: AxiosRequestConfig) {
    // Increase timeout for scraper operations and admin endpoints (they may be slow when processing lots of data)
    const finalConfig = url.includes('/scrapers/') || url.includes('/sync/') || url.includes('/admin/')
      ? { ...config, timeout: 60000 } // 60 seconds for scraper and admin endpoints
      : config;

    const response = await this.client.get<T>(url, finalConfig);
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    // Increase timeout for scraper operations and admin endpoints (they run in background)
    const finalConfig = url.includes('/scrapers/') || url.includes('/sync/') || url.includes('/admin/')
      ? { ...config, timeout: 60000 } // 60 seconds for scraper and admin endpoints
      : config;

    const response = await this.client.post<T>(url, data, finalConfig);
    return response.data;
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    const response = await this.client.put<T>(url, data, config);
    return response.data;
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    const response = await this.client.patch<T>(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: AxiosRequestConfig) {
    const response = await this.client.delete<T>(url, config);
    return response.data;
  }
}

export const apiClient = new APIClient();
