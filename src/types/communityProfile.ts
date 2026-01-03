/**
 * Type definitions for Community Profile Page
 */

export type Tab = 'feed' | 'about' | 'members' | 'events' | 'media' | 'phases';

export interface FeedPost {
  id: string;
  user: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  imageURL?: string;
  gallery: string[];
  caption: string;
  liked: boolean;
  likeCount: number;
  saved: boolean;
  timestamp: Date;
  commentCount: number;
  community?: string;
}

export interface CommunityMember {
  id: string;
  name: string;
  username: string;
  avatar: string;
  role: 'Resident' | 'HOA Board' | 'Builder' | 'Property Manager' | 'Admin';
  joinedDate: Date;
  verified: boolean;
  postCount: number;
  address?: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  location: string;
  imageURL?: string;
  category: 'Social' | 'Maintenance' | 'Meeting' | 'Holiday' | 'Sports';
  attendeeCount: number;
  maxAttendees?: number;
  isRSVPd: boolean;
  organizer: {
    name: string;
    avatar: string;
  };
}

export interface MediaTag {
  id: string;
  label: string;
  addedBy: {
    name: string;
    avatar: string;
  };
  addedDate: Date;
}

export interface CommunityMedia {
  id: string;
  type: 'photo' | 'video';
  url: string;
  thumbnail?: string;
  title: string;
  uploadedBy: {
    name: string;
    avatar: string;
  };
  uploadedDate: Date;
  views: number;
  category: 'Events' | 'Amenities' | 'Construction' | 'Landscape' | 'Community';
  tags: MediaTag[];
}

export interface DevelopmentPhase {
  id: string;
  name: string;
  status: 'completed' | 'current' | 'upcoming';
  description: string;
  timeline: {
    start: Date;
    end: Date | null;
    completionPercentage: number;
  };
  stats: {
    totalLots: number;
    soldLots: number;
    availableLots: number;
    reservedLots: number;
  };
  siteplan: string;
  builders: {
    name: string;
    logo: string;
    lotsBuilding: number;
    specialties: string[];
  }[];
  floorPlans: {
    id: string;
    name: string;
    image: string;
    sqft: string;
    beds: number;
    baths: number;
    startingPrice: string;
    builder: string;
  }[];
  amenities: string[];
  highlights: string[];
}

export interface CommunityData {
  id: string;
  name: string;
  location: string;
  category: string;
  website: string;
  tagline: string;
  created: string;
  description: string;
  stats: {
    members: string;
    dailyPosts: string;
    support: string;
    followers: string;
  };
  memberCount: number;
  coverType: 'video' | 'images' | 'both';
  coverImages: string[];
  coverVideo: string;
  coverVideoType: 'youtube' | 'file';
  coverImage: string;
  avatar: string;
  isActive: boolean;
  ownerId: string;
}

export interface Guideline {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Builder {
  name: string;
  logo: string;
  homes: number;
  rating: number;
}

export interface LeadershipMember {
  name: string;
  role: string;
  avatar: string;
  verified: boolean;
}
