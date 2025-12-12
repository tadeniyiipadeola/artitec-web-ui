import { useQuery } from '@tanstack/react-query';
import { buildersService } from '@/services/api';
import { BuilderProfile } from '@/types/api';

export function useBuilders(page = 1, limit = 20) {
  return useQuery({
    queryKey: ['builders', page, limit],
    queryFn: () => buildersService.getBuilders(page, limit),
  });
}

export function useBuilder(id: string) {
  return useQuery({
    queryKey: ['builder', id],
    queryFn: () => buildersService.getBuilder(id),
    enabled: !!id,
  });
}

export function useFeaturedBuilders(limit = 10) {
  return useQuery({
    queryKey: ['builders', 'featured', limit],
    queryFn: () => buildersService.getFeaturedBuilders(limit),
  });
}

export function useRecommendedBuilders(limit = 5) {
  return useQuery({
    queryKey: ['builders', 'recommended', limit],
    queryFn: () => buildersService.getRecommendedBuilders(limit),
  });
}

export function useFollowedBuilders() {
  return useQuery({
    queryKey: ['builders', 'following'],
    queryFn: () => buildersService.getFollowedBuilders(),
  });
}
