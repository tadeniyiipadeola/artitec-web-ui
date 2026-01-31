import { apiClient } from '../api/client';
import { Community, Property, User } from '@/types/api';

export interface CommunitiesResponse {
  communities: Community[];
  total: number;
  page: number;
  pages: number;
}

class CommunitiesService {
  async getCommunities(page = 1, limit = 20): Promise<CommunitiesResponse> {
    return apiClient.get<CommunitiesResponse>(`/profiles/communities?page=${page}&limit=${limit}`);
  }

  async getCommunity(id: string): Promise<Community> {
    return apiClient.get<Community>(`/profiles/communities/${id}`);
  }

  async getCommunityProperties(communityId: string): Promise<Property[]> {
    return apiClient.get<Property[]>(`/profiles/communities/${communityId}/properties`);
  }

  async getFeaturedCommunities(limit = 10): Promise<Community[]> {
    return apiClient.get<Community[]>(`/profiles/communities/featured?limit=${limit}`);
  }

  async searchCommunities(query: string): Promise<Community[]> {
    return apiClient.get<Community[]>(`/profiles/communities/search?q=${encodeURIComponent(query)}`);
  }

  async followCommunity(communityId: string): Promise<void> {
    return apiClient.post(`/profiles/communities/${communityId}/follow`);
  }

  async unfollowCommunity(communityId: string): Promise<void> {
    return apiClient.delete(`/profiles/communities/${communityId}/follow`);
  }

  async getCommunityAdmins(communityId: string): Promise<User[]> {
    return apiClient.get<User[]>(`/profiles/communities/${communityId}/admins`);
  }

  async getCommunityMembers(communityId: string): Promise<User[]> {
    return apiClient.get<User[]>(`/profiles/communities/${communityId}/members`);
  }

  async getCommunityFollowers(communityId: string): Promise<User[]> {
    return apiClient.get<User[]>(`/profiles/communities/${communityId}/followers`);
  }

  async addCommunityAdmin(communityId: string, userId: string): Promise<void> {
    return apiClient.post(`/profiles/communities/${communityId}/admins`, { userId });
  }

  async removeCommunityAdmin(communityId: string, userId: string): Promise<void> {
    return apiClient.delete(`/profiles/communities/${communityId}/admins/${userId}`);
  }

  async getCommunityMedia(communityId: string): Promise<any[]> {
    return apiClient.get<any[]>(`/profiles/communities/${communityId}/media`);
  }

  async uploadCommunityCover(communityId: string, file: File): Promise<{ success: boolean; cover_url: string; media_type: string; message: string }> {
    const formData = new FormData();
    formData.append('file', file);

    return apiClient.post(`/profiles/communities/${communityId}/upload-cover`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  async uploadCommunityAvatar(communityId: string, file: File): Promise<{ success: boolean; avatar_url: string; message: string }> {
    const formData = new FormData();
    formData.append('file', file);

    return apiClient.post(`/profiles/communities/${communityId}/upload-avatar`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }
}

export const communitiesService = new CommunitiesService();
