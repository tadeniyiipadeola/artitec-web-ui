/**
 * Admin Service
 * API client for admin dashboard statistics and platform analytics
 */

import { apiClient } from '../api/client';

export interface AdminStatsTotals {
  users: number;
  active_users: number;
  builders: number;
  sales_reps?: number;
  communities: number;
  community_admins?: number;
  properties: number;
  buyers?: number;
  posts?: number;
  tours?: number;
  documents?: number;
  community_pocs?: number;
  admins?: number;
}

export interface AdminStatsPeriod {
  new_users: number;
  new_builders: number;
  new_communities: number;
  new_properties: number;
}

export interface AdminStats {
  totals: AdminStatsTotals;
  period?: AdminStatsPeriod;
  from_date?: string;
  to_date?: string;
}

export interface AdminAuditLog {
  id: number;
  user_id: string | null;
  user_email: string | null;
  action: string;
  resource_type: string;
  resource_id: string | null;
  details: Record<string, any> | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface GrowthDataPoint {
  date: string;
  users: number;
  communities: number;
  properties: number;
}

class AdminService {
  private readonly baseUrl = '/admin';

  /**
   * Get platform statistics for admin dashboard
   */
  async getStats(fromDate?: string, toDate?: string): Promise<AdminStats> {
    const params = new URLSearchParams();
    if (fromDate) params.append('from', fromDate);
    if (toDate) params.append('to', toDate);

    const url = `${this.baseUrl}/stats${params.toString() ? `?${params.toString()}` : ''}`;
    const response = await apiClient.get<AdminStats>(url);
    return response;
  }

  /**
   * Get audit logs
   */
  async getAuditLogs(params?: {
    user_id?: string;
    action?: string;
    resource_type?: string;
    limit?: number;
    offset?: number;
  }): Promise<AdminAuditLog[]> {
    const searchParams = new URLSearchParams();
    if (params?.user_id) searchParams.append('user_id', params.user_id);
    if (params?.action) searchParams.append('action', params.action);
    if (params?.resource_type) searchParams.append('resource_type', params.resource_type);
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.offset) searchParams.append('offset', params.offset.toString());

    const url = `${this.baseUrl}/audit-logs${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
    const response = await apiClient.get<AdminAuditLog[]>(url);
    return response;
  }

  /**
   * Get growth time series data
   */
  async getGrowthData(days: number = 30): Promise<GrowthDataPoint[]> {
    const response = await apiClient.get<GrowthDataPoint[]>(
      `${this.baseUrl}/growth?days=${days}`
    );
    return response;
  }
}

export const adminService = new AdminService();
