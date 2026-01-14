import { apiClient } from './client';
import {
  CorporateUser,
  GetCorporateProfileResponse,
  ListCorporateUsersResponse,
  UpdateCorporateProfileRequest,
  UpdateExpertiseRequest,
  UpdateEducationRequest,
  UpdateAchievementsRequest,
  CorporateUserSearchParams,
} from '@/types/corporate-profile';

class CorporateProfileService {
  // ========================================================================
  // GET OPERATIONS
  // ========================================================================

  /**
   * Get a single corporate profile by user ID
   */
  async getCorporateProfile(userId: string): Promise<CorporateUser> {
    return await apiClient.get<CorporateUser>(
      `/users/${userId}/corporate-profile`
    );
  }

  /**
   * List all corporate management users with pagination and filters
   */
  async listCorporateUsers(params?: CorporateUserSearchParams): Promise<ListCorporateUsersResponse> {
    const queryParams = new URLSearchParams();

    queryParams.append('role', 'corporate_management');

    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.page_size) queryParams.append('page_size', params.page_size.toString());
    if (params?.company) queryParams.append('company', params.company);
    if (params?.department) queryParams.append('department', params.department);
    if (params?.location) queryParams.append('location', params.location);
    if (params?.state) queryParams.append('state', params.state);
    if (params?.search) queryParams.append('search', params.search);
    if (params?.sort_by) queryParams.append('sort_by', params.sort_by);
    if (params?.sort_order) queryParams.append('sort_order', params.sort_order);

    return apiClient.get<ListCorporateUsersResponse>(
      `/users/corporate-management?${queryParams.toString()}`
    );
  }

  /**
   * Search corporate users by name, title, or company
   */
  async searchCorporateUsers(query: string): Promise<CorporateUser[]> {
    return apiClient.get<CorporateUser[]>(
      `/users/search?role=corporate_management&q=${encodeURIComponent(query)}`
    );
  }

  // ========================================================================
  // UPDATE OPERATIONS
  // ========================================================================

  /**
   * Update corporate profile information
   */
  async updateCorporateProfile(
    userId: string,
    data: UpdateCorporateProfileRequest
  ): Promise<CorporateUser> {
    return apiClient.put<CorporateUser>(
      `/users/${userId}/corporate-profile`,
      data
    );
  }

  /**
   * Update expertise list
   */
  async updateExpertise(
    userId: string,
    data: UpdateExpertiseRequest
  ): Promise<CorporateUser> {
    return apiClient.put<CorporateUser>(
      `/users/${userId}/corporate-profile/expertise`,
      data
    );
  }

  /**
   * Update education list
   */
  async updateEducation(
    userId: string,
    data: UpdateEducationRequest
  ): Promise<CorporateUser> {
    return apiClient.put<CorporateUser>(
      `/users/${userId}/corporate-profile/education`,
      data
    );
  }

  /**
   * Update achievements list
   */
  async updateAchievements(
    userId: string,
    data: UpdateAchievementsRequest
  ): Promise<CorporateUser> {
    return apiClient.put<CorporateUser>(
      `/users/${userId}/corporate-profile/achievements`,
      data
    );
  }

  // ========================================================================
  // CREATE OPERATIONS
  // ========================================================================

  /**
   * Create a new corporate profile for a user
   */
  async createCorporateProfile(
    userId: string,
    data: {
      title: string;
      company: string;
      department?: string;
      years_with_company?: number;
      bio?: string;
      cover_images?: string[];
      linkedin_url?: string;
    }
  ): Promise<CorporateUser> {
    return apiClient.post<CorporateUser>(
      `/users/${userId}/corporate-profile`,
      data
    );
  }

  // ========================================================================
  // DELETE OPERATIONS
  // ========================================================================

  /**
   * Delete corporate profile (admin only)
   */
  async deleteCorporateProfile(userId: string): Promise<void> {
    return apiClient.delete<void>(`/users/${userId}/corporate-profile`);
  }

  // ========================================================================
  // AGGREGATION/STATS OPERATIONS (for filters and analytics)
  // ========================================================================

  /**
   * Get list of all companies with corporate users
   */
  async getCompanies(): Promise<string[]> {
    return apiClient.get<string[]>('/users/corporate-management/companies');
  }

  /**
   * Get list of all departments
   */
  async getDepartments(company?: string): Promise<string[]> {
    const params = company ? `?company=${encodeURIComponent(company)}` : '';
    return apiClient.get<string[]>(`/users/corporate-management/departments${params}`);
  }

  /**
   * Get list of locations (states/cities)
   */
  async getLocations(): Promise<Array<{ state: string; cities: string[] }>> {
    return apiClient.get<Array<{ state: string; cities: string[] }>>(
      '/users/corporate-management/locations'
    );
  }
}

export const corporateProfileService = new CorporateProfileService();
