import { apiClient } from '../api/client';
import { Community, Property } from '@/types/api';

export interface CommunitiesResponse {
  communities: Community[];
  total: number;
  page: number;
  pages: number;
}

class CommunitiesService {
  async getCommunities(page = 1, limit = 20): Promise<CommunitiesResponse> {
    return apiClient.get<CommunitiesResponse>(`/communities?page=${page}&limit=${limit}`);
  }

  async getCommunity(id: string): Promise<Community> {
    return apiClient.get<Community>(`/communities/${id}`);
  }

  async getCommunityProperties(communityId: string): Promise<Property[]> {
    return apiClient.get<Property[]>(`/communities/${communityId}/properties`);
  }

  async getFeaturedCommunities(limit = 10): Promise<Community[]> {
    return apiClient.get<Community[]>(`/communities/featured?limit=${limit}`);
  }

  async searchCommunities(query: string): Promise<Community[]> {
    return apiClient.get<Community[]>(`/communities/search?q=${encodeURIComponent(query)}`);
  }

  async followCommunity(communityId: string): Promise<void> {
    return apiClient.post(`/communities/${communityId}/follow`);
  }

  async unfollowCommunity(communityId: string): Promise<void> {
    return apiClient.delete(`/communities/${communityId}/follow`);
  }
}

export const communitiesService = new CommunitiesService();
