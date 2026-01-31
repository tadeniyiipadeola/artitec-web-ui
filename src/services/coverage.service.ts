import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://100.94.199.71:8000/v1';

export interface CommunityMarker {
  community_id: string;
  name: string;
  city?: string;
  state_province?: string;
  postal_code?: string;
  latitude?: number;
  longitude?: number;
  builder_cards?: BuilderCard[];
  price_range_min?: number;
  price_range_max?: number;
  homes?: number;
}

export interface BuilderCard {
  id: number;
  name?: string;
  subtitle?: string;
  icon?: string;
  is_verified?: boolean;
}

export interface BuilderGroup {
  name: string;
  communities: number;
  listings: number;
  status: 'active' | 'warning' | 'inactive';
}

class CoverageService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use(
      (config) => {
        console.log('[CoverageService] Making request to:', config.url);
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          console.warn('[CoverageService] Received 401 response:', error.config?.url);
        }
        return Promise.reject(error);
      }
    );
  }

  async getCommunities(params?: {
    limit?: number;
    offset?: number;
    q?: string;
    city?: string;
    include?: string;
  }): Promise<CommunityMarker[]> {
    try {
      const response = await this.client.get<CommunityMarker[]>('/profiles/communities/', {
        params: {
          limit: params?.limit || 200,
          offset: params?.offset || 0,
          q: params?.q,
          city: params?.city,
          include: params?.include || 'builder_cards',
        },
      });

      console.log('[CoverageService] Successfully fetched communities:', response.data.length);
      return response.data.filter(
        (community) => community.latitude != null && community.longitude != null
      );
    } catch (error: any) {
      console.error('[CoverageService] Failed to fetch communities:', error.message || error);
      console.error('[CoverageService] Error details:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
      });
      return [];
    }
  }

  async getBuilderGroups(): Promise<BuilderGroup[]> {
    try {
      const communities = await this.getCommunities({ include: 'builder_cards' });

      // Group communities by builder
      const builderMap = new Map<string, { communities: Set<string>; listings: number }>();

      communities.forEach((community) => {
        const listings = community.homes || 0;

        if (community.builder_cards && community.builder_cards.length > 0) {
          community.builder_cards.forEach((builder) => {
            if (builder.name) {
              if (!builderMap.has(builder.name)) {
                builderMap.set(builder.name, { communities: new Set(), listings: 0 });
              }
              const data = builderMap.get(builder.name)!;
              data.communities.add(community.community_id);
              data.listings += listings;
            }
          });
        }
      });

      // Convert to array and sort by number of communities
      const builders = Array.from(builderMap.entries())
        .map(([name, data]) => ({
          name,
          communities: data.communities.size,
          listings: data.listings,
          status: (data.communities.size >= 5
            ? 'active'
            : data.communities.size >= 2
            ? 'warning'
            : 'inactive') as 'active' | 'warning' | 'inactive',
        }))
        .sort((a, b) => b.communities - a.communities);

      console.log('[CoverageService] Successfully grouped builders:', builders.length);
      return builders;
    } catch (error: any) {
      console.error('[CoverageService] Failed to group builders:', error.message || error);
      return [];
    }
  }

  async getCoverageStats(): Promise<{
    total_communities: number;
    total_listings: number;
    total_builders: number;
    states_covered: number;
  }> {
    try {
      const communities = await this.getCommunities({ include: 'builder_cards' });

      const states = new Set(
        communities.map((c) => c.state_province).filter((s): s is string => !!s)
      );

      const builders = new Set(
        communities.flatMap((c) => c.builder_cards?.map((b) => b.name) || []).filter(Boolean)
      );

      const totalListings = communities.reduce((sum, c) => sum + (c.homes || 0), 0);

      return {
        total_communities: communities.length,
        total_listings: totalListings,
        total_builders: builders.size,
        states_covered: states.size,
      };
    } catch (error: any) {
      console.error('[CoverageService] Failed to get coverage stats:', error.message || error);
      return {
        total_communities: 0,
        total_listings: 0,
        total_builders: 0,
        states_covered: 0,
      };
    }
  }
}

export const coverageService = new CoverageService();
