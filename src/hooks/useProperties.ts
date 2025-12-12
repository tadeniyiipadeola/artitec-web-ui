import { useQuery } from '@tanstack/react-query';
import { propertiesService, PropertyFilters, PaginationParams } from '@/services/api';
import { Property } from '@/types/api';

export function useProperties(filters?: PropertyFilters, pagination?: PaginationParams) {
  return useQuery({
    queryKey: ['properties', filters, pagination],
    queryFn: () => propertiesService.getProperties(filters, pagination),
  });
}

export function useProperty(id: string) {
  return useQuery({
    queryKey: ['property', id],
    queryFn: () => propertiesService.getProperty(id),
    enabled: !!id,
  });
}

export function useFeaturedProperties(limit = 10) {
  return useQuery({
    queryKey: ['properties', 'featured', limit],
    queryFn: () => propertiesService.getFeaturedProperties(limit),
  });
}

export function useRecentProperties(limit = 20) {
  return useQuery({
    queryKey: ['properties', 'recent', limit],
    queryFn: () => propertiesService.getRecentProperties(limit),
  });
}

export function useSavedProperties() {
  return useQuery({
    queryKey: ['properties', 'saved'],
    queryFn: () => propertiesService.getSavedProperties(),
  });
}
