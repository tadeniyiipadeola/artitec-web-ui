import { apiClient } from '../api/client';

// Admin Dashboard Types
export interface AdminDashboardStats {
  totalUsers: number;
  activeListings: number;
  totalBuilders: number;
  communities: number;
  usersChange: string;
  listingsChange: string;
  buildersChange: string;
  communitiesChange: string;
}

export interface AdminQuickStats {
  revenueToday: string;
  activeSessions: number;
  pendingReviews: number;
  supportTickets: number;
}

export interface AdminActivity {
  id: string;
  type: 'user' | 'listing' | 'report' | 'payment';
  action: string;
  name: string;
  time: string;
}

export interface AdminSystemStatus {
  apiStatus: 'operational' | 'degraded' | 'down';
  databaseStatus: 'healthy' | 'warning' | 'critical';
  storageUsed: number;
  uptime: string;
}

// Sales Dashboard Types
export interface SalesDashboardStats {
  activeLeads: number;
  showingsScheduled: number;
  pendingOffers: number;
  closedThisMonth: number;
  leadsChange: string;
  showingsChange: string;
  offersChange: string;
  closedVolume: string;
}

export interface Lead {
  id: string;
  name: string;
  property: string;
  status: 'hot' | 'warm' | 'cold';
  time: string;
  nextAction: string;
}

export interface Showing {
  id: string;
  time: string;
  client: string;
  property: string;
  address: string;
}

export interface SalesPerformance {
  goalProgress: number;
  salesVolume: string;
  commission: string;
}

class DashboardService {
  // Admin Dashboard APIs
  async getAdminDashboardStats(): Promise<AdminDashboardStats> {
    try {
      const response = await apiClient.get<AdminDashboardStats>('/admin/dashboard/stats');
      return response;
    } catch (error) {
      console.log('[DashboardService] Admin stats endpoint not available, using mock data');
      return {
        totalUsers: 12458,
        activeListings: 3247,
        totalBuilders: 842,
        communities: 234,
        usersChange: '+284 this week',
        listingsChange: '+156 this month',
        buildersChange: '+23 verified',
        communitiesChange: '189 active',
      };
    }
  }

  async getAdminQuickStats(): Promise<AdminQuickStats> {
    try {
      const response = await apiClient.get<AdminQuickStats>('/admin/dashboard/quick-stats');
      return response;
    } catch (error) {
      console.log('[DashboardService] Admin quick stats endpoint not available, using mock data');
      return {
        revenueToday: '$12,450',
        activeSessions: 1284,
        pendingReviews: 47,
        supportTickets: 12,
      };
    }
  }

  async getAdminRecentActivity(): Promise<AdminActivity[]> {
    try {
      const response = await apiClient.get<AdminActivity[]>('/admin/dashboard/activity');
      return response;
    } catch (error) {
      console.log('[DashboardService] Admin activity endpoint not available, using mock data');
      return [
        { id: '1', type: 'user', action: 'New builder registered', name: 'Perry Homes', time: '5 min ago' },
        { id: '2', type: 'listing', action: 'Property listing approved', name: 'Oakwood Estates #45', time: '12 min ago' },
        { id: '3', type: 'report', action: 'Report submitted', name: 'User content review', time: '1 hour ago' },
        { id: '4', type: 'payment', action: 'Payment received', name: 'Premium subscription', time: '2 hours ago' },
      ];
    }
  }

  async getAdminSystemStatus(): Promise<AdminSystemStatus> {
    try {
      const response = await apiClient.get<AdminSystemStatus>('/admin/dashboard/system-status');
      return response;
    } catch (error) {
      console.log('[DashboardService] Admin system status endpoint not available, using mock data');
      return {
        apiStatus: 'operational',
        databaseStatus: 'healthy',
        storageUsed: 78,
        uptime: '99.9%',
      };
    }
  }

  // Sales Dashboard APIs
  async getSalesDashboardStats(): Promise<SalesDashboardStats> {
    try {
      const response = await apiClient.get<SalesDashboardStats>('/sales/dashboard/stats');
      return response;
    } catch (error) {
      console.log('[DashboardService] Sales stats endpoint not available, using mock data');
      return {
        activeLeads: 24,
        showingsScheduled: 8,
        pendingOffers: 3,
        closedThisMonth: 5,
        leadsChange: '+6 this week',
        showingsChange: '3 today',
        offersChange: '1 new',
        closedVolume: '$2.4M volume',
      };
    }
  }

  async getRecentLeads(): Promise<Lead[]> {
    try {
      const response = await apiClient.get<Lead[]>('/sales/dashboard/leads');
      return response;
    } catch (error) {
      console.log('[DashboardService] Sales leads endpoint not available, using mock data');
      return [
        { id: '1', name: 'Sarah Johnson', property: 'Oakwood Estates #45', status: 'hot', time: '2 hours ago', nextAction: 'Follow-up call' },
        { id: '2', name: 'Mike Chen', property: 'Riverside Commons #12', status: 'warm', time: '5 hours ago', nextAction: 'Schedule showing' },
        { id: '3', name: 'Emily Davis', property: 'Sunset Ridge Model', status: 'warm', time: '1 day ago', nextAction: 'Send proposal' },
        { id: '4', name: 'Robert Taylor', property: 'Meadow Brook #78', status: 'cold', time: '2 days ago', nextAction: 'Check in' },
      ];
    }
  }

  async getUpcomingShowings(): Promise<Showing[]> {
    try {
      const response = await apiClient.get<Showing[]>('/sales/dashboard/showings');
      return response;
    } catch (error) {
      console.log('[DashboardService] Sales showings endpoint not available, using mock data');
      return [
        { id: '1', time: '10:00 AM', client: 'Sarah Johnson', property: 'Oakwood Estates #45', address: '123 Oak St' },
        { id: '2', time: '2:00 PM', client: 'Mike Chen', property: 'Riverside Commons #12', address: '456 River Rd' },
        { id: '3', time: '4:30 PM', client: 'Jessica Brown', property: 'Highland Park #23', address: '789 Park Ave' },
      ];
    }
  }

  async getSalesPerformance(): Promise<SalesPerformance> {
    try {
      const response = await apiClient.get<SalesPerformance>('/sales/dashboard/performance');
      return response;
    } catch (error) {
      console.log('[DashboardService] Sales performance endpoint not available, using mock data');
      return {
        goalProgress: 83,
        salesVolume: '$2.4M',
        commission: '$72,000',
      };
    }
  }
}

export const dashboardService = new DashboardService();
