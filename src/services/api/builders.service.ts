import { apiClient } from '../api/client';
import { BuilderProfile, Property } from '@/types/api';

export interface BuildersResponse {
  builders: BuilderProfile[];
  total: number;
  page: number;
  pages: number;
}

class BuildersService {
  async getBuilders(page = 1, limit = 20): Promise<BuildersResponse> {
    return apiClient.get<BuildersResponse>(`/builders?page=${page}&limit=${limit}`);
  }

  async getBuilder(id: string): Promise<BuilderProfile> {
    return apiClient.get<BuilderProfile>(`/builders/${id}`);
  }

  async getBuilderProperties(builderId: string): Promise<Property[]> {
    return apiClient.get<Property[]>(`/builders/${builderId}/properties`);
  }

  async getFeaturedBuilders(limit = 10): Promise<BuilderProfile[]> {
    return apiClient.get<BuilderProfile[]>(`/builders/featured?limit=${limit}`);
  }

  async getRecommendedBuilders(limit = 5): Promise<BuilderProfile[]> {
    return apiClient.get<BuilderProfile[]>(`/builders/recommended?limit=${limit}`);
  }

  async followBuilder(builderId: string): Promise<void> {
    return apiClient.post(`/builders/${builderId}/follow`);
  }

  async unfollowBuilder(builderId: string): Promise<void> {
    return apiClient.delete(`/builders/${builderId}/follow`);
  }

  async getFollowedBuilders(): Promise<BuilderProfile[]> {
    return apiClient.get<BuilderProfile[]>('/builders/following');
  }

  async searchBuilders(query: string): Promise<BuilderProfile[]> {
    return apiClient.get<BuilderProfile[]>(`/builders/search?q=${encodeURIComponent(query)}`);
  }

  async getBuilderLots(builderId: string): Promise<{
    items: any[];
    total: number;
    statistics: {
      total: number;
      available: number;
      reserved: number;
      sold: number;
      unavailable: number;
      on_hold: number;
    };
  }> {
    return apiClient.get(`/v1/profiles/builders/by-id/${builderId}/lots`);
  }
}

export const buildersService = new BuildersService();
