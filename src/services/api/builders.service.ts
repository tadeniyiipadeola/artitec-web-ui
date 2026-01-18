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

  async getBuilder(id: string): Promise<any> {
    // Use the profiles endpoint with credentials included (by user_id)
    // Note: /v1 is already in the base URL from client.ts
    return apiClient.get<any>(`/profiles/builders/${id}?include=credentials`);
  }

  async getBuilderByBuilderId(builderId: string): Promise<any> {
    // Fetch builder by builder_id string (e.g., BLD-PERRYHOMES-9707)
    return apiClient.get<any>(`/profiles/builders/by-builder-id/${builderId}?include=credentials`);
  }

  async getMyBuilderProfiles(): Promise<any[]> {
    // Get all builder profiles owned by or accessible to the current user
    return apiClient.get<any[]>(`/profiles/builders/me/profiles`);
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

  async uploadBuilderAvatar(userId: string, file: File): Promise<{ success: boolean; avatar_url: string; message: string }> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profiles/builders/${userId}/upload-avatar`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to upload avatar');
    }

    return response.json();
  }

  async uploadBuilderCoverPhoto(userId: string, file: File): Promise<{ success: boolean; cover_photo_url: string; message: string }> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/profiles/builders/${userId}/upload-cover-photo`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to upload cover photo');
    }

    return response.json();
  }
}

export const buildersService = new BuildersService();
