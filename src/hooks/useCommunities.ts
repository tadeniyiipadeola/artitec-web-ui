import { useQuery } from '@tanstack/react-query';
import { communitiesService } from '@/services/api';
import { Community } from '@/types/api';

export function useCommunities(page = 1, limit = 20) {
  return useQuery({
    queryKey: ['communities', page, limit],
    queryFn: () => communitiesService.getCommunities(page, limit),
  });
}

export function useCommunity(id: string) {
  return useQuery({
    queryKey: ['community', id],
    queryFn: () => communitiesService.getCommunity(id),
    enabled: !!id,
  });
}

export function useFeaturedCommunities(limit = 10) {
  return useQuery({
    queryKey: ['communities', 'featured', limit],
    queryFn: () => communitiesService.getFeaturedCommunities(limit),
  });
}
