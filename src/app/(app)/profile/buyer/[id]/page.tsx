'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/customer/AuthContext';
import BuyerSideNav from './components/BuyerSideNav';
import BuyerHeader from './components/BuyerHeader';
import {
  Heart,
  Calendar,
  MessageSquare,
  MapPin,
  DollarSign,
  Clock,
  CheckCircle2,
  Bed,
  Bath,
  Square,
  ArrowRight,
  Users,
  UserPlus,
  UserCheck,
  Home,
  Search,
  Bell,
  ArrowLeft,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface BuyerProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  profileImage?: string;
  coverImage?: string;

  // Social Stats
  followers: number;
  following: number;
  joinedDate: string;

  // Home Preferences
  budgetMin: number;
  budgetMax: number;
  bedrooms: number;
  bathrooms: number;
  propertyTypes: string[];
  timeline: string;

  // Financing
  financingStatus: string;
  preApproved: boolean;

  // Location Preferences
  preferredCities: string[];
  maxCommute?: number;

  // Statistics
  savedProperties: number;
  toursScheduled: number;
  toursCompleted: number;
}

interface SavedHome {
  id: string;
  title: string;
  builder: string;
  community: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  image: string;
  savedDate: string;
  status: 'available' | 'pending' | 'sold';
}

interface Tour {
  id: string;
  homeTitle: string;
  builder: string;
  community: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  image: string;
  agent?: string;
}

interface SavedBuilder {
  id: string;
  name: string;
  location: string;
  description: string;
  logo: string;
  homesBuilt: number;
  avgPrice: number;
  savedDate: string;
}

interface SavedCommunity {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  builder: string;
  priceRange: {
    min: number;
    max: number;
  };
  amenities: string[];
  savedDate: string;
}

interface BuilderPlan {
  id: string;
  name: string;
  builder: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  stories: number;
  garage: number;
  basePrice: number;
  image: string;
  description: string;
  features: string[];
  savedDate: string;
}

interface BuyerPost {
  id: string;
  type: 'question' | 'review' | 'photo' | 'experience';
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  timestamp: string;
  tags?: string[];
  relatedHome?: {
    name: string;
    builder: string;
  };
}

type BoardFilter = 'all' | 'properties' | 'plans' | 'communities';

interface Message {
  id: string;
  conversationId: string;
  sender: {
    name: string;
    role: 'buyer' | 'sales_rep' | 'builder' | 'agent' | 'user' | 'community_admin';
    avatar?: string;
  };
  content: string;
  timestamp: string;
  read: boolean;
}

interface Conversation {
  id: string;
  participant: {
    name: string;
    role: 'sales_rep' | 'builder' | 'agent' | 'user' | 'community_admin';
    avatar?: string;
    company?: string;
    communityName?: string;
  };
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

type PropertyType = 'primary' | 'rental' | 'vacation' | 'investment';

interface OwnedProperty {
  id: string;
  title: string;
  propertyType: PropertyType;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  images: string[];
  purchaseDate: string;
  purchasePrice: number;
  currentValue: number;
  isPublic: boolean;
  allowPhotosPublic: boolean;
  description?: string;
  features?: string[];
}

type Tab = 'posts' | 'boards' | 'my-properties' | 'tours' | 'messages' | 'settings';

export default function BuyerProfilePage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('posts');
  const [isFollowing, setIsFollowing] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const [profile, setProfile] = useState<BuyerProfile>({
    id: 'BUYER-1',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bio: '',
    followers: 0,
    following: 0,
    joinedDate: new Date().toISOString(),
    budgetMin: 0,
    budgetMax: 0,
    bedrooms: 3,
    bathrooms: 2,
    propertyTypes: ['single_family'],
    timeline: '3-6_months',
    financingStatus: 'exploring',
    preApproved: false,
    preferredCities: [],
    savedProperties: 0,
    toursScheduled: 0,
    toursCompleted: 0,
  });

  // Board filter state
  const [boardFilter, setBoardFilter] = useState<BoardFilter>('all');

  // Ref for content area to scroll to top on tab change
  const contentAreaRef = useRef<HTMLDivElement>(null);

  // Scroll to top when switching tabs
  useEffect(() => {
    if (contentAreaRef.current) {
      contentAreaRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeTab]);

  // Mock saved homes data
  const [savedHomes] = useState<SavedHome[]>([
    {
      id: '1',
      title: 'The Anderson',
      builder: 'Perry Homes',
      community: 'The Highlands',
      price: 425000,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2850,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      savedDate: '2024-01-15',
      status: 'available',
    },
    {
      id: '2',
      title: 'Modern Craftsman',
      builder: 'Highland Homes',
      community: 'Oak Valley',
      price: 389000,
      bedrooms: 3,
      bathrooms: 2.5,
      sqft: 2450,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      savedDate: '2024-01-12',
      status: 'available',
    },
    {
      id: '3',
      title: 'The Meridian',
      builder: 'Taylor Morrison',
      community: 'Riverstone',
      price: 465000,
      bedrooms: 4,
      bathrooms: 3.5,
      sqft: 3100,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      savedDate: '2024-01-10',
      status: 'pending',
    },
    {
      id: '4',
      title: 'The Savannah',
      builder: 'KB Home',
      community: 'Willow Creek',
      price: 359000,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2200,
      image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&h=600&fit=crop',
      savedDate: '2024-01-14',
      status: 'available',
    },
    {
      id: '5',
      title: 'The Belmont',
      builder: 'Lennar',
      community: 'Cedar Park Estates',
      price: 485000,
      bedrooms: 5,
      bathrooms: 3.5,
      sqft: 3350,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
      savedDate: '2024-01-11',
      status: 'available',
    },
    {
      id: '6',
      title: 'The Hampton',
      builder: 'Pulte Homes',
      community: 'Sunset Ridge',
      price: 412000,
      bedrooms: 4,
      bathrooms: 2.5,
      sqft: 2675,
      image: 'https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?w=800&h=600&fit=crop',
      savedDate: '2024-01-09',
      status: 'available',
    },
  ]);

  // Mock tours data
  const [tours] = useState<Tour[]>([
    {
      id: '1',
      homeTitle: 'The Anderson',
      builder: 'Perry Homes',
      community: 'The Highlands',
      date: '2024-01-20',
      time: '2:00 PM',
      status: 'scheduled',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      agent: 'Sarah Johnson',
    },
    {
      id: '2',
      homeTitle: 'Modern Craftsman',
      builder: 'Highland Homes',
      community: 'Oak Valley',
      date: '2024-01-22',
      time: '10:00 AM',
      status: 'scheduled',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      agent: 'Michael Chen',
    },
    {
      id: '3',
      homeTitle: 'The Madison',
      builder: 'Perry Homes',
      community: 'The Highlands',
      date: '2024-01-08',
      time: '3:00 PM',
      status: 'completed',
      image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop',
      agent: 'Sarah Johnson',
    },
  ]);

  // Mock saved builders data
  const [savedBuilders] = useState<SavedBuilder[]>([
    {
      id: 'BLD-1',
      name: 'Perry Homes',
      location: 'Greater Houston Area',
      description: 'Award-winning builder with over 50 years of experience building quality homes in Texas.',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop',
      homesBuilt: 2500,
      avgPrice: 425000,
      savedDate: '2024-01-10',
    },
    {
      id: 'BLD-2',
      name: 'Highland Homes',
      location: 'Dallas-Fort Worth',
      description: 'Texas-based builder known for innovative designs and energy-efficient homes.',
      logo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&h=100&fit=crop',
      homesBuilt: 1800,
      avgPrice: 389000,
      savedDate: '2024-01-08',
    },
    {
      id: 'BLD-3',
      name: 'Taylor Morrison',
      location: 'Austin Metro',
      description: 'Luxury homebuilder offering premium finishes and smart home technology.',
      logo: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=100&h=100&fit=crop',
      homesBuilt: 1200,
      avgPrice: 495000,
      savedDate: '2024-01-05',
    },
  ]);

  // Mock saved communities data
  const [savedCommunities] = useState<SavedCommunity[]>([
    {
      id: 'CMY-1',
      name: 'The Highlands',
      location: 'Katy, TX',
      description: 'Master-planned community with resort-style amenities and top-rated schools.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      builder: 'Perry Homes',
      priceRange: {
        min: 375000,
        max: 550000,
      },
      amenities: ['Pool', 'Fitness Center', 'Parks', 'Walking Trails'],
      savedDate: '2024-01-12',
    },
    {
      id: 'CMY-2',
      name: 'Oak Valley',
      location: 'Frisco, TX',
      description: 'Family-friendly community near excellent schools and shopping.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      builder: 'Highland Homes',
      priceRange: {
        min: 350000,
        max: 475000,
      },
      amenities: ['Playground', 'Dog Park', 'Community Center'],
      savedDate: '2024-01-09',
    },
    {
      id: 'CMY-3',
      name: 'Riverstone',
      location: 'Round Rock, TX',
      description: 'Luxury community with lakefront views and premium amenities.',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      builder: 'Taylor Morrison',
      priceRange: {
        min: 425000,
        max: 650000,
      },
      amenities: ['Lake Access', 'Clubhouse', 'Tennis Courts', 'Pool'],
      savedDate: '2024-01-06',
    },
    {
      id: 'CMY-4',
      name: 'Willow Creek',
      location: 'Pflugerville, TX',
      description: 'Affordable family community with great schools and easy highway access.',
      image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&h=600&fit=crop',
      builder: 'KB Home',
      priceRange: {
        min: 325000,
        max: 425000,
      },
      amenities: ['Community Pool', 'Parks', 'Bike Trails'],
      savedDate: '2024-01-14',
    },
    {
      id: 'CMY-5',
      name: 'Cedar Park Estates',
      location: 'Cedar Park, TX',
      description: 'Upscale community with modern homes and premium finishes.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
      builder: 'Lennar',
      priceRange: {
        min: 450000,
        max: 625000,
      },
      amenities: ['Resort Pool', 'Spa', 'Gym', 'Event Lawn'],
      savedDate: '2024-01-11',
    },
  ]);

  // Mock builder plans data
  const [builderPlans] = useState<BuilderPlan[]>([
    {
      id: 'PLAN-1',
      name: 'The Anderson',
      builder: 'Perry Homes',
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2850,
      stories: 2,
      garage: 2,
      basePrice: 425000,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      description: 'Open concept design with gourmet kitchen and master suite on main floor.',
      features: ['Open Floor Plan', 'Master Down', 'Game Room', 'Covered Patio'],
      savedDate: '2024-01-15',
    },
    {
      id: 'PLAN-2',
      name: 'Modern Craftsman',
      builder: 'Highland Homes',
      bedrooms: 3,
      bathrooms: 2.5,
      sqft: 2450,
      stories: 2,
      garage: 2,
      basePrice: 389000,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      description: 'Contemporary craftsman with chef\'s kitchen and spa-like master bath.',
      features: ['Chef Kitchen', 'Spa Bath', 'Study', 'Media Room'],
      savedDate: '2024-01-14',
    },
    {
      id: 'PLAN-3',
      name: 'The Meridian',
      builder: 'Taylor Morrison',
      bedrooms: 4,
      bathrooms: 3.5,
      sqft: 3100,
      stories: 2,
      garage: 3,
      basePrice: 465000,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      description: 'Luxury plan with outdoor living space and premium finishes throughout.',
      features: ['Outdoor Kitchen', 'Wine Room', 'Home Office', 'Upstairs Loft'],
      savedDate: '2024-01-13',
    },
    {
      id: 'PLAN-4',
      name: 'The Brookshire',
      builder: 'KB Home',
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1950,
      stories: 1,
      garage: 2,
      basePrice: 329000,
      image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800&h=600&fit=crop',
      description: 'Single-story ranch with split bedroom layout and covered porch.',
      features: ['Single Story', 'Split Bedrooms', 'Covered Porch', 'Breakfast Nook'],
      savedDate: '2024-01-12',
    },
    {
      id: 'PLAN-5',
      name: 'The Stratford',
      builder: 'Lennar',
      bedrooms: 5,
      bathrooms: 4,
      sqft: 3450,
      stories: 2,
      garage: 3,
      basePrice: 525000,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
      description: 'Grand two-story with dual master suites and entertainer\'s kitchen.',
      features: ['Dual Masters', 'Butler Pantry', 'Home Theater', 'Balcony'],
      savedDate: '2024-01-11',
    },
    {
      id: 'PLAN-6',
      name: 'The Charleston',
      builder: 'Pulte Homes',
      bedrooms: 4,
      bathrooms: 2.5,
      sqft: 2675,
      stories: 2,
      garage: 2,
      basePrice: 412000,
      image: 'https://images.unsplash.com/photo-1599427303058-f04cbcf4756f?w=800&h=600&fit=crop',
      description: 'Traditional design with formal dining and spacious family room.',
      features: ['Formal Dining', 'Tech Center', 'Mud Room', 'Garden Bath'],
      savedDate: '2024-01-10',
    },
    {
      id: 'PLAN-7',
      name: 'The Ashford',
      builder: 'David Weekley Homes',
      bedrooms: 3,
      bathrooms: 2.5,
      sqft: 2300,
      stories: 1,
      garage: 2,
      basePrice: 395000,
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
      description: 'Open-concept ranch with extended outdoor living and flex room.',
      features: ['Single Story', 'Flex Room', 'Extended Patio', 'Island Kitchen'],
      savedDate: '2024-01-09',
    },
    {
      id: 'PLAN-8',
      name: 'The Wellington',
      builder: 'Perry Homes',
      bedrooms: 4,
      bathrooms: 3.5,
      sqft: 3275,
      stories: 2,
      garage: 3,
      basePrice: 485000,
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop',
      description: 'Elegant design with circular staircase and luxurious owner\'s retreat.',
      features: ['Circular Staircase', 'Owner Suite', 'Library', 'Game Room'],
      savedDate: '2024-01-08',
    },
  ]);

  // Mock buyer posts data
  const [buyerPosts] = useState<BuyerPost[]>([
    {
      id: 'post-1',
      type: 'question',
      content: 'Looking for recommendations on builders in the Katy area. We\'re interested in new construction homes around $400k. Any suggestions?',
      likes: 12,
      comments: 8,
      timestamp: '2024-01-15',
      tags: ['Katy', 'New Construction', 'Budget'],
    },
    {
      id: 'post-2',
      type: 'photo',
      content: 'Just toured this beautiful model home at The Highlands! The kitchen is amazing. What do you all think?',
      images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop',
      ],
      likes: 24,
      comments: 15,
      timestamp: '2024-01-14',
      relatedHome: {
        name: 'The Anderson',
        builder: 'Perry Homes',
      },
      tags: ['Model Home', 'The Highlands'],
    },
    {
      id: 'post-3',
      type: 'review',
      content: 'Had an excellent tour experience with Sarah from Perry Homes today. She was very knowledgeable and answered all our questions. Highly recommend!',
      likes: 18,
      comments: 6,
      timestamp: '2024-01-13',
      relatedHome: {
        name: 'Perry Homes',
        builder: 'Perry Homes',
      },
      tags: ['Review', 'Perry Homes'],
    },
    {
      id: 'post-4',
      type: 'experience',
      content: 'Quick tip for first-time homebuyers: Don\'t skip the pre-approval process! It made our home search so much easier and gave us confidence when making offers.',
      likes: 31,
      comments: 12,
      timestamp: '2024-01-12',
      tags: ['Tips', 'First Time Buyer'],
    },
    {
      id: 'post-5',
      type: 'photo',
      content: 'Love the master bedroom in this floor plan. The natural light is incredible!',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      ],
      likes: 16,
      comments: 5,
      timestamp: '2024-01-11',
      tags: ['Floor Plan', 'Master Bedroom'],
    },
    {
      id: 'post-6',
      type: 'question',
      content: 'Anyone have experience with Highland Homes? Looking at their communities in the DFW area. Would love to hear your thoughts!',
      likes: 9,
      comments: 14,
      timestamp: '2024-01-10',
      tags: ['Highland Homes', 'DFW'],
    },
    {
      id: 'post-7',
      type: 'photo',
      content: 'Visited Oak Valley community today. The amenities are top-notch! Here are some photos from the clubhouse and pool area.',
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&h=600&fit=crop',
      ],
      likes: 28,
      comments: 11,
      timestamp: '2024-01-09',
      tags: ['Oak Valley', 'Amenities'],
    },
    {
      id: 'post-8',
      type: 'review',
      content: 'Attended an open house at Riverstone yesterday. The quality of construction is impressive, and the community layout is well planned. Definitely on our shortlist!',
      likes: 14,
      comments: 7,
      timestamp: '2024-01-08',
      relatedHome: {
        name: 'Riverstone',
        builder: 'Taylor Morrison',
      },
      tags: ['Riverstone', 'Open House'],
    },
  ]);

  // Mock owned properties data
  const [ownedProperties, setOwnedProperties] = useState<OwnedProperty[]>([
    {
      id: 'owned-1',
      title: 'My Home in The Highlands',
      propertyType: 'primary',
      address: {
        street: '1234 Maple Drive',
        city: 'Houston',
        state: 'TX',
        zip: '77001',
      },
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2850,
      images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      ],
      purchaseDate: '2023-06-15',
      purchasePrice: 425000,
      currentValue: 475000,
      isPublic: false,
      allowPhotosPublic: true,
      description: 'Beautiful 4-bedroom home in The Highlands community. Features include open floor plan, gourmet kitchen, and spacious backyard.',
      features: ['Open Floor Plan', 'Gourmet Kitchen', 'Master Suite', 'Large Backyard', 'Two-Car Garage'],
    },
    {
      id: 'owned-2',
      title: 'Investment Property - Oak Valley',
      propertyType: 'rental',
      address: {
        street: '5678 Oak Street',
        city: 'Austin',
        state: 'TX',
        zip: '78701',
      },
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1850,
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop',
      ],
      purchaseDate: '2022-03-10',
      purchasePrice: 325000,
      currentValue: 395000,
      isPublic: true,
      allowPhotosPublic: true,
      description: 'Charming 3-bedroom home perfect for rental investment. Recently renovated with modern finishes.',
      features: ['Recently Renovated', 'Modern Kitchen', 'Updated Bathrooms', 'Hardwood Floors'],
    },
  ]);

  // Mock conversations data
  const [conversations] = useState<Conversation[]>([
    {
      id: 'conv-1',
      participant: {
        name: 'Sarah Johnson',
        role: 'sales_rep',
        company: 'Perry Homes',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      },
      lastMessage: 'The Anderson floor plan would be perfect for your family! Would you like to schedule a tour?',
      lastMessageTime: '2 hours ago',
      unreadCount: 2,
      messages: [
        {
          id: 'msg-1',
          conversationId: 'conv-1',
          sender: { name: 'John Doe', role: 'buyer' },
          content: 'Hi Sarah, I\'m interested in the new homes in The Highlands community.',
          timestamp: '2024-01-15 10:30 AM',
          read: true,
        },
        {
          id: 'msg-2',
          conversationId: 'conv-1',
          sender: { name: 'Sarah Johnson', role: 'sales_rep', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
          content: 'Hello! I\'d be happy to help you. We have several beautiful homes available in The Highlands. What size home are you looking for?',
          timestamp: '2024-01-15 10:45 AM',
          read: true,
        },
        {
          id: 'msg-3',
          conversationId: 'conv-1',
          sender: { name: 'John Doe', role: 'buyer' },
          content: 'We need at least 3 bedrooms, preferably 4. Budget around $400k-$450k.',
          timestamp: '2024-01-15 11:00 AM',
          read: true,
        },
        {
          id: 'msg-4',
          conversationId: 'conv-1',
          sender: { name: 'Sarah Johnson', role: 'sales_rep', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
          content: 'Perfect! I have just what you\'re looking for. The Anderson floor plan is 4 bed, 3 bath, 2,850 sq ft and priced at $425,000.',
          timestamp: '2024-01-15 11:15 AM',
          read: true,
        },
        {
          id: 'msg-5',
          conversationId: 'conv-1',
          sender: { name: 'Sarah Johnson', role: 'sales_rep', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
          content: 'The Anderson floor plan would be perfect for your family! Would you like to schedule a tour?',
          timestamp: '2024-01-15 2:30 PM',
          read: false,
        },
      ],
    },
    {
      id: 'conv-2',
      participant: {
        name: 'Michael Chen',
        role: 'agent',
        company: 'Highland Homes',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      },
      lastMessage: 'I can offer you a special incentive package on this property.',
      lastMessageTime: '1 day ago',
      unreadCount: 0,
      messages: [
        {
          id: 'msg-6',
          conversationId: 'conv-2',
          sender: { name: 'John Doe', role: 'buyer' },
          content: 'Hello, I saw the Modern Craftsman listing. Is it still available?',
          timestamp: '2024-01-14 3:00 PM',
          read: true,
        },
        {
          id: 'msg-7',
          conversationId: 'conv-2',
          sender: { name: 'Michael Chen', role: 'agent', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
          content: 'Yes it is! This home in Oak Valley is move-in ready. Would you like to see it this weekend?',
          timestamp: '2024-01-14 3:20 PM',
          read: true,
        },
        {
          id: 'msg-8',
          conversationId: 'conv-2',
          sender: { name: 'Michael Chen', role: 'agent', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
          content: 'I can offer you a special incentive package on this property.',
          timestamp: '2024-01-14 4:00 PM',
          read: true,
        },
      ],
    },
    {
      id: 'conv-3',
      participant: {
        name: 'David Martinez',
        role: 'builder',
        company: 'Taylor Morrison',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      },
      lastMessage: 'We\'re hosting an open house this Saturday from 1-4 PM.',
      lastMessageTime: '3 days ago',
      unreadCount: 0,
      messages: [
        {
          id: 'msg-9',
          conversationId: 'conv-3',
          sender: { name: 'David Martinez', role: 'builder', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
          content: 'Hi John! I noticed you saved The Meridian floor plan. I wanted to reach out personally.',
          timestamp: '2024-01-12 10:00 AM',
          read: true,
        },
        {
          id: 'msg-10',
          conversationId: 'conv-3',
          sender: { name: 'David Martinez', role: 'builder', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
          content: 'We\'re hosting an open house this Saturday from 1-4 PM. Would love to have you visit!',
          timestamp: '2024-01-12 10:05 AM',
          read: true,
        },
      ],
    },
    {
      id: 'conv-4',
      participant: {
        name: 'Jennifer Williams',
        role: 'sales_rep',
        company: 'KB Home',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      },
      lastMessage: 'Great! I\'ll send you the financing options right away.',
      lastMessageTime: '5 hours ago',
      unreadCount: 0,
      messages: [
        {
          id: 'msg-11',
          conversationId: 'conv-4',
          sender: { name: 'John Doe', role: 'buyer' },
          content: 'Hi Jennifer, I attended the open house at Sunset Ridge last weekend. Can you tell me more about the financing options?',
          timestamp: '2024-01-15 9:00 AM',
          read: true,
        },
        {
          id: 'msg-12',
          conversationId: 'conv-4',
          sender: { name: 'Jennifer Williams', role: 'sales_rep', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
          content: 'Hi John! Thanks for visiting us. We offer several financing options including FHA, VA, and conventional loans. What type of financing are you interested in?',
          timestamp: '2024-01-15 9:15 AM',
          read: true,
        },
        {
          id: 'msg-13',
          conversationId: 'conv-4',
          sender: { name: 'John Doe', role: 'buyer' },
          content: 'I\'m looking at conventional loans. What\'s the current interest rate?',
          timestamp: '2024-01-15 9:30 AM',
          read: true,
        },
        {
          id: 'msg-14',
          conversationId: 'conv-4',
          sender: { name: 'Jennifer Williams', role: 'sales_rep', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
          content: 'Great! I\'ll send you the financing options right away. Our preferred lenders are offering competitive rates around 6.5% for qualified buyers.',
          timestamp: '2024-01-15 9:45 AM',
          read: true,
        },
      ],
    },
    {
      id: 'conv-5',
      participant: {
        name: 'The Highlands Community',
        role: 'community_admin',
        communityName: 'The Highlands',
        avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop',
      },
      lastMessage: 'Welcome to The Highlands! We\'re excited to have you join our community.',
      lastMessageTime: '1 day ago',
      unreadCount: 1,
      messages: [
        {
          id: 'msg-15',
          conversationId: 'conv-5',
          sender: { name: 'The Highlands Community', role: 'community_admin', avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop' },
          content: 'Welcome to The Highlands! We\'re excited to have you join our community. Feel free to ask us any questions about the neighborhood, amenities, or upcoming events.',
          timestamp: '2024-01-14 2:00 PM',
          read: false,
        },
      ],
    },
    {
      id: 'conv-6',
      participant: {
        name: 'Emily Rodriguez',
        role: 'user',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
      },
      lastMessage: 'Yes! It\'s been great so far. The schools are excellent.',
      lastMessageTime: '2 days ago',
      unreadCount: 0,
      messages: [
        {
          id: 'msg-16',
          conversationId: 'conv-6',
          sender: { name: 'John Doe', role: 'buyer' },
          content: 'Hi Emily! I saw your post about living in Oak Valley. How do you like the neighborhood?',
          timestamp: '2024-01-13 4:00 PM',
          read: true,
        },
        {
          id: 'msg-17',
          conversationId: 'conv-6',
          sender: { name: 'Emily Rodriguez', role: 'user', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
          content: 'Hi John! We love it here! The community is very family-friendly and the amenities are fantastic. We moved in 6 months ago.',
          timestamp: '2024-01-13 4:30 PM',
          read: true,
        },
        {
          id: 'msg-18',
          conversationId: 'conv-6',
          sender: { name: 'John Doe', role: 'buyer' },
          content: 'That\'s great to hear! How are the schools in the area? We have two kids.',
          timestamp: '2024-01-13 5:00 PM',
          read: true,
        },
        {
          id: 'msg-19',
          conversationId: 'conv-6',
          sender: { name: 'Emily Rodriguez', role: 'user', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
          content: 'Yes! It\'s been great so far. The schools are excellent. Oak Valley Elementary is rated 9/10 and the middle school is brand new.',
          timestamp: '2024-01-13 5:15 PM',
          read: true,
        },
      ],
    },
    {
      id: 'conv-7',
      participant: {
        name: 'Riverstone Community',
        role: 'community_admin',
        communityName: 'Riverstone',
        avatar: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=100&h=100&fit=crop',
      },
      lastMessage: 'Join us for our monthly community BBQ this Saturday at 5 PM!',
      lastMessageTime: '3 days ago',
      unreadCount: 0,
      messages: [
        {
          id: 'msg-20',
          conversationId: 'conv-7',
          sender: { name: 'Riverstone Community', role: 'community_admin', avatar: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=100&h=100&fit=crop' },
          content: 'Hello! Thank you for your interest in Riverstone. We have exciting news to share with our prospective residents!',
          timestamp: '2024-01-12 11:00 AM',
          read: true,
        },
        {
          id: 'msg-21',
          conversationId: 'conv-7',
          sender: { name: 'Riverstone Community', role: 'community_admin', avatar: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=100&h=100&fit=crop' },
          content: 'Join us for our monthly community BBQ this Saturday at 5 PM! It\'s a great opportunity to meet current residents and learn more about life at Riverstone.',
          timestamp: '2024-01-12 11:05 AM',
          read: true,
        },
      ],
    },
    {
      id: 'conv-8',
      participant: {
        name: 'Marcus Thompson',
        role: 'user',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      },
      lastMessage: 'Happy to help! Feel free to reach out if you have more questions.',
      lastMessageTime: '4 days ago',
      unreadCount: 0,
      messages: [
        {
          id: 'msg-22',
          conversationId: 'conv-8',
          sender: { name: 'John Doe', role: 'buyer' },
          content: 'Hey Marcus! I saw your review of Perry Homes. Did you end up buying from them?',
          timestamp: '2024-01-11 1:00 PM',
          read: true,
        },
        {
          id: 'msg-23',
          conversationId: 'conv-8',
          sender: { name: 'Marcus Thompson', role: 'user', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
          content: 'Yes! We closed on our home last month. The whole process was smooth and the quality is outstanding.',
          timestamp: '2024-01-11 1:30 PM',
          read: true,
        },
        {
          id: 'msg-24',
          conversationId: 'conv-8',
          sender: { name: 'John Doe', role: 'buyer' },
          content: 'That\'s awesome! Any tips for negotiating with them?',
          timestamp: '2024-01-11 2:00 PM',
          read: true,
        },
        {
          id: 'msg-25',
          conversationId: 'conv-8',
          sender: { name: 'Marcus Thompson', role: 'user', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
          content: 'They were pretty flexible on upgrades. Ask about their current incentives - we got free granite countertops! Happy to help! Feel free to reach out if you have more questions.',
          timestamp: '2024-01-11 2:15 PM',
          read: true,
        },
      ],
    },
  ]);

  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);

  // Toggle property privacy
  const togglePropertyPrivacy = (propertyId: string) => {
    setOwnedProperties(prev =>
      prev.map(prop =>
        prop.id === propertyId ? { ...prop, isPublic: !prop.isPublic } : prop
      )
    );
  };

  // Toggle photo privacy
  const togglePhotoPrivacy = (propertyId: string) => {
    setOwnedProperties(prev =>
      prev.map(prop =>
        prop.id === propertyId ? { ...prop, allowPhotosPublic: !prop.allowPhotosPublic } : prop
      )
    );
  };

  // Get property type badge styling
  const getPropertyTypeBadge = (type: PropertyType) => {
    switch (type) {
      case 'primary':
        return {
          label: 'Primary Residence',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          textColor: 'text-blue-700'
        };
      case 'rental':
        return {
          label: 'Rental Property',
          bgColor: 'bg-purple-50',
          borderColor: 'border-purple-200',
          textColor: 'text-purple-700'
        };
      case 'vacation':
        return {
          label: 'Vacation Home',
          bgColor: 'bg-teal-50',
          borderColor: 'border-teal-200',
          textColor: 'text-teal-700'
        };
      case 'investment':
        return {
          label: 'Investment Property',
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-200',
          textColor: 'text-amber-700'
        };
    }
  };

  useEffect(() => {
    // Skip auth check in development mode for testing
    if (process.env.NODE_ENV === 'development') {
      loadProfile();
      return;
    }

    if (!user) {
      router.push('/login');
      return;
    }

    const isTestUser = user.email === 'testuser@example.com';

    if (user.role !== 'buyer' && !isTestUser) {
      router.push(`/feed/${user.role}`);
      return;
    }

    loadProfile();
  }, [user, router]);

  const loadProfile = async () => {
    try {
      // Use mock data for now
      setProfile({
        id: 'BUYER-1',
        firstName: user?.name?.split(' ')[0] || 'John',
        lastName: user?.name?.split(' ')[1] || 'Doe',
        email: user?.email || 'john.doe@example.com',
        phone: '(555) 123-4567',
        bio: 'Looking for my dream home in a family-friendly neighborhood with great schools.',
        profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
        coverImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=400&fit=crop',
        followers: 248,
        following: 156,
        joinedDate: 'January 2024',
        budgetMin: 300000,
        budgetMax: 500000,
        bedrooms: 3,
        bathrooms: 2,
        propertyTypes: ['single_family', 'townhouse'],
        timeline: '3-6_months',
        financingStatus: 'pre_approved',
        preApproved: true,
        preferredCities: ['Austin', 'Round Rock', 'Cedar Park'],
        maxCommute: 30,
        savedProperties: 12,
        toursScheduled: 5,
        toursCompleted: 8,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const buyerName = `${profile.firstName} ${profile.lastName}`;

  const themeClasses = {
    mainBg: theme === 'light' ? 'bg-white' : 'bg-black',
    coverGradient: theme === 'light'
      ? 'bg-gradient-to-t from-white via-white/40 to-gray-900/30'
      : 'bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/30',
    avatarRing: theme === 'light' ? 'bg-zinc-100 ring-white' : 'bg-zinc-800 ring-zinc-950',
    headingText: theme === 'light' ? 'text-gray-900' : 'text-white',
    bodyText: theme === 'light' ? 'text-gray-600' : 'text-zinc-400',
    metaText: theme === 'light' ? 'text-gray-600' : 'text-zinc-400',
    iconColor: theme === 'light' ? 'text-gray-500' : 'text-zinc-500',
    emphasisText: theme === 'light' ? 'text-gray-900' : 'text-zinc-200',
    cardBg: theme === 'light' ? 'bg-white border-gray-200' : 'bg-zinc-900/50 border-zinc-800',
    cardBorder: theme === 'light' ? 'border-gray-100' : 'border-zinc-800',
    tabBorder: theme === 'light' ? 'border-gray-200' : 'border-zinc-800',
    tabBg: theme === 'light' ? 'bg-white/80' : 'bg-zinc-950/80',
    tabInactive: theme === 'light' ? 'text-gray-500 hover:text-gray-900' : 'text-zinc-500 hover:text-zinc-300',
    tabBadge: theme === 'light' ? 'bg-gray-100 text-gray-600' : 'bg-zinc-800 text-zinc-400',
    buttonPrimary: theme === 'light'
      ? 'bg-white hover:bg-gray-50 text-gray-900 border-gray-300 hover:border-gray-400'
      : 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700 hover:border-zinc-600',
  };

  return (
    <div className={`flex h-screen overflow-hidden ${themeClasses.mainBg}`}>
      {/* Sidebar */}
      <BuyerSideNav
        user={user}
        activePage={activeTab}
        currentBuyer={profile}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content */}
      <main className={`flex-1 flex flex-col h-full overflow-hidden ${themeClasses.mainBg} relative`}>
        {/* Top Navigation */}
        <header className="absolute top-0 left-0 right-0 z-30 h-16 px-8 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 pointer-events-auto">
            <Link
              href="/feed"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
            >
              <ArrowLeft size={16} />
            </Link>
            <span className="text-sm text-white/80 font-medium drop-shadow-md">Buyer Profiles</span>
          </div>

          <div className="flex items-center gap-3 pointer-events-auto">
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="px-3 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 text-white rounded-full text-xs font-medium hover:bg-zinc-800 transition-colors"
              title="Toggle Theme"
            >
              {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
            </button>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-2.5 text-zinc-400" />
              <input
                type="text"
                placeholder="Search profiles..."
                className="bg-black/40 backdrop-blur-md border border-white/10 text-sm text-white rounded-full pl-9 pr-4 py-2 w-64 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all placeholder:text-zinc-400"
              />
            </div>
            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors">
              <Bell size={16} />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div ref={contentAreaRef} className="flex-1 overflow-y-auto scroll-smooth">
          {/* Cover Image */}
          <div className="h-80 w-full relative">
            <Image
              src={profile.coverImage || 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1920&h=400&fit=crop'}
              alt="Cover"
              width={1920}
              height={320}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 ${themeClasses.coverGradient}`}></div>
          </div>

          {/* Profile Content Container */}
          <div className="max-w-7xl mx-auto px-8 pb-12">
            {/* Header Card */}
            <div className="relative -mt-20 mb-8 flex flex-col md:flex-row items-end gap-6 z-10">
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className={`w-40 h-40 rounded-full p-1.5 ring-4 ${themeClasses.avatarRing} overflow-hidden shadow-2xl`}>
                  {profile.profileImage ? (
                    <Image
                      src={profile.profileImage}
                      alt={`${profile.firstName} ${profile.lastName}`}
                      width={160}
                      height={160}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 flex items-center justify-center text-white text-4xl font-bold">
                      {profile.firstName?.charAt(0)}
                      {profile.lastName?.charAt(0)}
                    </div>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 pb-2">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className={`text-4xl font-semibold ${themeClasses.headingText} tracking-tight`}>
                    {profile.firstName} {profile.lastName}
                  </h1>
                </div>
                <p className={`text-lg ${themeClasses.bodyText} font-medium mb-2`}>
                  {profile.bio || 'Home Buyer'}
                </p>

                <div className={`flex items-center gap-6 mt-4 text-sm font-medium ${themeClasses.metaText}`}>
                  <div className="flex items-center gap-2">
                    <Users size={16} className={themeClasses.iconColor} />
                    <span className={themeClasses.emphasisText}>{profile.followers}</span> Followers
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className={themeClasses.iconColor} />
                    <span>Joined {profile.joinedDate}</span>
                  </div>
                  {profile.preferredCities && profile.preferredCities.length > 0 && (
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className={themeClasses.iconColor} />
                      <span>{profile.preferredCities[0]}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pb-4">
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`h-10 px-5 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-all border shadow-sm ${themeClasses.buttonPrimary}`}
                >
                  {isFollowing ? (
                    <>
                      <UserCheck size={16} />
                      Following
                    </>
                  ) : (
                    <>
                      <UserPlus size={16} />
                      Follow
                    </>
                  )}
                </button>
                <button className="h-10 px-5 bg-brand-400 hover:bg-brand-500 text-brand-950 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(245,196,48,0.2)]">
                  <MessageSquare size={16} />
                  Message
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className={`border-b ${themeClasses.tabBorder} mb-8 sticky top-0 ${themeClasses.tabBg} backdrop-blur-xl z-20 pt-2 -mx-8 px-8`}>
              <div className="flex items-center gap-8">
                <button
                  onClick={() => setActiveTab('posts')}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === 'posts'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  Posts
                </button>
                <button
                  onClick={() => setActiveTab('boards')}
                  className={`pb-3 text-sm font-medium transition-colors relative ${
                    activeTab === 'boards'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  Boards
                  {savedHomes.length + builderPlans.length + savedCommunities.length > 0 && (
                    <span className="ml-2 text-[10px] bg-brand-400/10 text-brand-400 px-1.5 py-0.5 rounded-full">
                      {savedHomes.length + builderPlans.length + savedCommunities.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('my-properties')}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === 'my-properties'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  My Properties
                  {ownedProperties.length > 0 && (
                    <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded-full ${themeClasses.tabBadge}`}>
                      {ownedProperties.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('tours')}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === 'tours'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  Tours
                  {tours.filter(t => t.status === 'scheduled').length > 0 && (
                    <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded-full ${themeClasses.tabBadge}`}>
                      {tours.filter(t => t.status === 'scheduled').length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('messages')}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === 'messages'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  Messages
                </button>
              </div>
            </div>

            {/* Posts Tab - Buyer Feed */}
            {activeTab === 'posts' && (
              <div className="space-y-6">
                {/* Feed Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className={`text-2xl font-bold ${themeClasses.headingText}`}>My Posts</h2>
                    <p className={`text-sm mt-1 ${themeClasses.metaText}`}>{buyerPosts.length} posts shared with the community</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-400 text-brand-950 rounded-lg hover:bg-brand-500 transition-colors font-medium">
                    <MessageSquare size={18} />
                    Create Post
                  </button>
                </div>

                {/* Posts Masonry Grid */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                  {buyerPosts.map((post) => (
                    <div
                      key={post.id}
                      className={`rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group break-inside-avoid mb-6 ${themeClasses.cardBg} ${themeClasses.cardBorder}`}
                    >
                      {/* Post Type Badge */}
                      <div className={`px-5 pt-4 pb-3 border-b ${themeClasses.cardBorder}`}>
                        <div className="flex items-center justify-between">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                              post.type === 'question'
                                ? theme === 'light' ? 'bg-blue-100 text-blue-700' : 'bg-blue-500/20 text-blue-400'
                                : post.type === 'review'
                                ? theme === 'light' ? 'bg-green-100 text-green-700' : 'bg-green-500/20 text-green-400'
                                : post.type === 'photo'
                                ? theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-purple-500/20 text-purple-400'
                                : theme === 'light' ? 'bg-orange-100 text-orange-700' : 'bg-orange-500/20 text-orange-400'
                            }`}
                          >
                            {post.type === 'question' && 'Question'}
                            {post.type === 'review' && 'Review'}
                            {post.type === 'photo' && 'Photos'}
                            {post.type === 'experience' && 'Experience'}
                          </span>
                          <span className={`text-xs ${themeClasses.metaText}`}>{post.timestamp}</span>
                        </div>
                      </div>

                      {/* Post Images (if photo post) */}
                      {post.images && post.images.length > 0 && (
                        <div
                          className={`relative ${
                            post.images.length === 1
                              ? 'aspect-[4/3]'
                              : post.images.length === 2
                              ? 'h-52 grid grid-cols-2 gap-1'
                              : 'h-60 grid grid-cols-2 gap-1'
                          }`}
                        >
                          {post.images.length === 1 ? (
                            <Image
                              src={post.images[0]}
                              alt="Post image"
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <>
                              {post.images.slice(0, 3).map((img, idx) => (
                                <div
                                  key={idx}
                                  className={`relative ${
                                    post.images!.length === 3 && idx === 0 ? 'col-span-2 h-28' : 'h-full'
                                  }`}
                                >
                                  <Image
                                    src={img}
                                    alt={`Post image ${idx + 1}`}
                                    fill
                                    className="object-cover"
                                  />
                                  {post.images!.length > 3 && idx === 2 && (
                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                      <span className="text-white text-xl font-bold">
                                        +{post.images!.length - 3}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </>
                          )}
                        </div>
                      )}

                      {/* Post Content */}
                      <div className="px-5 py-4">
                        <p className={`text-sm leading-relaxed ${themeClasses.bodyText}`}>
                          {post.content}
                        </p>

                        {/* Related Home */}
                        {post.relatedHome && (
                          <div className={`mt-3 p-3 rounded-lg ${theme === 'light' ? 'bg-gray-50 border border-gray-200' : 'bg-white/5 border border-white/10'}`}>
                            <p className={`text-xs font-medium mb-1 ${themeClasses.metaText}`}>Related to</p>
                            <p className={`text-sm font-semibold ${themeClasses.headingText}`}>{post.relatedHome.name}</p>
                            <p className={`text-xs ${themeClasses.metaText}`}>{post.relatedHome.builder}</p>
                          </div>
                        )}

                        {/* Tags */}
                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {post.tags.map((tag, idx) => (
                              <span
                                key={idx}
                                className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${theme === 'light' ? 'bg-gray-100 text-gray-700' : 'bg-white/10 text-gray-300'}`}
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Post Engagement */}
                      <div className={`px-5 py-3 border-t flex items-center justify-between text-sm ${themeClasses.cardBorder}`}>
                        <button className={`flex items-center gap-2 hover:text-brand-400 transition-colors ${themeClasses.metaText}`}>
                          <Heart size={18} />
                          <span className="font-medium">{post.likes}</span>
                        </button>
                        <button className={`flex items-center gap-2 hover:text-brand-400 transition-colors ${themeClasses.metaText}`}>
                          <MessageSquare size={18} />
                          <span className="font-medium">{post.comments}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Empty State (if no posts) */}
                {buyerPosts.length === 0 && (
                  <div className={`rounded-xl shadow-sm p-12 text-center ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${theme === 'light' ? 'bg-gray-100' : 'bg-white/5'}`}>
                      <MessageSquare size={32} className={themeClasses.metaText} />
                    </div>
                    <h3 className={`text-lg font-bold mb-2 ${themeClasses.headingText}`}>No posts yet</h3>
                    <p className={`text-sm mb-6 max-w-md mx-auto ${themeClasses.metaText}`}>
                      Share your home buying journey, ask questions, or post reviews to connect with the community.
                    </p>
                    <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-400 text-brand-950 rounded-lg hover:bg-brand-500 transition-colors font-medium">
                      <MessageSquare size={18} />
                      Create Your First Post
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Boards Tab */}
            {activeTab === 'boards' && (
              <div className="space-y-8">
                {/* Header */}
                <div>
                  <h2 className={`text-3xl font-bold mb-2 ${themeClasses.headingText}`}>Saved</h2>
                  <p className={themeClasses.metaText}>
                    {savedHomes.length + builderPlans.length + savedCommunities.length} items saved across all categories
                  </p>
                </div>

                {/* Category Filter Pills */}
                <div className="flex items-center gap-3 flex-wrap">
                  <button
                    onClick={() => setBoardFilter('all')}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                      boardFilter === 'all'
                        ? theme === 'light' ? 'bg-gray-900 text-white shadow-md' : 'bg-white text-gray-900 shadow-md'
                        : theme === 'light' ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    All ({savedHomes.length + builderPlans.length + savedCommunities.length})
                  </button>
                  <button
                    onClick={() => setBoardFilter('properties')}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                      boardFilter === 'properties'
                        ? theme === 'light' ? 'bg-gray-900 text-white shadow-md' : 'bg-white text-gray-900 shadow-md'
                        : theme === 'light' ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    Properties ({savedHomes.length})
                  </button>
                  <button
                    onClick={() => setBoardFilter('plans')}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                      boardFilter === 'plans'
                        ? theme === 'light' ? 'bg-gray-900 text-white shadow-md' : 'bg-white text-gray-900 shadow-md'
                        : theme === 'light' ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    Floor Plans ({builderPlans.length})
                  </button>
                  <button
                    onClick={() => setBoardFilter('communities')}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                      boardFilter === 'communities'
                        ? theme === 'light' ? 'bg-gray-900 text-white shadow-md' : 'bg-white text-gray-900 shadow-md'
                        : theme === 'light' ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    Communities ({savedCommunities.length})
                  </button>
                </div>

                {/* All Items Grid */}
                {boardFilter === 'all' && (savedHomes.length + builderPlans.length + savedCommunities.length > 0) && (
                  <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                    {[
                      ...savedHomes.map(item => ({ ...item, itemType: 'property' as const })),
                      ...builderPlans.map(item => ({ ...item, itemType: 'plan' as const })),
                      ...savedCommunities.map(item => ({ ...item, itemType: 'community' as const })),
                    ]
                      .sort((a, b) => new Date(b.savedDate).getTime() - new Date(a.savedDate).getTime())
                      .map((item) => {
                        if (item.itemType === 'property') {
                          const home = item as SavedHome & { itemType: 'property' };
                          return (
                            <div key={`property-${home.id}`} className="break-inside-avoid mb-6">
                              <HomeCard home={home} />
                            </div>
                          );
                        }

                        if (item.itemType === 'plan') {
                          const plan = item as BuilderPlan & { itemType: 'plan' };
                          return (
                            <div key={`plan-${plan.id}`} className={`rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group break-inside-avoid mb-6 ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                              <div className="relative h-48">
                                <Image
                                  src={plan.image}
                                  alt={plan.name}
                                  fill
                                  className="object-cover"
                                />
                                <div className="absolute top-3 right-3">
                                  <button className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors ${theme === 'light' ? 'bg-white hover:bg-gray-50' : 'bg-gray-800 hover:bg-gray-700'}`}>
                                    <Heart size={18} className="text-brand-400 fill-brand-400" />
                                  </button>
                                </div>
                                <div className="absolute top-3 left-3">
                                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${theme === 'light' ? 'bg-blue-100 text-blue-700' : 'bg-blue-500/20 text-blue-400'}`}>
                                    Floor Plan
                                  </span>
                                </div>
                              </div>
                              <div className="p-5">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h3 className={`text-lg font-bold ${themeClasses.headingText}`}>{plan.name}</h3>
                                    <p className={`text-sm ${themeClasses.metaText}`}>{plan.builder}</p>
                                  </div>
                                </div>
                                <p className={`text-sm mb-3 ${themeClasses.metaText}`}>{plan.description}</p>
                                <div className={`flex items-center gap-4 text-sm mb-3 ${themeClasses.metaText}`}>
                                  <div className="flex items-center gap-1">
                                    <Bed size={16} />
                                    <span>{plan.bedrooms}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Bath size={16} />
                                    <span>{plan.bathrooms}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Square size={16} />
                                    <span>{plan.sqft.toLocaleString()} sqft</span>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-1.5 mb-3">
                                  {plan.features.slice(0, 3).map((feature, idx) => (
                                    <span key={idx} className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${theme === 'light' ? 'bg-gray-100 text-gray-700' : 'bg-white/10 text-gray-300'}`}>
                                      {feature}
                                    </span>
                                  ))}
                                  {plan.features.length > 3 && (
                                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${theme === 'light' ? 'bg-gray-100 text-gray-700' : 'bg-white/10 text-gray-300'}`}>
                                      +{plan.features.length - 3}
                                    </span>
                                  )}
                                </div>
                                <div className={`flex items-center justify-between pt-3 border-t ${themeClasses.cardBorder}`}>
                                  <span className={`text-xl font-bold ${themeClasses.headingText}`}>{formatCurrency(plan.basePrice)}</span>
                                  <span className={`text-xs ${themeClasses.metaText}`}>Base price</span>
                                </div>
                              </div>
                            </div>
                          );
                        }

                        if (item.itemType === 'community') {
                          const community = item as SavedCommunity & { itemType: 'community' };
                          return (
                            <div key={`community-${community.id}`} className={`rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group break-inside-avoid mb-6 ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                              <div className="relative h-48">
                                <Image
                                  src={community.image}
                                  alt={community.name}
                                  fill
                                  className="object-cover"
                                />
                                <div className="absolute top-3 right-3">
                                  <button className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors ${theme === 'light' ? 'bg-white hover:bg-gray-50' : 'bg-gray-800 hover:bg-gray-700'}`}>
                                    <Heart size={18} className="text-brand-400 fill-brand-400" />
                                  </button>
                                </div>
                                <div className="absolute top-3 left-3">
                                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${theme === 'light' ? 'bg-green-100 text-green-700' : 'bg-green-500/20 text-green-400'}`}>
                                    Community
                                  </span>
                                </div>
                              </div>
                              <div className="p-5">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h3 className={`text-lg font-bold ${themeClasses.headingText}`}>{community.name}</h3>
                                    <p className={`text-sm flex items-center gap-1 ${themeClasses.metaText}`}>
                                      <MapPin size={14} />
                                      {community.location}
                                    </p>
                                  </div>
                                </div>
                                <p className={`text-sm mb-3 ${themeClasses.metaText}`}>{community.description}</p>
                                <p className={`text-xs mb-2 ${themeClasses.metaText}`}>by {community.builder}</p>
                                <div className="flex flex-wrap gap-1.5 mb-3">
                                  {community.amenities.map((amenity, idx) => (
                                    <span key={idx} className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${theme === 'light' ? 'bg-green-50 text-green-700' : 'bg-green-500/10 text-green-400'}`}>
                                      {amenity}
                                    </span>
                                  ))}
                                </div>
                                <div className={`flex items-center justify-between pt-3 border-t ${themeClasses.cardBorder}`}>
                                  <div>
                                    <p className={`text-xs mb-1 ${themeClasses.metaText}`}>Price Range</p>
                                    <p className={`text-sm font-bold ${themeClasses.headingText}`}>
                                      {formatCurrency(community.priceRange.min)} - {formatCurrency(community.priceRange.max)}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        }

                        return null;
                      })}
                  </div>
                )}

                {/* Properties Only Grid */}
                {boardFilter === 'properties' && savedHomes.length > 0 && (
                  <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                    {savedHomes.map((home) => (
                      <div key={home.id} className="break-inside-avoid mb-6">
                        <HomeCard home={home} />
                      </div>
                    ))}
                  </div>
                )}

                {/* Builder Plans Only Grid */}
                {boardFilter === 'plans' && builderPlans.length > 0 && (
                  <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                    {builderPlans.map((plan) => (
                        <div key={plan.id} className={`rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group break-inside-avoid mb-6 ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                          <div className="relative h-48">
                            <Image
                              src={plan.image}
                              alt={plan.name}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute top-3 right-3">
                              <button className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors ${theme === 'light' ? 'bg-white hover:bg-gray-50' : 'bg-gray-800 hover:bg-gray-700'}`}>
                                <Heart size={18} className="text-brand-400 fill-brand-400" />
                              </button>
                            </div>
                          </div>
                          <div className="p-5">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className={`text-lg font-bold ${themeClasses.headingText}`}>{plan.name}</h3>
                                <p className={`text-sm ${themeClasses.metaText}`}>{plan.builder}</p>
                              </div>
                            </div>
                            <p className={`text-sm mb-3 line-clamp-2 ${themeClasses.metaText}`}>{plan.description}</p>
                            <div className={`flex items-center gap-4 text-sm mb-3 ${themeClasses.metaText}`}>
                              <div className="flex items-center gap-1">
                                <Bed size={16} />
                                <span>{plan.bedrooms}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Bath size={16} />
                                <span>{plan.bathrooms}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Square size={16} />
                                <span>{plan.sqft.toLocaleString()} sqft</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {plan.features.slice(0, 3).map((feature, idx) => (
                                <span key={idx} className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${theme === 'light' ? 'bg-gray-100 text-gray-700' : 'bg-white/10 text-gray-300'}`}>
                                  {feature}
                                </span>
                              ))}
                              {plan.features.length > 3 && (
                                <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${theme === 'light' ? 'bg-gray-100 text-gray-700' : 'bg-white/10 text-gray-300'}`}>
                                  +{plan.features.length - 3}
                                </span>
                              )}
                            </div>
                            <div className={`flex items-center justify-between pt-3 border-t ${themeClasses.cardBorder}`}>
                              <span className={`text-xl font-bold ${themeClasses.headingText}`}>{formatCurrency(plan.basePrice)}</span>
                              <span className={`text-xs ${themeClasses.metaText}`}>Base price</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                )}

                {/* Communities Only Grid */}
                {boardFilter === 'communities' && savedCommunities.length > 0 && (
                  <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                    {savedCommunities.map((community) => (
                      <div key={community.id} className={`rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group break-inside-avoid mb-6 ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                        <div className="relative h-48">
                          <Image
                            src={community.image}
                            alt={community.name}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute top-3 right-3">
                            <button className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors ${theme === 'light' ? 'bg-white hover:bg-gray-50' : 'bg-gray-800 hover:bg-gray-700'}`}>
                              <Heart size={18} className="text-brand-400 fill-brand-400" />
                            </button>
                          </div>
                        </div>
                        <div className="p-5">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className={`text-lg font-bold ${themeClasses.headingText}`}>{community.name}</h3>
                              <p className={`text-sm flex items-center gap-1 ${themeClasses.metaText}`}>
                                <MapPin size={14} />
                                {community.location}
                              </p>
                            </div>
                          </div>
                          <p className={`text-sm mb-3 line-clamp-2 ${themeClasses.metaText}`}>{community.description}</p>
                          <p className={`text-xs mb-2 ${themeClasses.metaText}`}>by {community.builder}</p>
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {community.amenities.map((amenity, idx) => (
                              <span key={idx} className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${theme === 'light' ? 'bg-green-50 text-green-700' : 'bg-green-500/10 text-green-400'}`}>
                                {amenity}
                              </span>
                            ))}
                          </div>
                          <div className={`flex items-center justify-between pt-3 border-t ${themeClasses.cardBorder}`}>
                            <div>
                              <p className={`text-xs mb-1 ${themeClasses.metaText}`}>Price Range</p>
                              <p className={`text-sm font-bold ${themeClasses.headingText}`}>
                                {formatCurrency(community.priceRange.min)} - {formatCurrency(community.priceRange.max)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Empty States */}
                {boardFilter === 'all' && (savedHomes.length + builderPlans.length + savedCommunities.length === 0) && (
                  <div className="flex flex-col items-center justify-center py-20">
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${theme === 'light' ? 'bg-gradient-to-br from-gray-100 to-gray-200' : 'bg-white/5'}`}>
                      <Heart size={40} className={themeClasses.metaText} />
                    </div>
                    <h3 className={`text-2xl font-bold mb-3 ${themeClasses.headingText}`}>Nothing saved yet</h3>
                    <p className={`max-w-md text-center mb-8 ${themeClasses.metaText}`}>
                      Start exploring and save properties, floor plans, and communities you love. They'll all appear here.
                    </p>
                  </div>
                )}

                {boardFilter === 'properties' && savedHomes.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-20">
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${theme === 'light' ? 'bg-gradient-to-br from-gray-100 to-gray-200' : 'bg-white/5'}`}>
                      <Home size={40} className={themeClasses.metaText} />
                    </div>
                    <h3 className={`text-2xl font-bold mb-3 ${themeClasses.headingText}`}>No properties saved</h3>
                    <p className={`max-w-md text-center ${themeClasses.metaText}`}>
                      Browse properties and save the ones you're interested in.
                    </p>
                  </div>
                )}

                {boardFilter === 'plans' && builderPlans.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-20">
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${theme === 'light' ? 'bg-gradient-to-br from-gray-100 to-gray-200' : 'bg-white/5'}`}>
                      <Square size={40} className={themeClasses.metaText} />
                    </div>
                    <h3 className={`text-2xl font-bold mb-3 ${themeClasses.headingText}`}>No floor plans saved</h3>
                    <p className={`max-w-md text-center ${themeClasses.metaText}`}>
                      Explore floor plans and save your favorites to compare later.
                    </p>
                  </div>
                )}

                {boardFilter === 'communities' && savedCommunities.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-20">
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 ${theme === 'light' ? 'bg-gradient-to-br from-gray-100 to-gray-200' : 'bg-white/5'}`}>
                      <MapPin size={40} className={themeClasses.metaText} />
                    </div>
                    <h3 className={`text-2xl font-bold mb-3 ${themeClasses.headingText}`}>No communities saved</h3>
                    <p className={`max-w-md text-center ${themeClasses.metaText}`}>
                      Discover communities and save the ones that match your lifestyle.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* My Properties Tab */}
            {activeTab === 'my-properties' && (
              <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className={`text-2xl font-bold ${themeClasses.headingText}`}>My Properties</h2>
                    <p className={`text-sm mt-1 ${themeClasses.metaText}`}>
                      {ownedProperties.length} {ownedProperties.length === 1 ? 'property' : 'properties'} owned
                    </p>
                  </div>
                </div>

                {/* Properties Grid */}
                {ownedProperties.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {ownedProperties.map((property) => {
                      const typeBadge = getPropertyTypeBadge(property.propertyType);
                      return (
                        <div key={property.id} className={`rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                          {/* Property Image Gallery */}
                          <div className="relative h-56">
                            <Image
                              src={property.images[0]}
                              alt={property.title}
                              fill
                              className={`object-cover ${!property.allowPhotosPublic ? 'blur-sm' : ''}`}
                            />

                            {/* Privacy Badges - Top Left */}
                            <div className="absolute top-3 left-3 flex gap-2">
                              <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium backdrop-blur-sm border ${property.isPublic ? theme === 'light' ? 'bg-white/95 text-green-700 border-green-200' : 'bg-gray-900/95 text-green-400 border-green-500/30' : theme === 'light' ? 'bg-white/95 text-gray-700 border-gray-300' : 'bg-gray-900/95 text-gray-300 border-gray-600'}`}>
                                {property.isPublic ? 'Public' : 'Private'}
                              </span>
                              {!property.allowPhotosPublic && (
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium backdrop-blur-sm border ${theme === 'light' ? 'bg-white/95 text-yellow-700 border-yellow-200' : 'bg-gray-900/95 text-yellow-400 border-yellow-500/30'}`}>
                                  Photos Hidden
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Property Details */}
                          <div className="p-5">
                            {/* Property Type Badge */}
                            <div className="mb-3">
                              <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold border ${typeBadge.bgColor} ${typeBadge.borderColor} ${typeBadge.textColor}`}>
                                {typeBadge.label}
                              </span>
                            </div>

                            <h3 className={`text-xl font-bold mb-2 ${themeClasses.headingText}`}>{property.title}</h3>

                            {/* Location - Always show city/state, hide full address */}
                            <div className={`flex items-center gap-1.5 text-sm mb-4 ${themeClasses.metaText}`}>
                              <MapPin size={14} className="flex-shrink-0" />
                              <span>{property.address.city}, {property.address.state}</span>
                              <span className="text-xs">• Address private</span>
                            </div>

                          {/* Property Stats */}
                          <div className={`flex items-center gap-6 pb-4 mb-4 border-b ${themeClasses.cardBorder}`}>
                            <div className="flex items-center gap-2">
                              <Bed size={18} className={themeClasses.metaText} />
                              <span className={`text-sm font-semibold ${themeClasses.headingText}`}>{property.bedrooms} <span className={`font-normal ${themeClasses.metaText}`}>bed</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Bath size={18} className={themeClasses.metaText} />
                              <span className={`text-sm font-semibold ${themeClasses.headingText}`}>{property.bathrooms} <span className={`font-normal ${themeClasses.metaText}`}>bath</span></span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Square size={18} className={themeClasses.metaText} />
                              <span className={`text-sm font-semibold ${themeClasses.headingText}`}>{property.sqft.toLocaleString()} <span className={`font-normal ${themeClasses.metaText}`}>sqft</span></span>
                            </div>
                          </div>

                          {/* Description */}
                          {property.description && (
                            <p className={`text-sm leading-relaxed mb-4 ${themeClasses.metaText}`}>{property.description}</p>
                          )}

                          {/* Features */}
                          {property.features && property.features.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {property.features.map((feature, idx) => (
                                <span key={idx} className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-medium ${theme === 'light' ? 'bg-gray-100 text-gray-700' : 'bg-white/10 text-gray-300'}`}>
                                  {feature}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Purchase Info & Value Appreciation */}
                          <div className={`pt-4 border-t ${themeClasses.cardBorder}`}>
                            <div className="grid grid-cols-2 gap-3 mb-3">
                              <div>
                                <p className={`text-xs mb-1 ${themeClasses.metaText}`}>Purchase Date</p>
                                <p className={`text-sm font-semibold ${themeClasses.headingText}`}>
                                  {new Date(property.purchaseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </p>
                              </div>
                              <div>
                                <p className={`text-xs mb-1 ${themeClasses.metaText}`}>Purchase Price</p>
                                <p className={`text-sm font-semibold ${themeClasses.headingText}`}>
                                  {formatCurrency(property.purchasePrice)}
                                </p>
                              </div>
                            </div>

                            {/* Current Value & Appreciation */}
                            <div className={`rounded-lg p-4 ${theme === 'light' ? 'bg-gray-50 border border-gray-200' : 'bg-white/5 border border-white/10'}`}>
                              <p className={`text-xs font-medium uppercase tracking-wide mb-3 ${themeClasses.metaText}`}>Current Value</p>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className={`text-xs mb-1 ${themeClasses.metaText}`}>Estimated Value</p>
                                  <p className={`text-xl font-bold ${themeClasses.headingText}`}>
                                    {formatCurrency(property.currentValue)}
                                  </p>
                                </div>
                                <div>
                                  <p className={`text-xs mb-1 ${themeClasses.metaText}`}>Appreciation</p>
                                  <p className={`text-xl font-bold ${
                                    property.currentValue - property.purchasePrice >= 0
                                      ? theme === 'light' ? 'text-green-600' : 'text-green-400'
                                      : theme === 'light' ? 'text-red-600' : 'text-red-400'
                                  }`}>
                                    {property.currentValue - property.purchasePrice >= 0 ? '+' : ''}
                                    {formatCurrency(property.currentValue - property.purchasePrice)}
                                  </p>
                                  <p className={`text-xs font-medium ${
                                    property.currentValue - property.purchasePrice >= 0
                                      ? theme === 'light' ? 'text-green-600' : 'text-green-400'
                                      : theme === 'light' ? 'text-red-600' : 'text-red-400'
                                  }`}>
                                    {property.currentValue - property.purchasePrice >= 0 ? '+' : ''}
                                    {(((property.currentValue - property.purchasePrice) / property.purchasePrice) * 100).toFixed(1)}%
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Privacy Controls */}
                          <div className={`pt-4 mt-4 border-t ${themeClasses.cardBorder}`}>
                            <p className={`text-xs font-medium uppercase tracking-wide mb-3 ${themeClasses.metaText}`}>Privacy Settings</p>

                            <div className="space-y-3">
                              <div className="flex items-center justify-between py-2">
                                <div className="flex-1">
                                  <p className={`text-sm font-medium ${themeClasses.headingText}`}>Property Visibility</p>
                                  <p className={`text-xs mt-0.5 ${themeClasses.metaText}`}>Allow others to view property details</p>
                                </div>
                                <button
                                  onClick={() => togglePropertyPrivacy(property.id)}
                                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ml-4 ${
                                    property.isPublic ? 'bg-brand-400' : theme === 'light' ? 'bg-gray-300' : 'bg-gray-700'
                                  }`}
                                >
                                  <span
                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                                      property.isPublic ? 'translate-x-6' : 'translate-x-1'
                                    }`}
                                  />
                                </button>
                              </div>

                              <div className="flex items-center justify-between py-2">
                                <div className="flex-1">
                                  <p className={`text-sm font-medium ${themeClasses.headingText}`}>Photo Visibility</p>
                                  <p className={`text-xs mt-0.5 ${themeClasses.metaText}`}>Share property photos publicly</p>
                                </div>
                                <button
                                  onClick={() => togglePhotoPrivacy(property.id)}
                                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ml-4 ${
                                    property.allowPhotosPublic ? 'bg-brand-400' : theme === 'light' ? 'bg-gray-300' : 'bg-gray-700'
                                  }`}
                                >
                                  <span
                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                                      property.allowPhotosPublic ? 'translate-x-6' : 'translate-x-1'
                                    }`}
                                  />
                                </button>
                              </div>

                              <div className={`rounded-lg p-3 mt-3 ${theme === 'light' ? 'bg-gray-50 border border-gray-200' : 'bg-white/5 border border-white/10'}`}>
                                <p className={`text-xs ${themeClasses.metaText}`}>
                                  <span className={`font-medium ${themeClasses.headingText}`}>Note:</span> Your full address is always kept private for security.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                    })}
                  </div>
                ) : (
                  <div className={`rounded-xl shadow-sm p-12 text-center ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${theme === 'light' ? 'bg-gray-100' : 'bg-white/5'}`}>
                      <Home size={32} className={themeClasses.metaText} />
                    </div>
                    <h3 className={`text-lg font-bold mb-2 ${themeClasses.headingText}`}>No properties yet</h3>
                    <p className={`text-sm mb-6 max-w-md mx-auto ${themeClasses.metaText}`}>
                      Add properties you own to track them and optionally share with others.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Tours Tab */}
            {activeTab === 'tours' && (
              <div className="space-y-6">
                <div>
                  <h2 className={`text-2xl font-bold ${themeClasses.headingText}`}>My Tours</h2>
                  <p className={`text-sm mt-1 ${themeClasses.metaText}`}>
                    {tours.filter(t => t.status === 'scheduled').length} scheduled,{' '}
                    {tours.filter(t => t.status === 'completed').length} completed
                  </p>
                </div>

                {/* Scheduled Tours */}
                <div className={`rounded-xl shadow-sm overflow-hidden ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                  <div className={`px-6 py-4 border-b ${themeClasses.cardBorder}`}>
                    <h3 className={`text-lg font-bold ${themeClasses.headingText}`}>Scheduled Tours</h3>
                  </div>
                  <div className={`divide-y ${themeClasses.cardBorder}`}>
                    {tours.filter(t => t.status === 'scheduled').map((tour) => (
                      <TourCard key={tour.id} tour={tour} />
                    ))}
                  </div>
                </div>

                {/* Completed Tours */}
                <div className={`rounded-xl shadow-sm overflow-hidden ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                  <div className={`px-6 py-4 border-b ${themeClasses.cardBorder}`}>
                    <h3 className={`text-lg font-bold ${themeClasses.headingText}`}>Completed Tours</h3>
                  </div>
                  <div className={`divide-y ${themeClasses.cardBorder}`}>
                    {tours.filter(t => t.status === 'completed').map((tour) => (
                      <TourCard key={tour.id} tour={tour} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Messages Tab */}
            {activeTab === 'messages' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Conversations List */}
                <div className="lg:col-span-1">
                  <div className={`rounded-xl shadow-sm overflow-hidden ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                    <div className={`px-6 py-4 border-b ${themeClasses.cardBorder}`}>
                      <h3 className={`text-lg font-bold ${themeClasses.headingText}`}>Messages</h3>
                      <p className={`text-sm mt-1 ${themeClasses.metaText}`}>{conversations.length} conversations</p>
                    </div>
                    <div className={`divide-y ${themeClasses.cardBorder}`}>
                      {conversations.map((conv) => (
                        <button
                          key={conv.id}
                          onClick={() => setSelectedConversation(conv.id)}
                          className={`w-full p-4 transition-colors text-left ${
                            selectedConversation === conv.id
                              ? theme === 'light' ? 'bg-brand-50' : 'bg-brand-500/10'
                              : theme === 'light' ? 'hover:bg-gray-50' : 'hover:bg-white/5'
                          }`}
                        >
                          <div className="flex gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                              <div className={`w-full h-full rounded-full overflow-hidden ${themeClasses.cardBg}`}>
                                {conv.participant.avatar ? (
                                  <Image
                                    src={conv.participant.avatar}
                                    alt={conv.participant.name}
                                    width={48}
                                    height={48}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className={`w-full h-full flex items-center justify-center font-semibold ${theme === 'light' ? 'bg-gray-100 text-gray-600' : 'bg-white/10 text-gray-300'}`}>
                                    {conv.participant.name.charAt(0)}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <p className={`text-sm font-semibold truncate ${themeClasses.headingText}`}>
                                  {conv.participant.name}
                                </p>
                                {conv.unreadCount > 0 && (
                                  <span className="bg-brand-400 text-brand-950 text-xs font-semibold px-2 py-0.5 rounded-full">
                                    {conv.unreadCount}
                                  </span>
                                )}
                              </div>
                              <p className={`text-xs mb-1 ${themeClasses.metaText}`}>
                                {conv.participant.role === 'community_admin'
                                  ? `${conv.participant.communityName} Community`
                                  : conv.participant.role === 'user'
                                  ? 'Homeowner'
                                  : conv.participant.company}
                              </p>
                              <p className={`text-sm truncate ${themeClasses.metaText}`}>{conv.lastMessage}</p>
                              <p className={`text-xs mt-1 ${themeClasses.metaText} opacity-70`}>{conv.lastMessageTime}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Message Thread */}
                <div className="lg:col-span-2">
                  {selectedConversation ? (
                    <div className={`rounded-xl shadow-sm overflow-hidden flex flex-col h-[600px] ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
                      {/* Conversation Header */}
                      {(() => {
                        const conv = conversations.find(c => c.id === selectedConversation);
                        if (!conv) return null;
                        return (
                          <>
                            <div className={`px-6 py-4 border-b flex items-center gap-3 ${themeClasses.cardBorder}`}>
                              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                                <div className={`w-full h-full rounded-full overflow-hidden ${themeClasses.cardBg}`}>
                                  {conv.participant.avatar ? (
                                    <Image
                                      src={conv.participant.avatar}
                                      alt={conv.participant.name}
                                      width={40}
                                      height={40}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-600 font-semibold text-sm">
                                      {conv.participant.name.charAt(0)}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div>
                                <p className="font-semibold text-gray-900">{conv.participant.name}</p>
                                <p className="text-sm text-gray-500">
                                  {conv.participant.role === 'community_admin'
                                    ? `${conv.participant.communityName} Community`
                                    : conv.participant.role === 'user'
                                    ? 'Homeowner'
                                    : conv.participant.company}
                                </p>
                              </div>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                              {conv.messages.map((message) => (
                                <div
                                  key={message.id}
                                  className={`flex gap-3 ${message.sender.role === 'buyer' ? 'flex-row-reverse' : ''}`}
                                >
                                  {message.sender.role !== 'buyer' && (
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
                                      <div className="w-full h-full rounded-full overflow-hidden bg-white">
                                        {message.sender.avatar ? (
                                          <Image
                                            src={message.sender.avatar}
                                            alt={message.sender.name}
                                            width={32}
                                            height={32}
                                            className="w-full h-full object-cover"
                                          />
                                        ) : (
                                          <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-600 font-semibold text-xs">
                                            {message.sender.name.charAt(0)}
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                  <div className={`flex-1 ${message.sender.role === 'buyer' ? 'text-right' : ''}`}>
                                    <div
                                      className={`inline-block max-w-lg px-4 py-2 rounded-lg ${
                                        message.sender.role === 'buyer'
                                          ? 'bg-brand-400 text-white'
                                          : 'bg-gray-100 text-gray-900'
                                      }`}
                                    >
                                      <p className="text-sm">{message.content}</p>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1">{message.timestamp}</p>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Message Input */}
                            <div className="px-6 py-4 border-t border-gray-100">
                              <div className="flex gap-3">
                                <input
                                  type="text"
                                  placeholder="Type a message..."
                                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
                                />
                                <button className="px-6 py-2 bg-brand-400 text-white font-medium rounded-lg hover:bg-brand-500 transition-colors">
                                  Send
                                </button>
                              </div>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  ) : (
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center h-[600px] flex flex-col items-center justify-center">
                      <MessageSquare size={48} className="text-gray-400 mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Conversation</h3>
                      <p className="text-gray-500">
                        Choose a conversation from the list to view messages
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Tab Link Component
function TabLink({
  active,
  children,
  badge,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  badge?: number;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
        active
          ? 'border-gray-900 text-gray-900'
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
      }`}
    >
      {children}
      {badge && (
        <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[10px] font-semibold">
          {badge.toLocaleString()}
        </span>
      )}
    </button>
  );
}

// Stat Card Component
function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  const colorMap = {
    brand: 'from-brand-400/10 to-brand-500/5 border-brand-400/20',
    blue: 'from-blue-500/10 to-blue-600/5 border-blue-500/20',
    green: 'from-green-500/10 to-green-600/5 border-green-500/20',
    purple: 'from-purple-500/10 to-purple-600/5 border-purple-500/20',
  };

  return (
    <div className={`bg-gradient-to-br ${colorMap[color as keyof typeof colorMap]} border rounded-xl p-5`}>
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0">{icon}</div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-600 truncate">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
      </div>
    </div>
  );
}

// Preference Item Component
function PreferenceItem({
  icon,
  label,
  value,
  badge,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  badge?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 mt-0.5">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</p>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-sm font-semibold text-gray-900">{value}</p>
          {badge && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
              <CheckCircle2 size={12} className="mr-1" />
              Verified
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// Mini Home Card Component
function MiniHomeCard({ home, theme }: { home: SavedHome; theme: 'light' | 'dark' }) {
  const themeClasses = {
    headingText: theme === 'light' ? 'text-gray-900' : 'text-white',
    metaText: theme === 'light' ? 'text-gray-500' : 'text-gray-400',
  };

  return (
    <div className={`flex gap-3 p-3 rounded-lg transition-colors ${theme === 'light' ? 'hover:bg-gray-50' : 'hover:bg-white/5'}`}>
      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
        <Image
          src={home.image}
          alt={home.title}
          width={80}
          height={80}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-semibold truncate ${themeClasses.headingText}`}>{home.title}</h4>
        <p className={`text-xs truncate ${themeClasses.metaText}`}>{home.community}</p>
        <p className="text-sm font-bold text-brand-400 mt-1">{formatCurrency(home.price)}</p>
      </div>
    </div>
  );
}

// Mini Tour Card Component
function MiniTourCard({ tour }: { tour: Tour }) {
  const { theme } = useTheme();

  const themeClasses = {
    headingText: theme === 'light' ? 'text-gray-900' : 'text-white',
    metaText: theme === 'light' ? 'text-gray-500' : 'text-gray-400',
  };

  return (
    <div className={`flex gap-3 p-3 rounded-lg transition-colors ${theme === 'light' ? 'hover:bg-gray-50' : 'hover:bg-white/5'}`}>
      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
        <Image
          src={tour.image}
          alt={tour.homeTitle}
          width={80}
          height={80}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-semibold truncate ${themeClasses.headingText}`}>{tour.homeTitle}</h4>
        <p className={`text-xs truncate ${themeClasses.metaText}`}>{tour.community}</p>
        <p className={`text-xs font-medium mt-1 ${theme === 'light' ? 'text-blue-600' : 'text-blue-400'}`}>
          {new Date(tour.date).toLocaleDateString()} at {tour.time}
        </p>
      </div>
    </div>
  );
}

// Home Card Component
function HomeCard({ home }: { home: SavedHome }) {
  const { theme } = useTheme();

  const themeClasses = {
    cardBg: theme === 'light' ? 'bg-white' : 'bg-gray-900',
    cardBorder: theme === 'light' ? 'border border-gray-200' : 'border border-gray-800',
    headingText: theme === 'light' ? 'text-gray-900' : 'text-white',
    metaText: theme === 'light' ? 'text-gray-500' : 'text-gray-400',
  };

  const statusColors = {
    available: theme === 'light' ? 'bg-green-100 text-green-700' : 'bg-green-500/20 text-green-400',
    pending: theme === 'light' ? 'bg-yellow-100 text-yellow-700' : 'bg-yellow-500/20 text-yellow-400',
    sold: theme === 'light' ? 'bg-red-100 text-red-700' : 'bg-red-500/20 text-red-400',
  };

  return (
    <div className={`rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow ${themeClasses.cardBg} ${themeClasses.cardBorder}`}>
      <div className="relative h-48">
        <Image
          src={home.image}
          alt={home.title}
          fill
          className="object-cover"
        />
        <div className="absolute top-3 right-3">
          <button className={`w-9 h-9 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors ${theme === 'light' ? 'bg-white/90 hover:bg-white' : 'bg-gray-900/90 hover:bg-gray-900'}`}>
            <Heart size={18} className="text-brand-400 fill-brand-400" />
          </button>
        </div>
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[home.status]}`}>
            {home.status.charAt(0).toUpperCase() + home.status.slice(1)}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className={`text-lg font-bold mb-1 ${themeClasses.headingText}`}>{home.title}</h3>
        <p className={`text-sm mb-3 ${themeClasses.metaText}`}>{home.community}</p>
        <div className={`flex items-center gap-4 mb-4 text-sm ${themeClasses.metaText}`}>
          <div className="flex items-center gap-1">
            <Bed size={16} />
            <span>{home.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath size={16} />
            <span>{home.bathrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Square size={16} />
            <span>{home.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <p className={`text-2xl font-bold ${themeClasses.headingText}`}>{formatCurrency(home.price)}</p>
          <Link
            href={`/homes/${home.id}`}
            className="text-sm font-medium text-brand-400 hover:text-brand-500 flex items-center gap-1"
          >
            View
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

// Tour Card Component
function TourCard({ tour }: { tour: Tour }) {
  const { theme } = useTheme();

  const themeClasses = {
    headingText: theme === 'light' ? 'text-gray-900' : 'text-white',
    metaText: theme === 'light' ? 'text-gray-500' : 'text-gray-400',
  };

  return (
    <div className={`p-5 transition-colors ${theme === 'light' ? 'hover:bg-gray-50' : 'hover:bg-white/5'}`}>
      <div className="flex gap-4">
        <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={tour.image}
            alt={tour.homeTitle}
            width={96}
            height={96}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`text-base font-bold ${themeClasses.headingText}`}>{tour.homeTitle}</h4>
          <p className={`text-sm mt-1 ${themeClasses.metaText}`}>
            {tour.builder} • {tour.community}
          </p>
          <div className="flex items-center gap-4 mt-3">
            <div className={`flex items-center gap-2 text-sm ${themeClasses.metaText}`}>
              <Calendar size={16} />
              <span>{new Date(tour.date).toLocaleDateString()}</span>
            </div>
            <div className={`flex items-center gap-2 text-sm ${themeClasses.metaText}`}>
              <Clock size={16} />
              <span>{tour.time}</span>
            </div>
          </div>
          {tour.agent && (
            <p className={`text-sm mt-2 ${themeClasses.metaText}`}>Agent: {tour.agent}</p>
          )}
        </div>
        <div className="flex-shrink-0">
          {tour.status === 'scheduled' && (
            <button className="px-4 py-2 bg-brand-400 hover:bg-brand-500 text-brand-950 text-sm font-medium rounded-lg transition-colors">
              Reschedule
            </button>
          )}
          {tour.status === 'completed' && (
            <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-semibold ${theme === 'light' ? 'bg-green-100 text-green-700' : 'bg-green-500/20 text-green-400'}`}>
              <CheckCircle2 size={14} />
              Completed
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
