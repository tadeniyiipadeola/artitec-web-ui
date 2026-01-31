/**
 * Shared Community Data
 *
 * This file contains community data that can be reused across the application.
 * Update community information here to sync across all components.
 */

export interface CommunityData {
  id: string;
  name: string;
  avatar?: string;
  location?: string;
  category?: string;
  website?: string;
  tagline?: string;
  created?: string;
  description?: string;
  stats?: {
    members: string;
    dailyPosts: string;
    support: string;
    followers: string;
  };
  memberCount?: number;
  coverType?: 'images' | 'video' | 'both';
  coverImages?: string[];
  coverVideo?: string | null;
  coverVideoType?: 'youtube' | 'file';
  coverImage?: string;
  isActive?: boolean;
  ownerId?: string;
}

export const COMMUNITIES: Record<string, CommunityData> = {
  'CMY-1769127339-KYCXMZ': {
    id: 'CMY-1769127339-KYCXMZ',
    name: 'The Highlands',
    avatar: '/artitec-logo.png',
    location: 'Porter, TX',
    category: 'Residential Development',
    website: 'artitec.io/highlands',
    tagline: 'public community',
    created: 'Oct 2023',
    description: `The Highlands is a vibrant, welcoming community nestled among rolling hills and scenic green spaces. Residents enjoy access to award-winning amenities including a resort-style pool, modern clubhouse, playgrounds, and miles of walking trails.

Founded in late 2023, our mission is to provide a safe, high-quality environment for critique, collaboration, and learning. With a strong sense of neighborly spirit, The Highlands offers year-round events, top-tier builders, and an active community dedicated to enhancing quality of life for all.

We host weekly challenges, monthly meetups, and an annual showcase of our members' best work. Join us to push the boundaries of what is possible in community living.`,
    stats: {
      members: '1.2k',
      dailyPosts: '142',
      support: '24/7',
      followers: '874',
    },
    memberCount: 1248,
    coverType: 'video',
    coverImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564',
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2564',
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2564',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2564',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2564',
    ],
    coverVideo: 'https://www.youtube.com/embed/V43L3yn_uUo?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&enablejsapi=1&hd=1&vq=hd1080&quality=highres',
    coverVideoType: 'youtube',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564',
    isActive: true,
  },
  'CMY-2': {
    id: 'CMY-2',
    name: 'Oak Valley',
    avatar: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2670',
    location: 'Spring, TX',
    category: 'Residential Development',
    website: 'artitec.io/oakvalley',
    tagline: 'public community',
    created: 'Jan 2024',
    description: `Oak Valley is a modern residential community featuring contemporary homes, pristine landscaping, and family-friendly amenities. Our residents enjoy access to state-of-the-art facilities including fitness centers, sports courts, community gardens, and nature trails.

Established in early 2024, Oak Valley is committed to fostering a welcoming environment where neighbors become friends. Our community hosts regular social events, educational workshops, and recreational activities for all ages.

Join us in building a community that values quality, sustainability, and connection. Oak Valley is where modern living meets timeless community values.`,
    stats: {
      members: '856',
      dailyPosts: '98',
      support: '24/7',
      followers: '523',
    },
    memberCount: 856,
    coverType: 'images',
    coverImages: [
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2564',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2564',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2564',
    ],
    coverVideo: null,
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2564',
    isActive: true,
  },
};

// Helper to get all communities as an array
export const getAllCommunities = (): CommunityData[] => {
  return Object.values(COMMUNITIES);
};

// Helper to get a specific community by ID
export const getCommunityById = (id: string): CommunityData | undefined => {
  return COMMUNITIES[id] || COMMUNITIES['CMY-1769127339-KYCXMZ']; // Default to The Highlands
};
