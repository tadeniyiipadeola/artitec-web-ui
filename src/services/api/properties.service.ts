import { apiClient } from '../api/client';
import { Property } from '@/types/api';

export interface PropertyFilters {
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  propertyType?: string;
  status?: string;
  city?: string;
  state?: string;
  builderId?: string;
  communityId?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PropertiesResponse {
  properties: Property[];
  total: number;
  page: number;
  pages: number;
}

class PropertiesService {
  async getProperties(
    filters?: PropertyFilters,
    pagination?: PaginationParams
  ): Promise<PropertiesResponse> {
    const params = new URLSearchParams();

    if (pagination?.page) params.append('page', pagination.page.toString());
    if (pagination?.limit) params.append('limit', pagination.limit.toString());

    if (filters?.minPrice) params.append('min_price', filters.minPrice.toString());
    if (filters?.maxPrice) params.append('max_price', filters.maxPrice.toString());
    if (filters?.bedrooms) params.append('bedrooms', filters.bedrooms.toString());
    if (filters?.bathrooms) params.append('bathrooms', filters.bathrooms.toString());
    if (filters?.propertyType) params.append('property_type', filters.propertyType);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.city) params.append('city', filters.city);
    if (filters?.state) params.append('state', filters.state);
    if (filters?.builderId) params.append('builder_id', filters.builderId);
    if (filters?.communityId) params.append('community_id', filters.communityId);

    const queryString = params.toString();
    const url = queryString ? `/properties?${queryString}` : '/properties';

    return apiClient.get<PropertiesResponse>(url);
  }

  async getProperty(id: string): Promise<Property> {
    return apiClient.get<Property>(`/properties/${id}`);
  }

  async getFeaturedProperties(limit = 10): Promise<Property[]> {
    return apiClient.get<Property[]>(`/properties/featured?limit=${limit}`);
  }

  async getRecentProperties(limit = 20): Promise<Property[]> {
    return apiClient.get<Property[]>(`/properties/recent?limit=${limit}`);
  }

  async getSavedProperties(): Promise<Property[]> {
    return apiClient.get<Property[]>('/properties/saved');
  }

  async saveProperty(propertyId: string): Promise<void> {
    return apiClient.post(`/properties/${propertyId}/save`);
  }

  async unsaveProperty(propertyId: string): Promise<void> {
    return apiClient.delete(`/properties/${propertyId}/save`);
  }

  async searchProperties(query: string): Promise<Property[]> {
    return apiClient.get<Property[]>(`/properties/search?q=${encodeURIComponent(query)}`);
  }
}

export const propertiesService = new PropertiesService();
