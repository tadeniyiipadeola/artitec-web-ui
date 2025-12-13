// src/types/admin.ts

import { UserRole } from './user';

export interface AdminStats {
  total_users: number;
  total_properties: number;
  total_communities: number;
  total_builders: number;

  users_by_role: Record<UserRole, number>;

  active_users_today: number;
  active_users_week: number;
  active_users_month: number;

  new_users_today: number;
  new_users_week: number;
  new_users_month: number;

  properties_listed_today: number;
  properties_listed_week: number;
  properties_listed_month: number;

  revenue_today: number;
  revenue_week: number;
  revenue_month: number;

  avg_response_time_ms: number;
  uptime_percent: number;
}

export interface AuditLog {
  id: number;
  user_id?: string;
  action: string;
  resource_type: string;
  resource_id?: string;
  changes?: Record<string, any>;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
}
