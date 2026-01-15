'use client';

/**
 * MODERN BUILDER PROFILE PAGE
 * New design with dark sidebar, clean header, and modern layout
 * Customized for builder companies showcasing homes, communities, and portfolio
 */

import { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { buildersService } from '@/services/api/builders.service';
import Image from 'next/image';
import Link from 'next/link';
import {
  Camera,
  Upload,
  Check,
  Globe,
  MapPin,
  Link as LinkIcon,
  Hash,
  Share2,
  CheckCircle,
  MoreHorizontal,
  Hammer,
  ArrowRight,
  Star,
  Scale,
  Shield,
  ShieldCheck,
  Search,
  Users,
  Calendar,
  Clock,
  Image as ImageIcon,
  Film,
  Play,
  Eye,
  Download,
  Tag,
  X,
  MapPinned,
  TrendingUp,
  Home,
  Building,
  Layers,
  Bed,
  Bath,
  Maximize2,
  DollarSign,
  FileText,
  CheckCircle2,
  AlertCircle,
  TreePine,
  Waves,
  Sparkles,
  PlusCircle,
  Mail,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Pause,
  Award,
  Briefcase,
  Phone,
  MessageSquare,
  ExternalLink,
  Filter,
  Grid,
  List,
  BarChart2,
  ChevronDown,
  Settings,
  Bell,
  CreditCard,
  Code,
  Puzzle,
  Key,
  Lock,
  Smartphone,
  LogOut,
  Info,
  RefreshCw,
} from 'lucide-react';
import BuilderSideNav from './components/BuilderSideNav';
import BuilderHeader from './components/BuilderHeader';
import { TabLink } from '@/components/profile';
import { CreatePostCard } from '@/components/shared/CreatePostCard';

type Tab = 'feed' | 'home-plans' | 'available-homes' | 'communities' | 'about';

interface BuilderHome {
  id: string;
  address: string;
  community: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  garage: number;
  image: string;
  status: 'available' | 'under-contract' | 'sold';
  features: string[];
  lotSize: string;
  completionDate: string;
}

interface FloorPlan {
  id: string;
  name: string;
  image: string;
  sqft: string;
  beds: number;
  baths: number;
  garage: number;
  stories: number;
  startingPrice: string;
  description: string;
  features: string[];
}

interface BuilderCommunity {
  id: string;
  name: string;
  location: string;
  image: string;
  totalHomes: number;
  availableHomes: number;
  priceRange: string;
  amenities: string[];
  salesRep: {
    name: string;
    avatar: string;
    phone: string;
    email: string;
  };
}

interface PortfolioProject {
  id: string;
  title: string;
  community: string;
  location: string;
  image: string;
  completionDate: Date;
  homeCount: number;
  description: string;
  category: 'Residential' | 'Luxury' | 'Townhome' | 'Custom';
}

interface HomePlan {
  id: string;
  name: string;
  image: string;
  sqft: string;
  beds: number;
  baths: number;
  garage: number;
  stories: number;
  lotSize: "45'" | "60'" | "65'";
  startingPrice: string;
  description: string;
  features: string[];
  availableCommunities: string[];
}

interface BuilderReview {
  id: string;
  homeowner: {
    name: string;
    avatar: string;
    address: string;
  };
  rating: number;
  date: Date;
  review: string;
  homeModel: string;
  verified: boolean;
}

type PostType = 'new-listing' | 'promotion' | 'update' | 'open-house' | 'community-news';
type AuthorType = 'builder' | 'sales-rep';

interface BuilderPost {
  id: string;
  type: PostType;
  author: {
    type: AuthorType;
    name: string;
    avatar: string;
    title: string;
    phone?: string;
    email?: string;
  };
  content: {
    text: string;
    images?: string[];
    listing?: {
      address: string;
      community: string;
      price: string;
      beds: number;
      baths: number;
      sqft: string;
      features: string[];
    };
    promotion?: {
      title: string;
      description: string;
      validUntil: string;
    };
  };
  timestamp: Date;
  stats: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
  };
  isLiked?: boolean;
  isBookmarked?: boolean;
}

// Helper function to generate tagline based on role and plan tier
function generateTaglineFromRole(role?: string, planTier?: string, fallbackTitle?: string): string {
  if (!role || !planTier) {
    return fallbackTitle || 'Building Dream Homes';
  }

  // Enterprise tier builders
  if (planTier === 'enterprise') {
    if (role === 'corporate_management' || role === 'builder') {
      return 'Enterprise Builder';
    }
  }

  // Pro tier builders
  if (planTier === 'pro') {
    if (role === 'builder') {
      return 'Professional Builder';
    }
    if (role === 'salesrep') {
      return 'Sales Representative';
    }
  }

  // Free tier builders
  if (planTier === 'free') {
    if (role === 'builder') {
      return 'Builder';
    }
    if (role === 'salesrep') {
      return 'Sales Representative';
    }
  }

  // Fallback to title or default
  return fallbackTitle || 'Building Dream Homes';
}

export default function BuilderProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { user, adminMode } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeTab, setActiveTab] = useState<Tab>('feed');
  const [isFollowing, setIsFollowing] = useState(false);
  const [homeFilter, setHomeFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [homePlanCommunityFilter, setHomePlanCommunityFilter] = useState<string>('all');
  const [reviewFilter, setReviewFilter] = useState<string>('all');
  const [coverSlideIndex, setCoverSlideIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [showCarousel, setShowCarousel] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoPlayer, setVideoPlayer] = useState<any>(null);
  const playerInitialized = useRef(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [coverImages, setCoverImages] = useState<string[]>([]);
  const [selectedCoverFiles, setSelectedCoverFiles] = useState<File[]>([]);
  const [coverVideo, setCoverVideo] = useState<string | null>(null);
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);
  const profileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  // Followers Modal State
  const [showFollowersModal, setShowFollowersModal] = useState(false);
  const [followerSearchQuery, setFollowerSearchQuery] = useState('');

  // Settings Modal State
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [activeSettingsTab, setActiveSettingsTab] = useState('general');

  // Create Post State (now handled by CreatePostCard component)

  // Theme classes
  const themeClasses = {
    mainBg: theme === 'light' ? 'bg-white' : 'bg-black',
    containerBg: theme === 'light' ? 'bg-gray-50' : 'bg-zinc-950',
    coverGradient: theme === 'light'
      ? 'bg-gradient-to-t from-gray-50/30 via-gray-50/12 to-gray-900/9'
      : 'bg-gradient-to-t from-zinc-950/30 via-zinc-950/12 to-black/9',
    avatarRing: theme === 'light' ? 'bg-white' : 'bg-zinc-950',
    headingText: theme === 'light' ? 'text-gray-900' : 'text-white',
    bodyText: theme === 'light' ? 'text-gray-600' : 'text-zinc-400',
    metaText: theme === 'light' ? 'text-gray-500' : 'text-zinc-500',
    iconColor: theme === 'light' ? 'text-gray-500' : 'text-zinc-500',
    emphasisText: theme === 'light' ? 'text-gray-900' : 'text-zinc-200',
    cardBg: theme === 'light' ? 'bg-white border-gray-200' : 'bg-zinc-900/50 border-zinc-800',
    tabBorder: theme === 'light' ? 'border-gray-200' : 'border-zinc-800',
    tabBg: theme === 'light' ? 'bg-gray-50/95' : 'bg-zinc-950/95',
    tabInactive: theme === 'light' ? 'text-gray-500 hover:text-gray-900' : 'text-zinc-500 hover:text-zinc-300',
    buttonPrimary: theme === 'light'
      ? 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200 hover:text-gray-900'
      : 'bg-zinc-900 hover:bg-zinc-800 text-white border-zinc-800',
  };

  // Mock followers data
  const mockFollowers = [
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      type: 'Liberatus Mann',
      location: 'Houston, TX',
      followedDate: 'December 2024',
    },
    {
      id: '2',
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      type: 'Liberatus Mann',
      location: 'Spring, TX',
      followedDate: 'December 2024',
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      type: 'Agent',
      location: 'The Woodlands, TX',
      followedDate: 'November 2024',
    },
    {
      id: '4',
      name: 'David Thompson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      type: 'Liberatus Mann',
      location: 'Katy, TX',
      followedDate: 'November 2024',
    },
    {
      id: '5',
      name: 'Jessica Williams',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
      type: 'Agent',
      location: 'Sugar Land, TX',
      followedDate: 'October 2024',
    },
    {
      id: '6',
      name: 'Robert Martinez',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      type: 'Liberatus Mann',
      location: 'Pearland, TX',
      followedDate: 'October 2024',
    },
    {
      id: '7',
      name: 'Amanda Lee',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
      type: 'Liberatus Mann',
      location: 'Cypress, TX',
      followedDate: 'September 2024',
    },
    {
      id: '8',
      name: 'Christopher Davis',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      type: 'Agent',
      location: 'Conroe, TX',
      followedDate: 'September 2024',
    },
    {
      id: '9',
      name: 'Jennifer Brown',
      avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop',
      type: 'Liberatus Mann',
      location: 'Tomball, TX',
      followedDate: 'August 2024',
    },
    {
      id: '10',
      name: 'Daniel Wilson',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      type: 'Liberatus Mann',
      location: 'Friendswood, TX',
      followedDate: 'August 2024',
    },
    {
      id: '11',
      name: 'Michelle Garcia',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
      type: 'Agent',
      location: 'League City, TX',
      followedDate: 'July 2024',
    },
    {
      id: '12',
      name: 'James Anderson',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop',
      type: 'Liberatus Mann',
      location: 'Missouri City, TX',
      followedDate: 'July 2024',
    },
  ];

  // Filter followers based on search query
  const filteredFollowers = useMemo(() => {
    if (!followerSearchQuery.trim()) {
      return mockFollowers;
    }
    const query = followerSearchQuery.toLowerCase();
    return mockFollowers.filter(
      (follower) =>
        follower.name.toLowerCase().includes(query) ||
        follower.type.toLowerCase().includes(query) ||
        follower.location.toLowerCase().includes(query)
    );
  }, [followerSearchQuery]);

  // Fetch builder data from API
  const profileId = params.id as string;
  const queryClient = useQueryClient();

  // Detect if ID is a builder_id (BLD-xxx) or user_id (USR-xxx)
  const isBuilderId = profileId?.startsWith('BLD-');

  const {
    data: builderData,
    isLoading: isLoadingBuilder,
    error: builderError
  } = useQuery({
    queryKey: ['builder-profile', profileId],
    queryFn: async () => {
      try {
        // Fetch builder profile with credentials included
        if (isBuilderId) {
          // Use /by-id endpoint for builder_id
          return await buildersService.getBuilderByBuilderId(profileId);
        } else {
          // Use /{user_id} endpoint for user_id
          return await buildersService.getBuilder(profileId);
        }
      } catch (err: any) {
        console.error('Failed to fetch builder profile:', err);
        throw err;
      }
    },
    enabled: !!profileId,
  });

  // Fetch all builder profiles for the current user
  const { data: myProfiles = [] } = useQuery({
    queryKey: ['my-builder-profiles'],
    queryFn: async () => {
      try {
        return await buildersService.getMyBuilderProfiles();
      } catch (err: any) {
        console.error('Failed to fetch my builder profiles:', err);
        return [];
      }
    },
    enabled: !!user,
  });

  // Transform API data to match page expectations
  const builder = useMemo(() => {
    if (!builderData) return null;

    return {
      id: builderData.builder_id || builderData.id,
      user_id: builderData.user_id,
      name: builderData.name || 'Builder',
      tagline: generateTaglineFromRole(builderData.role, builderData.plan_tier, builderData.title),
      location: builderData.city && builderData.state ? `${builderData.city}, ${builderData.state}` : 'Location',
      category: 'Production Builder',
      website: builderData.website || '',
      email: builderData.email || '',
      phone: builderData.phone || '',
      established: builderData.founded_year,
      description: builderData.about || 'Quality home builder dedicated to creating exceptional living experiences.',
      stats: {
        homesBuilt: '0',
        communities: builderData.communities?.length?.toString() || '0',
        awards: '0',
        rating: builderData.rating?.toFixed(1) || '0.0',
        followers: mockFollowers.length.toString(),
      },
      coverType: 'images', // Default to images
      coverImages: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2564',
        'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2564',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2564',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2564',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2564',
      ],
      coverVideo: null,
      coverVideoType: null,
      avatar: builderData.avatar || '/artitec-logo.png',
      isActive: builderData.verified || false,
      ownerId: builderData.user_id,
      certifications: builderData.certifications || [],
      specialties: builderData.specialties || [],
      licenses: builderData.licenses || [],
      memberships: builderData.memberships || [],
      contactInfo: {
        headquarters: builderData.headquarters_address || builderData.address || '',
        hours: 'Monday - Saturday: 10AM - 6PM, Sunday: 12PM - 6PM',
        salesOffice: builderData.phone || '',
        customerCare: builderData.phone || '',
      },
      communities: builderData.communities || [],
    };
  }, [builderData]);

  // Transform profiles for sidebar locations dropdown
  const builderLocations = useMemo(() => {
    return myProfiles.map((profile: any) => ({
      id: profile.builder_id || profile.user_id, // Use unique builder_id, fallback to user_id
      name: profile.name || 'Perry Homes',
      location: profile.city && profile.state ? `${profile.city}, ${profile.state}` : profile.city || 'Location',
      avatar: profile.avatar || '/artitec-logo.png',
    }));
  }, [myProfiles]);

  // Load YouTube IFrame API
  useEffect(() => {
    if (builder?.coverType === 'video' && builder?.coverVideoType === 'youtube' && !playerInitialized.current) {
      // Check if API is already loaded
      if (!(window as any).YT) {
        // Load YouTube IFrame API script
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }

      // Extract video ID from URL
      const videoId = 'V43L3yn_uUo';

      // Create player when API is ready
      const initPlayer = () => {
        const playerElement = document.getElementById('youtube-cover-player');
        if (playerElement && (window as any).YT && (window as any).YT.Player && !playerInitialized.current) {
          try {
            const player = new (window as any).YT.Player('youtube-cover-player', {
              videoId: videoId,
              playerVars: {
                autoplay: 1,
                mute: 1,
                controls: 0,
                rel: 0,
                modestbranding: 1,
                enablejsapi: 1,
                hd: 1,
                vq: 'hd1080',
                playsinline: 1,
              },
              events: {
                onReady: (event: any) => {
                  event.target.playVideo();
                },
                onStateChange: (event: any) => {
                  // When video ends (state 0), show carousel
                  if (event.data === 0) {
                    setShowCarousel(true);
                    setVideoEnded(true);
                  }
                },
              },
            });
            setVideoPlayer(player);
            playerInitialized.current = true;
          } catch (error) {
            console.error('Error creating YouTube player:', error);
          }
        }
      };

      const timer = setTimeout(() => {
        if ((window as any).YT && (window as any).YT.Player) {
          initPlayer();
        } else {
          (window as any).onYouTubeIframeAPIReady = initPlayer;
        }
      }, 100);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [builder?.coverType, builder?.coverVideoType]);

  // Auto-carousel effect when showing carousel
  useEffect(() => {
    if (showCarousel && builder?.coverImages && builder.coverImages.length > 1) {
      const interval = setInterval(() => {
        setCoverSlideIndex((prev) => {
          const nextIndex = prev === builder.coverImages.length - 1 ? 0 : prev + 1;
          // After cycling through all images once, restart video
          if (nextIndex === 0 && videoEnded) {
            setTimeout(() => {
              setShowCarousel(false);
              setVideoEnded(false);
              // Replay video if player exists
              if (videoPlayer) {
                videoPlayer.playVideo();
              }
            }, 3000); // Show first image for 3 seconds before restarting video
          }
          return nextIndex;
        });
      }, 4000); // Change image every 4 seconds

      return () => clearInterval(interval);
    }
  }, [showCarousel, builder?.coverImages, videoEnded, videoPlayer]);

  const canEdit = user?.id === builder?.user_id || (user?.role === 'community_admin' && adminMode);

  // Return loading state while checking authorization
  if (!user || isLoadingBuilder) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Handle error state
  if (builderError || !builder) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <X size={32} className="text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Profile</h2>
          <p className="text-gray-600 mb-4">Unable to load builder profile. Please try again later.</p>
          <button
            onClick={() => router.back()}
            className="px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Handle profile image upload
  const handleProfileImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !builder?.user_id) return;

    // Show preview immediately
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result as string);
    };
    reader.readAsDataURL(file);

    try {
      // Upload to server and MinIO S3 (using user_id for the upload endpoint)
      const result = await buildersService.uploadBuilderAvatar(builder.user_id, file);

      console.log('Upload successful:', result);

      // Invalidate and refetch the builder profile to get updated avatar
      queryClient.invalidateQueries({ queryKey: ['builder-profile', profileId] });

      // Show success message (optional)
      alert('Profile picture updated successfully!');
    } catch (error: any) {
      console.error('Failed to upload profile picture:', error);
      alert(`Failed to upload profile picture: ${error.message}`);
      // Revert preview on error
      setProfileImage(null);
    }
  };

  // Handle cover image upload
  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const filesArray = Array.from(files);
      setSelectedCoverFiles(filesArray);
      const newImages: string[] = [];
      filesArray.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          if (newImages.length === files.length) {
            setCoverImages(newImages);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  // Handle cover video upload
  const handleCoverVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedVideoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverVideo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Clear cover selections
  const clearCoverSelections = () => {
    setSelectedCoverFiles([]);
    setCoverImages([]);
    setSelectedVideoFile(null);
    setCoverVideo(null);
    if (coverInputRef.current) coverInputRef.current.value = '';
    if (videoInputRef.current) videoInputRef.current.value = '';
  };

  // Mock portfolio projects
  // Home Plans organized by lot size
  const homePlans: HomePlan[] = [
    // 45' Lot Plans
    {
      id: 'HP-45-1',
      name: 'The Ashford',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      sqft: '2,245',
      beds: 3,
      baths: 2.5,
      garage: 2,
      stories: 1,
      lotSize: "45'",
      startingPrice: '$385,900',
      description: 'Charming single-story home perfect for first-time buyers and young families.',
      features: ['Open Floor Plan', 'Covered Patio', 'Chef Kitchen', 'Walk-in Closets'],
      availableCommunities: ['The Highlands', 'Oak Valley Estates', 'Riverstone'],
    },
    {
      id: 'HP-45-2',
      name: 'The Bellaire',
      image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800',
      sqft: '2,580',
      beds: 4,
      baths: 2.5,
      garage: 2,
      stories: 2,
      lotSize: "45'",
      startingPrice: '$425,500',
      description: 'Two-story design with spacious living areas and modern finishes.',
      features: ['Game Room', 'Media Room Prep', 'Granite Countertops', 'Smart Home Package'],
      availableCommunities: ['The Highlands', 'Riverstone'],
    },
    {
      id: 'HP-45-3',
      name: 'The Camden',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      sqft: '2,410',
      beds: 4,
      baths: 3,
      garage: 2,
      stories: 2,
      lotSize: "45'",
      startingPrice: '$415,000',
      description: 'Family-friendly layout with dedicated home office space.',
      features: ['Home Office', 'Upstairs Game Room', 'Covered Porch', 'Energy Efficient'],
      availableCommunities: ['Oak Valley Estates', 'The Highlands'],
    },
    // 60' Lot Plans
    {
      id: 'HP-60-1',
      name: 'The Devonshire',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      sqft: '3,245',
      beds: 4,
      baths: 3.5,
      garage: 3,
      stories: 1,
      lotSize: "60'",
      startingPrice: '$545,900',
      description: 'Expansive single-story with luxury master suite and gourmet kitchen.',
      features: ['Luxury Master Suite', 'Gourmet Kitchen', 'Study', 'Extended Covered Patio'],
      availableCommunities: ['The Highlands', 'Oak Valley Estates', 'Riverstone'],
    },
    {
      id: 'HP-60-2',
      name: 'The Ellsworth',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
      sqft: '3,680',
      beds: 5,
      baths: 4,
      garage: 3,
      stories: 2,
      lotSize: "60'",
      startingPrice: '$625,000',
      description: 'Sophisticated two-story home with game room and media room.',
      features: ['Media Room', 'Game Room', 'Chef Kitchen', 'Luxury Master Bath', 'Smart Home'],
      availableCommunities: ['The Highlands', 'Riverstone'],
    },
    {
      id: 'HP-60-3',
      name: 'The Fairmont',
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800',
      sqft: '3,420',
      beds: 4,
      baths: 3.5,
      garage: 3,
      stories: 2,
      lotSize: "60'",
      startingPrice: '$565,500',
      description: 'Open-concept design with soaring ceilings and abundant natural light.',
      features: ['Vaulted Ceilings', 'Bonus Room', 'Gourmet Kitchen', 'Outdoor Living'],
      availableCommunities: ['Oak Valley Estates', 'Riverstone'],
    },
    {
      id: 'HP-60-4',
      name: 'The Georgetown',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800',
      sqft: '3,560',
      beds: 5,
      baths: 3.5,
      garage: 3,
      stories: 2,
      lotSize: "60'",
      startingPrice: '$595,900',
      description: 'Spacious family home with dedicated office and flex space.',
      features: ['Home Office', 'Flex Space', 'Game Room', 'Covered Balcony'],
      availableCommunities: ['The Highlands', 'Oak Valley Estates'],
    },
    // 65' Lot Plans
    {
      id: 'HP-65-1',
      name: 'The Hartford',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      sqft: '4,125',
      beds: 5,
      baths: 4.5,
      garage: 3,
      stories: 2,
      lotSize: "65'",
      startingPrice: '$725,000',
      description: 'Premier luxury home with resort-style master suite and entertainment spaces.',
      features: ['Resort Master Suite', 'Media Room', 'Game Room', 'Outdoor Kitchen Prep', 'Wine Room'],
      availableCommunities: ['The Highlands', 'Oak Valley Estates'],
    },
    {
      id: 'HP-65-2',
      name: 'The Kensington',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
      sqft: '4,380',
      beds: 6,
      baths: 5,
      garage: 3,
      stories: 2,
      lotSize: "65'",
      startingPrice: '$795,500',
      description: 'Grand estate home with multiple living areas and premium upgrades throughout.',
      features: ['Dual Master Suites', 'Butler Pantry', 'Game Room', 'Media Room', 'Mud Room'],
      availableCommunities: ['The Highlands', 'Riverstone'],
    },
    {
      id: 'HP-65-3',
      name: 'The Lexington',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800',
      sqft: '3,985',
      beds: 5,
      baths: 4.5,
      garage: 3,
      stories: 1,
      lotSize: "65'",
      startingPrice: '$685,900',
      description: 'Luxurious single-story living with grand entertaining spaces.',
      features: ['Open Concept', 'Study', 'Bonus Room', 'Outdoor Living', 'Premium Finishes'],
      availableCommunities: ['Oak Valley Estates', 'Riverstone'],
    },
  ];

  const portfolioProjects: PortfolioProject[] = [
    {
      id: '1',
      title: 'Lakeside Estates',
      community: 'Lakeside Estates',
      location: 'Katy, TX',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      completionDate: new Date('2024-06-15'),
      homeCount: 147,
      description: 'Luxury lakefront community featuring custom homes with premium finishes and resort-style amenities.',
      category: 'Luxury',
    },
    {
      id: '2',
      title: 'Meadowbrook Village',
      community: 'Meadowbrook Village',
      location: 'Sugar Land, TX',
      image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800',
      completionDate: new Date('2024-03-20'),
      homeCount: 234,
      description: 'Family-friendly master-planned community with top-rated schools and parks.',
      category: 'Residential',
    },
    {
      id: '3',
      title: 'The Highlands at Cedar Creek',
      community: 'Cedar Creek Highlands',
      location: 'The Woodlands, TX',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      completionDate: new Date('2023-11-10'),
      homeCount: 189,
      description: 'Upscale residential development with modern architecture and green spaces.',
      category: 'Residential',
    },
    {
      id: '4',
      title: 'Sunset Ridge Townhomes',
      community: 'Sunset Ridge',
      location: 'Pearland, TX',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      completionDate: new Date('2024-01-05'),
      homeCount: 76,
      description: 'Contemporary townhome community perfect for young professionals and families.',
      category: 'Townhome',
    },
  ];

  // Mock available homes
  const availableHomes: BuilderHome[] = [
    {
      id: '1',
      address: '123 Highland Drive',
      community: 'The Highlands',
      price: '$485,900',
      beds: 4,
      baths: 3,
      sqft: '3,245',
      garage: 2,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      status: 'available',
      features: ['Smart Home', 'Energy Star', 'Granite Countertops', 'Hardwood Floors'],
      lotSize: "60'",
      completionDate: 'Ready Now',
    },
    {
      id: '2',
      address: '456 Oakmont Circle',
      community: 'Oak Valley Estates',
      price: '$529,000',
      beds: 5,
      baths: 3.5,
      sqft: '3,680',
      garage: 3,
      image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800',
      status: 'available',
      features: ['Media Room', 'Game Room', 'Chef Kitchen', 'Master Suite'],
      lotSize: "60'",
      completionDate: 'February 2025',
    },
    {
      id: '3',
      address: '789 Maple Ridge Lane',
      community: 'Meadowbrook',
      price: '$412,500',
      beds: 3,
      baths: 2.5,
      sqft: '2,890',
      garage: 2,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      status: 'under-contract',
      features: ['Open Floor Plan', 'Study', 'Covered Patio', 'Upgraded Appliances'],
      lotSize: "45'",
      completionDate: 'January 2025',
    },
    {
      id: '4',
      address: '321 Willow Creek Drive',
      community: 'Lakeside Estates',
      price: '$675,000',
      beds: 5,
      baths: 4.5,
      sqft: '4,520',
      garage: 3,
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      status: 'available',
      features: ['Pool Ready Yard', 'Wine Cellar', 'Butler Pantry', 'Guest Suite'],
      lotSize: "65'",
      completionDate: 'March 2025',
    },
  ];

  // Mock floor plans
  const floorPlans: FloorPlan[] = [
    {
      id: '1',
      name: 'The Savannah',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800',
      sqft: '3,245',
      beds: 4,
      baths: 3,
      garage: 2,
      stories: 2,
      startingPrice: '$475,000',
      description: 'Popular two-story design with open concept living, spacious master suite, and flex room.',
      features: ['Open Floor Plan', 'Master Down', 'Game Room', 'Study', 'Covered Patio'],
    },
    {
      id: '2',
      name: 'The Ashton',
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800',
      sqft: '3,680',
      beds: 5,
      baths: 3.5,
      garage: 3,
      stories: 2,
      startingPrice: '$515,000',
      description: 'Spacious family home with media room, chef kitchen, and luxury master retreat.',
      features: ['Media Room', 'Chef Kitchen', 'Butler Pantry', 'Game Room', 'Extended Patio'],
    },
    {
      id: '3',
      name: 'The Madison',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800',
      sqft: '2,890',
      beds: 3,
      baths: 2.5,
      garage: 2,
      stories: 1,
      startingPrice: '$395,000',
      description: 'Single-story living at its finest with split bedroom layout and open living space.',
      features: ['Single Story', 'Split Bedrooms', 'Office', 'Breakfast Nook', 'Mud Room'],
    },
    {
      id: '4',
      name: 'The Wellington',
      image: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800',
      sqft: '4,520',
      beds: 5,
      baths: 4.5,
      garage: 3,
      stories: 2,
      startingPrice: '$645,000',
      description: 'Luxury estate home with resort-style master, wine cellar, and outdoor living.',
      features: ['Wine Cellar', 'Master Retreat', 'Guest Suite', 'Exercise Room', 'Outdoor Kitchen'],
    },
  ];

  // Mock communities
  const builderCommunities: BuilderCommunity[] = [
    {
      id: '1',
      name: 'The Highlands',
      location: 'Spring, TX',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
      totalHomes: 250,
      availableHomes: 23,
      priceRange: '$425K - $595K',
      amenities: ['Pool', 'Clubhouse', 'Playground', 'Walking Trails', 'Dog Park'],
      salesRep: {
        name: 'Jennifer Martinez',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        phone: '(281) 555-0150',
        email: 'j.martinez@perryhomes.com',
      },
    },
    {
      id: '2',
      name: 'Oak Valley Estates',
      location: 'Cypress, TX',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
      totalHomes: 180,
      availableHomes: 15,
      priceRange: '$485K - $675K',
      amenities: ['Resort Pool', 'Fitness Center', 'Tennis Courts', 'Community Garden'],
      salesRep: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        phone: '(281) 555-0151',
        email: 'm.chen@perryhomes.com',
      },
    },
    {
      id: '3',
      name: 'Meadowbrook Village',
      location: 'League City, TX',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      totalHomes: 320,
      availableHomes: 42,
      priceRange: '$395K - $525K',
      amenities: ['Splash Pad', 'Parks', 'Event Lawn', 'BBQ Areas', 'Sport Court'],
      salesRep: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        phone: '(281) 555-0152',
        email: 's.johnson@perryhomes.com',
      },
    },
  ];

  // Mock reviews
  const builderReviews: BuilderReview[] = [
    {
      id: '1',
      homeowner: {
        name: 'Sarah & John Miller',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        address: 'The Highlands',
      },
      rating: 5,
      date: new Date('2024-11-20'),
      review: 'Perry Homes exceeded our expectations in every way! From the initial design consultation to the final walkthrough, their team was professional, responsive, and dedicated to making our dream home a reality. The quality of craftsmanship is outstanding, and we love our new home!',
      homeModel: 'The Savannah',
      verified: true,
    },
    {
      id: '2',
      homeowner: {
        name: 'Michael & Jennifer Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        address: 'Oak Valley Estates',
      },
      rating: 5,
      date: new Date('2024-10-15'),
      review: 'We couldn\'t be happier with our Perry home! The attention to detail, modern finishes, and energy-efficient features make it perfect for our family. The customer service team was amazing throughout the entire process.',
      homeModel: 'The Ashton',
      verified: true,
    },
    {
      id: '3',
      homeowner: {
        name: 'David & Amanda Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        address: 'Meadowbrook Village',
      },
      rating: 4,
      date: new Date('2024-09-28'),
      review: 'Great experience building with Perry Homes. The process was smooth, and they were very accommodating with our custom requests. Minor delays during construction, but overall very satisfied with our beautiful new home.',
      homeModel: 'The Madison',
      verified: true,
    },
    {
      id: '4',
      homeowner: {
        name: 'Robert & Lisa Thompson',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        address: 'Lakeside Estates',
      },
      rating: 5,
      date: new Date('2024-08-12'),
      review: 'Building our luxury home with Perry was an incredible experience. Their design team helped us create exactly what we envisioned, and the build quality is exceptional. We love showing off our home to friends and family!',
      homeModel: 'The Wellington',
      verified: true,
    },
  ];

  // Mock posts feed
  const builderPosts: BuilderPost[] = [
    {
      id: '1',
      type: 'new-listing',
      author: {
        type: 'sales-rep',
        name: 'Jennifer Martinez',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        title: 'Sales Representative',
        phone: '(281) 555-0150',
        email: 'j.martinez@perryhomes.com',
      },
      content: {
        text: 'Exciting new listing in The Highlands! This stunning 4-bedroom home features modern finishes, a gourmet kitchen, and a resort-style backyard. Perfect for families looking for luxury living in Spring, TX.',
        images: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
          'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800',
        ],
        listing: {
          address: '123 Highland Drive',
          community: 'The Highlands, Spring TX',
          price: '$485,900',
          beds: 4,
          baths: 3,
          sqft: '3,245',
          features: ['Smart Home', 'Energy Star', 'Granite Countertops', 'Hardwood Floors'],
        },
      },
      timestamp: new Date('2024-12-28T10:30:00'),
      stats: {
        likes: 47,
        comments: 12,
        shares: 8,
        views: 342,
      },
      isLiked: false,
      isBookmarked: false,
    },
    {
      id: '2',
      type: 'promotion',
      author: {
        type: 'builder',
        name: 'Perry Homes',
        avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop',
        title: 'Home Builder',
      },
      content: {
        text: 'Limited Time Offer! Get $15,000 in design upgrades when you purchase a home in Oak Valley Estates before December 31st. Upgrade your kitchen, bathrooms, flooring, and more!',
        images: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'],
        promotion: {
          title: '$15,000 Design Upgrades',
          description: 'Choose from premium countertops, hardwood floors, upgraded appliances, and designer lighting packages.',
          validUntil: 'December 31, 2024',
        },
      },
      timestamp: new Date('2024-12-27T14:15:00'),
      stats: {
        likes: 89,
        comments: 23,
        shares: 34,
        views: 567,
      },
      isLiked: true,
      isBookmarked: true,
    },
    {
      id: '3',
      type: 'community-news',
      author: {
        type: 'builder',
        name: 'Perry Homes',
        avatar: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=100&h=100&fit=crop',
        title: 'Home Builder',
      },
      content: {
        text: 'We\'re thrilled to announce that Meadowbrook Village has been awarded "Community of the Year" by the Greater Houston Builders Association! Thank you to all our homeowners for making this community amazing.',
        images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'],
      },
      timestamp: new Date('2024-12-25T16:45:00'),
      stats: {
        likes: 124,
        comments: 31,
        shares: 22,
        views: 678,
      },
      isLiked: true,
      isBookmarked: false,
    },
    {
      id: '4',
      type: 'new-listing',
      author: {
        type: 'sales-rep',
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        title: 'Sales Representative',
        phone: '(281) 555-0152',
        email: 's.johnson@perryhomes.com',
      },
      content: {
        text: 'Just listed! Beautiful single-story home in Meadowbrook Village. Open floor plan, spacious master suite, and a large backyard perfect for entertaining. Move-in ready!',
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
        listing: {
          address: '789 Maple Ridge Lane',
          community: 'Meadowbrook Village, League City TX',
          price: '$412,500',
          beds: 3,
          baths: 2.5,
          sqft: '2,890',
          features: ['Open Floor Plan', 'Study', 'Covered Patio', 'Upgraded Appliances'],
        },
      },
      timestamp: new Date('2024-12-24T11:20:00'),
      stats: {
        likes: 38,
        comments: 9,
        shares: 6,
        views: 289,
      },
      isLiked: false,
      isBookmarked: true,
    },
  ];

  const getPostTypeLabel = (type: PostType) => {
    const labels = {
      'new-listing': 'New Listing',
      'promotion': 'Promotion',
      'update': 'Update',
      'open-house': 'Open House',
      'community-news': 'Community News',
    };
    return labels[type];
  };

  const getPostTypeColor = (type: PostType) => {
    const colors = {
      'new-listing': 'bg-blue-100 text-blue-700',
      'promotion': 'bg-purple-100 text-purple-700',
      'update': 'bg-green-100 text-green-700',
      'open-house': 'bg-orange-100 text-orange-700',
      'community-news': 'bg-yellow-100 text-yellow-700',
    };
    return colors[type];
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <BuilderSideNav
        user={user}
        currentBuilder={{
          id: builder.id,
          name: builder.name,
          location: builder.location,
          avatar: builder.avatar,
        }}
        activeTab={activeTab}
        builderLocations={builderLocations}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        onOpenSettings={() => setShowSettingsModal(true)}
      />

      <div className={`flex-1 flex flex-col min-w-0 ${themeClasses.containerBg}`}>
        <main className={`flex-1 flex flex-col h-full overflow-hidden ${themeClasses.mainBg} relative`}>
          {/* Top Navigation */}
          <header className="absolute top-0 left-0 right-0 z-30 h-16 px-8 flex items-center justify-between pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto">
              <Link
                href="/feed"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
              >
                <ChevronLeft size={16} />
              </Link>
              <span className="text-sm text-white/80 font-medium drop-shadow-md">Builders</span>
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
                  placeholder="Search builders..."
                  className="bg-black/40 backdrop-blur-md border border-white/10 text-sm text-white rounded-full pl-9 pr-4 py-2 w-64 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all placeholder:text-zinc-400"
                />
              </div>
              <button className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors">
                <Building size={16} />
              </button>
            </div>
          </header>

        <div className="flex-1 overflow-y-auto">
          {/* Enhanced Cover Section - Carousel/Video */}
          <div className="h-96 w-full bg-gradient-to-r from-slate-900 via-[#1e293b] to-slate-800 relative overflow-hidden group border-b-2 border-brand-400">
            {/* YouTube Video Player - Always in DOM, visibility toggled */}
            {!coverVideo && builder.coverType === 'video' && builder.coverVideoType === 'youtube' && (
              <div
                id="youtube-cover-player"
                className={`absolute inset-0 w-full h-full pointer-events-none opacity-85 transition-opacity duration-500 ${
                  showCarousel ? 'opacity-0 invisible' : 'opacity-85 visible'
                }`}
                style={{ backgroundColor: '#000' }}
              />
            )}

            {/* Uploaded Video Player */}
            {coverVideo && (
              <div className={`absolute inset-0 transition-opacity duration-500 ${
                showCarousel ? 'opacity-0 invisible' : 'opacity-85 visible'
              }`}>
                <video
                  src={coverVideo}
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  muted
                  loop
                />
              </div>
            )}

            {/* Image Carousel - Always in DOM, visibility toggled */}
            <div className={`absolute inset-0 transition-opacity duration-500 ${
              showCarousel ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}>
              {(coverImages.length > 0 ? coverImages : builder.coverImages)?.map((image: string, index: number) => (
                <div
                  key={index}
                  className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
                    index === coverSlideIndex ? 'opacity-60' : 'opacity-0'
                  }`}
                  style={{ backgroundImage: `url('${image}')` }}
                />
              ))}

              {/* Carousel Navigation Arrows */}
              {builder.coverImages && builder.coverImages.length > 1 && (
                <>
                  <button
                    onClick={() => setCoverSlideIndex((prev) =>
                      prev === 0 ? builder.coverImages.length - 1 : prev - 1
                    )}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white p-3 rounded-full border border-white/20 transition-all opacity-0 group-hover:opacity-100 z-20 pointer-events-auto"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() => setCoverSlideIndex((prev) =>
                      prev === builder.coverImages.length - 1 ? 0 : prev + 1
                    )}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white p-3 rounded-full border border-white/20 transition-all opacity-0 group-hover:opacity-100 z-20 pointer-events-auto"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Carousel Dots Indicator */}
              {builder.coverImages && builder.coverImages.length > 1 && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                  {builder.coverImages.map((_: any, index: number) => (
                    <button
                      key={index}
                      onClick={() => setCoverSlideIndex(index)}
                      className={`transition-all rounded-full pointer-events-auto ${
                        index === coverSlideIndex
                          ? 'w-8 h-2 bg-white'
                          : 'w-2 h-2 bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Skip to Carousel Button */}
            {!showCarousel && builder.coverType === 'video' && (
              <div className="absolute top-4 right-4 flex gap-2 z-20 pointer-events-auto">
                <button
                  onClick={() => {
                    setShowCarousel(true);
                    setVideoEnded(true);
                  }}
                  className="bg-black/50 backdrop-blur-md hover:bg-black/60 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-2 transition-colors"
                >
                  <ImageIcon size={14} />
                  View Photos
                </button>
              </div>
            )}

            {/* Back to Video Button */}
            {showCarousel && builder.coverType === 'video' && videoEnded && (
              <div className="absolute top-4 right-4 flex gap-2 z-20 pointer-events-auto">
                <button
                  onClick={() => {
                    setShowCarousel(false);
                    setVideoEnded(false);
                    // Replay video if player exists
                    if (videoPlayer) {
                      videoPlayer.playVideo();
                    }
                  }}
                  className="bg-black/50 backdrop-blur-md hover:bg-black/60 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 flex items-center gap-2 transition-colors"
                >
                  <Play size={14} />
                  Play Video
                </button>
              </div>
            )}

            {/* Gradient Overlay */}
            <div className={`absolute inset-0 ${themeClasses.coverGradient} pointer-events-none`} />

            {/* Edit Button */}
            {canEdit && (
              <>
                {/* File Inputs */}
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleCoverImageChange}
                  className="hidden"
                />
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleCoverVideoChange}
                  className="hidden"
                />

                {/* Edit Buttons */}
                <div className="absolute bottom-4 right-4 flex gap-2 z-20 pointer-events-auto">
                  <button
                    onClick={() => coverInputRef.current?.click()}
                    className="bg-black/30 backdrop-blur-md hover:bg-black/40 text-white text-xs font-medium px-3 py-1.5 rounded-md border border-white/10 flex items-center gap-2 transition-colors"
                  >
                    <Camera size={14} />
                    Add Photos
                  </button>
                  <button
                    onClick={() => videoInputRef.current?.click()}
                    className="bg-black/30 backdrop-blur-md hover:bg-black/40 text-white text-xs font-medium px-3 py-1.5 rounded-md border border-white/10 flex items-center gap-2 transition-colors"
                  >
                    <Film size={14} />
                    Add Video
                  </button>
                </div>

                {/* Selected Files Preview */}
                {(selectedCoverFiles.length > 0 || selectedVideoFile) && (
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md rounded-lg shadow-lg p-3 max-w-xs z-20 pointer-events-auto">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-semibold text-gray-900">Selected Files</h4>
                      <button
                        onClick={clearCoverSelections}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    {selectedCoverFiles.length > 0 && (
                      <div className="mb-2">
                        <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                          <ImageIcon size={12} />
                          <span className="font-medium">{selectedCoverFiles.length} Image{selectedCoverFiles.length > 1 ? 's' : ''}</span>
                        </div>
                        <div className="space-y-1 max-h-32 overflow-y-auto">
                          {selectedCoverFiles.map((file, idx) => (
                            <div key={idx} className="text-xs text-gray-500 truncate bg-gray-50 px-2 py-1 rounded">
                              {file.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedVideoFile && (
                      <div>
                        <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                          <Film size={12} />
                          <span className="font-medium">Video</span>
                        </div>
                        <div className="text-xs text-gray-500 truncate bg-gray-50 px-2 py-1 rounded">
                          {selectedVideoFile.name}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Profile Info Container */}
          <div className="max-w-6xl mx-auto px-6 pb-6">
            <div className="relative -mt-6 mb-6 flex flex-col md:flex-row md:items-end gap-6">
              {/* Avatar */}
              <div className="relative group">
                <div className={`relative w-36 h-36 rounded-full ${themeClasses.avatarRing} p-1 shadow-xl shadow-slate-200/50`}>
                    <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-white overflow-hidden relative">
                      {profileImage || builder.avatar ? (
                        <Image
                          src={profileImage || builder.avatar}
                          alt={builder.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <Hammer size={48} className="text-white" />
                      )}
                      {canEdit && (
                        <>
                          <input
                            ref={profileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleProfileImageChange}
                            className="hidden"
                          />
                          <div
                            onClick={() => profileInputRef.current?.click()}
                            className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          >
                            <Upload size={24} />
                          </div>
                        </>
                      )}
                    </div>
                    {builder.isActive && (
                      <div
                        className="absolute -bottom-1 -right-1 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
                        title="Verified"
                      >
                        <svg className="w-full h-full text-green-600 drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
              </div>

              {/* Text Info */}
              <div className="flex-1 pb-1">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      <h1 className={`text-3xl font-bold ${themeClasses.headingText} tracking-tight mb-2`}>
                        {builder.name}
                      </h1>

                      <div className="flex flex-col gap-1.5">
                        {/* Community */}
                        {builderData?.community_name && (
                          <p className={`${themeClasses.metaText} text-base font-medium flex items-center gap-1.5`}>
                            <MapPin size={16} className="text-gray-400" />
                            {builderData.community_name}
                          </p>
                        )}

                        {/* Tier & Followers */}
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span>{builder.tagline}</span>
                          <span className="text-gray-300">·</span>
                          <button
                            onClick={() => setShowFollowersModal(true)}
                            className="flex items-center gap-1.5 hover:text-gray-900 transition-colors"
                          >
                            <Heart size={14} className="text-red-500" />
                            {builder.stats.followers || '0'} followers
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button className={`px-4 py-2 border rounded-md text-sm font-medium shadow-sm transition-all flex items-center gap-2 ${themeClasses.buttonPrimary}`}>
                        <Share2 size={16} />
                        Share
                      </button>
                      <button
                        onClick={() => setIsFollowing(!isFollowing)}
                        className={`px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-all flex items-center gap-2 ${
                          isFollowing
                            ? 'bg-gray-900 text-white hover:bg-gray-800'
                            : themeClasses.buttonPrimary
                        }`}
                      >
                        <CheckCircle size={16} />
                        {isFollowing ? 'Joined' : 'Join'}
                      </button>
                      <button
                        onClick={() => setShowSettingsModal(true)}
                        className={`p-2 border rounded-md transition-all ${themeClasses.buttonPrimary}`}
                        title="Settings"
                      >
                        <Settings size={18} />
                      </button>
                    </div>
                  </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
            <div className={`border-b ${themeClasses.tabBorder} mb-8 sticky top-0 ${themeClasses.tabBg} backdrop-blur z-20 max-w-6xl mx-auto px-6`}>
              <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
                <TabLink active={activeTab === 'feed'} onClick={() => handleTabClick('feed')} badge={builderPosts.length}>
                  Feed
                </TabLink>
                <TabLink active={activeTab === 'about'} onClick={() => handleTabClick('about')}>
                  About
                </TabLink>
                <TabLink active={activeTab === 'home-plans'} onClick={() => handleTabClick('home-plans')} badge={homePlans.length}>
                  Home Plans
                </TabLink>
                <TabLink active={activeTab === 'available-homes'} onClick={() => handleTabClick('available-homes')} badge={availableHomes.filter(h => h.status === 'available').length}>
                  Available Homes
                </TabLink>
                <TabLink active={activeTab === 'communities'} onClick={() => handleTabClick('communities')}>
                  Communities
                </TabLink>
              </div>
            </div>

            {/* Tab Content */}
            {/* Feed Tab */}
            {activeTab === 'feed' && (
              <div className="max-w-6xl mx-auto px-6 pb-12">
                <div className="mb-8 flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Latest Updates</h2>
                    <p className="text-gray-600">News, listings, and updates from {builder?.name || 'this builder'} and our sales team</p>
                  </div>
                  {/* Create Post Section */}
                  <CreatePostCard
                    profileAvatar={builder?.avatar}
                    profileName={builder?.name || 'Builder'}
                    onSubmit={async (data) => {
                      console.log('Creating post:', data);
                      // TODO: Implement API call to create post
                    }}
                    postTypes={['update', 'listing', 'promotion']}
                    compact={true}
                  />
                </div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
                  {builderPosts.map((post) => (
                    <div key={post.id} className="break-inside-avoid mb-6 inline-block w-full bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      {/* Post Header */}
                      <div className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                            <Image
                              src={post.author.avatar}
                              alt={post.author.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-gray-900 text-sm truncate">{post.author.name}</h3>
                            <p className="text-xs text-gray-600 truncate">{post.author.title}</p>
                            <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                              <span className="text-xs text-gray-500">{formatTimestamp(post.timestamp)}</span>
                              <span className="w-1 h-1 bg-gray-300 rounded-full" />
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPostTypeColor(post.type)}`}>
                                {getPostTypeLabel(post.type)}
                              </span>
                            </div>
                          </div>
                          {post.author.type === 'sales-rep' && post.author.phone && (
                            <div className="flex gap-1.5 flex-shrink-0">
                              <a
                                href={`tel:${post.author.phone}`}
                                className="p-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                title="Call"
                              >
                                <Phone size={14} className="text-gray-600" />
                              </a>
                              <a
                                href={`mailto:${post.author.email}`}
                                className="p-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                title="Email"
                              >
                                <Mail size={14} className="text-gray-600" />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Post Content */}
                      <div className="px-4 pb-3">
                        <p className="text-gray-800 text-sm line-clamp-2">{post.content.text}</p>
                      </div>

                      {/* Images */}
                      {post.content.images && post.content.images.length > 0 && (
                        <div className="space-y-2">
                          {post.content.images.map((image, idx) => (
                            <div key={idx} className="relative w-full aspect-[4/3]">
                              <Image
                                src={image}
                                alt={`Post image ${idx + 1}`}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Listing Details */}
                      {post.content.listing && (
                        <div className="mx-4 my-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="mb-2">
                            <h4 className="font-bold text-sm text-gray-900 mb-1 line-clamp-1">{post.content.listing.address}</h4>
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1 text-xs text-gray-600">
                                <MapPin size={12} />
                                <span className="truncate">{post.content.listing.community}</span>
                              </div>
                              <div className="text-lg font-bold text-gray-900 flex-shrink-0">{post.content.listing.price}</div>
                            </div>
                          </div>
                          <div className="flex items-center justify-around py-2 border-t border-gray-200 mb-2">
                            <div className="flex items-center gap-1 text-xs">
                              <Bed size={14} className="text-gray-600" />
                              <span className="font-semibold text-gray-900">{post.content.listing.beds}</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs">
                              <Bath size={14} className="text-gray-600" />
                              <span className="font-semibold text-gray-900">{post.content.listing.baths}</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs">
                              <Maximize2 size={14} className="text-gray-600" />
                              <span className="font-semibold text-gray-900">{post.content.listing.sqft}</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {post.content.listing.features.slice(0, 3).map((feature, idx) => (
                              <span key={idx} className="bg-white text-gray-700 px-2 py-0.5 rounded-full text-xs border border-gray-200">
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Promotion Details */}
                      {post.content.promotion && (
                        <div className="mx-4 my-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <Tag className="text-purple-600" size={14} />
                            <h4 className="font-bold text-sm text-purple-900 line-clamp-1">{post.content.promotion.title}</h4>
                          </div>
                          <p className="text-xs text-gray-700 mb-2 line-clamp-2">{post.content.promotion.description}</p>
                          <div className="flex items-center gap-1.5 text-xs text-purple-700">
                            <Calendar size={12} />
                            <span>Valid until {post.content.promotion.validUntil}</span>
                          </div>
                        </div>
                      )}

                      {/* Post Actions */}
                      <div className="px-4 py-2.5 border-t border-gray-100">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <button className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${post.isLiked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'}`}>
                              <Heart size={16} fill={post.isLiked ? 'currentColor' : 'none'} />
                              <span className="text-xs">{post.stats.likes}</span>
                            </button>
                            <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
                              <MessageCircle size={16} />
                              <span className="text-xs">{post.stats.comments}</span>
                            </button>
                            <button className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">
                              <Share2 size={16} />
                            </button>
                          </div>
                          <button className={`flex items-center transition-colors ${post.isBookmarked ? 'text-yellow-600' : 'text-gray-600 hover:text-yellow-600'}`}>
                            <Bookmark size={16} fill={post.isBookmarked ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Home Plans Tab */}
            {activeTab === 'home-plans' && (
              <div className="max-w-6xl mx-auto px-6 pb-12">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Home Plans by Lot Size</h2>
                    <p className="text-gray-600">Explore our collection of thoughtfully designed floor plans across Houston area communities</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Filter size={18} className="text-gray-400" />
                    <select
                      value={homePlanCommunityFilter}
                      onChange={(e) => setHomePlanCommunityFilter(e.target.value)}
                      className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Communities</option>
                      <option value="The Highlands">The Highlands</option>
                      <option value="Oak Valley Estates">Oak Valley Estates</option>
                      <option value="Riverstone">Riverstone</option>
                    </select>
                  </div>
                </div>

                {/* Filter plans by community */}
                {['45\'', '60\'', '65\''].map((lotSize) => {
                  const filteredPlans = homePlans.filter(plan =>
                    plan.lotSize === lotSize &&
                    (homePlanCommunityFilter === 'all' || plan.availableCommunities.includes(homePlanCommunityFilter))
                  );

                  if (filteredPlans.length === 0) return null;

                  return (
                    <div key={lotSize} className="mb-12">
                      <div className="mb-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{lotSize} Lot Plans</h3>
                        <p className="text-sm text-gray-600">{filteredPlans.length} plan{filteredPlans.length !== 1 ? 's' : ''} available</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredPlans.map((plan) => (
                          <div key={plan.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200">
                            <div className="relative h-56">
                              <Image
                                src={plan.image}
                                alt={plan.name}
                                fill
                                className="object-cover"
                              />
                              <div className="absolute top-4 left-4">
                                <span className="bg-gradient-to-r from-brand-400 to-brand-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                                  {plan.lotSize} Lot
                                </span>
                              </div>
                              <div className="absolute top-4 right-4">
                                <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-900">
                                  {plan.stories} Story
                                </span>
                              </div>
                            </div>
                            <div className="p-5">
                              <h4 className="text-lg font-bold text-gray-900 mb-1">{plan.name}</h4>
                              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{plan.description}</p>

                              {/* Key Details */}
                              <div className="grid grid-cols-4 gap-2 mb-4 pb-4 border-b border-gray-100">
                                <div className="text-center">
                                  <Bed size={16} className="text-gray-400 mx-auto mb-1" />
                                  <p className="text-xs font-semibold text-gray-900">{plan.beds}</p>
                                  <p className="text-xs text-gray-500">Beds</p>
                                </div>
                                <div className="text-center">
                                  <Bath size={16} className="text-gray-400 mx-auto mb-1" />
                                  <p className="text-xs font-semibold text-gray-900">{plan.baths}</p>
                                  <p className="text-xs text-gray-500">Baths</p>
                                </div>
                                <div className="text-center">
                                  <Home size={16} className="text-gray-400 mx-auto mb-1" />
                                  <p className="text-xs font-semibold text-gray-900">{plan.garage}</p>
                                  <p className="text-xs text-gray-500">Garage</p>
                                </div>
                                <div className="text-center">
                                  <Maximize2 size={16} className="text-gray-400 mx-auto mb-1" />
                                  <p className="text-xs font-semibold text-gray-900">{plan.sqft}</p>
                                  <p className="text-xs text-gray-500">Sq Ft</p>
                                </div>
                              </div>

                              {/* Features */}
                              <div className="mb-4">
                                <p className="text-xs font-semibold text-gray-700 mb-2">Features</p>
                                <div className="flex flex-wrap gap-1">
                                  {plan.features.slice(0, 3).map((feature, idx) => (
                                    <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                      {feature}
                                    </span>
                                  ))}
                                  {plan.features.length > 3 && (
                                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                      +{plan.features.length - 3} more
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Available Communities */}
                              <div className="mb-4">
                                <p className="text-xs font-semibold text-gray-700 mb-2">Available in</p>
                                <div className="flex flex-wrap gap-1">
                                  {plan.availableCommunities.map((community, idx) => (
                                    <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded flex items-center gap-1">
                                      <MapPin size={10} />
                                      {community}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Price and CTA */}
                              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                <div>
                                  <p className="text-xs text-gray-500">Starting at</p>
                                  <p className="text-xl font-bold text-gray-900">{plan.startingPrice}</p>
                                </div>
                                <button className="px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-lg transition-colors">
                                  View Details
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}

                {/* No results message */}
                {homePlans.filter(plan =>
                  homePlanCommunityFilter === 'all' || plan.availableCommunities.includes(homePlanCommunityFilter)
                ).length === 0 && (
                  <div className="text-center py-16">
                    <Building size={48} className="text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No plans available</h3>
                    <p className="text-gray-600">Try selecting a different community filter</p>
                  </div>
                )}
              </div>
            )}

            {/* Available Homes Tab */}
            {activeTab === 'available-homes' && (
              <div className="max-w-6xl mx-auto px-6 pb-12">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Available Homes</h2>
                    <p className="text-gray-600">Find your dream home - Move-in ready and under construction</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
                      >
                        <Grid size={18} />
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-500'}`}
                      >
                        <List size={18} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6">
                  <div className="flex items-center gap-3">
                    <Filter size={18} className="text-gray-400" />
                    <div className="flex gap-2 flex-wrap">
                      <button
                        onClick={() => setHomeFilter('all')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          homeFilter === 'all'
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        All Homes
                      </button>
                      <button
                        onClick={() => setHomeFilter('available')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          homeFilter === 'available'
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Available
                      </button>
                      <button
                        onClick={() => setHomeFilter('ready-now')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          homeFilter === 'ready-now'
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        Move-In Ready
                      </button>
                    </div>
                  </div>
                </div>

                {/* Homes Grid */}
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-4'}>
                  {availableHomes
                    .filter((home) => {
                      if (homeFilter === 'available') return home.status === 'available';
                      if (homeFilter === 'ready-now') return home.completionDate === 'Ready Now';
                      return true;
                    })
                    .map((home) => (
                      <div
                        key={home.id}
                        className={`bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-shadow ${
                          viewMode === 'list' ? 'flex' : ''
                        }`}
                      >
                        <div className={`relative ${viewMode === 'grid' ? 'h-64' : 'w-80 h-56'}`}>
                          <Image
                            src={home.image}
                            alt={home.address}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                home.status === 'available'
                                  ? 'bg-green-100 text-green-700'
                                  : home.status === 'under-contract'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {home.status === 'available' ? 'Available' : home.status === 'under-contract' ? 'Under Contract' : 'Sold'}
                            </span>
                          </div>
                          {home.completionDate === 'Ready Now' && (
                            <div className="absolute top-4 right-4">
                              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                Move-In Ready
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="p-6 flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-1">{home.address}</h3>
                              <p className="text-sm text-gray-600">{home.community}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-gray-900">{home.price}</p>
                            </div>
                          </div>

                          <div className="grid grid-cols-5 gap-3 py-4 border-y border-gray-100 mb-4">
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 text-gray-900 mb-1">
                                <Bed size={16} />
                                <span className="font-semibold">{home.beds}</span>
                              </div>
                              <p className="text-xs text-gray-500">Beds</p>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 text-gray-900 mb-1">
                                <Bath size={16} />
                                <span className="font-semibold">{home.baths}</span>
                              </div>
                              <p className="text-xs text-gray-500">Baths</p>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 text-gray-900 mb-1">
                                <Maximize2 size={16} />
                                <span className="font-semibold">{home.sqft}</span>
                              </div>
                              <p className="text-xs text-gray-500">Sq Ft</p>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 text-gray-900 mb-1">
                                <Layers size={16} />
                                <span className="font-semibold">{home.lotSize}</span>
                              </div>
                              <p className="text-xs text-gray-500">Lot Size</p>
                            </div>
                            <div className="text-center">
                              <div className="flex items-center justify-center gap-1 text-gray-900 mb-1">
                                <Home size={16} />
                                <span className="font-semibold">{home.garage}</span>
                              </div>
                              <p className="text-xs text-gray-500">Garage</p>
                            </div>
                          </div>

                          <div className="mb-4">
                            <div className="flex flex-wrap gap-2">
                              {home.features.slice(0, 3).map((feature, idx) => (
                                <span
                                  key={idx}
                                  className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium"
                                >
                                  {feature}
                                </span>
                              ))}
                              {home.features.length > 3 && (
                                <span className="text-gray-500 px-2 py-1 text-xs">
                                  +{home.features.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <button className="flex-1 bg-gray-900 hover:bg-gray-800 text-white py-2.5 rounded-lg text-sm font-medium transition-colors">
                              Schedule Tour
                            </button>
                            <button className="px-4 py-2.5 border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors">
                              <Heart size={18} className="text-gray-600" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Communities Tab */}
            {activeTab === 'communities' && (
              <div className="max-w-6xl mx-auto px-6 pb-12">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Communities</h2>
                  <p className="text-gray-600">Discover the communities where we build</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {builderCommunities.map((community) => (
                    <div key={community.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                      <div className="relative h-48">
                        <Image
                          src={community.image}
                          alt={community.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{community.name}</h3>
                        <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-4">
                          <MapPin size={14} />
                          <span>{community.location}</span>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Price Range</span>
                            <span className="font-semibold text-gray-900">{community.priceRange}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Available Homes</span>
                            <span className="font-semibold text-green-600">{community.availableHomes} of {community.totalHomes}</span>
                          </div>
                        </div>

                        <div className="mb-4">
                          <p className="text-xs text-gray-500 mb-2">Amenities</p>
                          <div className="flex flex-wrap gap-1">
                            {community.amenities.slice(0, 3).map((amenity, idx) => (
                              <span
                                key={idx}
                                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                              >
                                {amenity}
                              </span>
                            ))}
                            {community.amenities.length > 3 && (
                              <span className="text-gray-500 px-2 py-1 text-xs">
                                +{community.amenities.length - 3}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Sales Representative */}
                        <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <p className="text-xs font-semibold text-gray-700 mb-2">Sales Representative</p>
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                              <Image
                                src={community.salesRep.avatar}
                                alt={community.salesRep.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-sm text-gray-900 truncate">{community.salesRep.name}</p>
                              <div className="flex items-center gap-2 text-xs text-gray-600">
                                <a href={`tel:${community.salesRep.phone}`} className="hover:text-blue-600 transition-colors flex items-center gap-1">
                                  <Phone size={12} />
                                  {community.salesRep.phone}
                                </a>
                              </div>
                            </div>
                            <a
                              href={`mailto:${community.salesRep.email}`}
                              className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                              title="Send email"
                            >
                              <Mail size={14} className="text-gray-600" />
                            </a>
                          </div>
                        </div>

                        <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                          View Community
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* About Tab */}
            {activeTab === 'about' && (
              <div className="max-w-6xl mx-auto px-6 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Company Description */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">About {builder.name}</h3>
                    <div className="prose prose-sm max-w-none text-gray-600">
                      {builder.description.split('\n\n').map((paragraph: string, idx: number) => (
                        <p key={idx} className="mb-4 last:mb-0">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                    {/* Certifications */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Award className="text-gray-900" size={20} />
                      <h3 className="text-lg font-bold text-gray-900">Certifications & Memberships</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {builder.certifications.map((cert: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                          <ShieldCheck className="text-green-600 flex-shrink-0" size={18} />
                          <span className="text-sm text-gray-700">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                    {/* Specialties */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="text-gray-900" size={20} />
                      <h3 className="text-lg font-bold text-gray-900">Our Specialties</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {builder.specialties.map((specialty: string, idx: number) => (
                        <span
                          key={idx}
                          className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium border border-blue-200"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                    {/* Awards & Recognition */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center gap-2 mb-6">
                      <Award className="text-brand-500" size={20} />
                      <h3 className="text-lg font-bold text-gray-900">Awards & Recognition</h3>
                    </div>
                    <div className="space-y-3">
                      {/* Builder of the Year - Featured with Gold */}
                      <div className="group relative overflow-hidden rounded-lg border-2 border-brand-400/20 bg-gradient-to-r from-brand-50/50 to-white hover:border-brand-400/30 transition-all duration-200">
                        <div className="absolute inset-0 bg-gradient-to-r from-brand-100/30 to-transparent opacity-40"></div>
                        <div className="relative flex items-start gap-4 p-4">
                          <div className="w-14 h-14 bg-gradient-to-br from-brand-400 to-brand-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                            <Award size={24} className="text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h4 className="font-semibold text-gray-900 leading-tight">Builder of the Year</h4>
                              <span className="text-xs font-semibold text-brand-700 bg-brand-100 px-2 py-1 rounded whitespace-nowrap">2024</span>
                            </div>
                            <p className="text-sm text-gray-700 font-medium mb-1">Greater Houston Builders Association</p>
                            <p className="text-xs text-gray-500 leading-relaxed">Recognized for excellence in quality and customer satisfaction</p>
                          </div>
                        </div>
                      </div>

                      {/* Customer Service Award */}
                      <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white hover:border-brand-400/20 transition-all duration-200">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-transparent opacity-50"></div>
                        <div className="relative flex items-start gap-4 p-4">
                          <div className="w-14 h-14 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:border-brand-400/30 transition-colors">
                            <Star size={24} className="text-gray-700" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h4 className="font-semibold text-gray-900 leading-tight">Top Customer Service Award</h4>
                              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded whitespace-nowrap">2024</span>
                            </div>
                            <p className="text-sm text-gray-700 font-medium mb-1">Texas Home Builders Network</p>
                            <p className="text-xs text-gray-500 leading-relaxed">Highest customer satisfaction ratings in the Houston area</p>
                          </div>
                        </div>
                      </div>

                      {/* Green Building Award */}
                      <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white hover:border-brand-400/20 transition-all duration-200">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-transparent opacity-50"></div>
                        <div className="relative flex items-start gap-4 p-4">
                          <div className="w-14 h-14 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:border-brand-400/30 transition-colors">
                            <ShieldCheck size={24} className="text-gray-700" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h4 className="font-semibold text-gray-900 leading-tight">Green Building Excellence</h4>
                              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded whitespace-nowrap">2023</span>
                            </div>
                            <p className="text-sm text-gray-700 font-medium mb-1">Energy Star Partner of the Year</p>
                            <p className="text-xs text-gray-500 leading-relaxed">Leading sustainable and energy-efficient home construction</p>
                          </div>
                        </div>
                      </div>

                      {/* Professional Certifications */}
                      <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white hover:border-brand-400/20 transition-all duration-200">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-transparent opacity-50"></div>
                        <div className="relative flex items-start gap-4 p-4">
                          <div className="w-14 h-14 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:border-brand-400/30 transition-colors">
                            <CheckCircle size={24} className="text-gray-700" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h4 className="font-semibold text-gray-900 leading-tight">Quality Assurance Certified</h4>
                              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded whitespace-nowrap">Active</span>
                            </div>
                            <p className="text-sm text-gray-700 font-medium mb-1">National Association of Home Builders</p>
                            <p className="text-xs text-gray-500 leading-relaxed">Certified in construction quality and industry best practices</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                    {/* Customer Reviews */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">Customer Reviews</h3>
                        <p className="text-sm text-gray-600">See what our homeowners are saying</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-center bg-gray-50 rounded-lg px-4 py-2">
                          <div className="flex items-center gap-1 mb-0.5">
                            <span className="text-2xl font-bold text-gray-900">{builder.stats.rating}</span>
                            <Star size={20} className="text-yellow-500 fill-yellow-500" />
                          </div>
                          <p className="text-xs text-gray-600">{builderReviews.length} reviews</p>
                        </div>
                        <select
                          value={reviewFilter}
                          onChange={(e) => setReviewFilter(e.target.value)}
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="all">All Reviews</option>
                          {builderReviews.map((review) => (
                            <option key={review.id} value={review.homeowner.name}>
                              {review.homeowner.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {builderReviews
                        .filter((review) => reviewFilter === 'all' || review.homeowner.name === reviewFilter)
                        .map((review) => (
                          <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                            <div className="flex items-start gap-3">
                              <Image
                                src={review.homeowner.avatar}
                                alt={review.homeowner.name}
                                width={48}
                                height={48}
                                className="rounded-full"
                              />
                              <div className="flex-1">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <h4 className="font-semibold text-gray-900 text-sm">{review.homeowner.name}</h4>
                                      {review.verified && (
                                        <span className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">
                                          <CheckCircle2 size={10} />
                                          Verified
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs text-gray-600">{review.homeowner.address}</p>
                                  </div>
                                  <div className="flex items-center gap-0.5">
                                    {[...Array(5)].map((_, idx) => (
                                      <Star
                                        key={idx}
                                        size={14}
                                        className={idx < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                                      />
                                    ))}
                                  </div>
                                </div>

                                <p className="text-sm text-gray-700 mb-2">{review.review}</p>

                                <div className="flex items-center justify-between text-xs text-gray-500">
                                  <div className="flex items-center gap-3">
                                    <span>Model: {review.homeModel}</span>
                                    <span>
                                      {review.date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>

                    {/* No reviews message */}
                    {builderReviews.filter((review) => reviewFilter === 'all' || review.homeowner.name === reviewFilter).length === 0 && (
                      <div className="text-center py-8">
                        <MessageSquare size={32} className="text-gray-300 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">No reviews found for this filter</p>
                      </div>
                    )}
                  </div>
                </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                  {/* Contact Information */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                          <MapPin size={14} />
                          <span>Headquarters</span>
                        </div>
                        <p className="text-sm text-gray-900">{builder.contactInfo.headquarters}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                          <Phone size={14} />
                          <span>Sales Office</span>
                        </div>
                        <a href={`tel:${builder.contactInfo.salesOffice}`} className="text-sm text-blue-600 hover:text-blue-700">
                          {builder.contactInfo.salesOffice}
                        </a>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                          <Phone size={14} />
                          <span>Customer Care</span>
                        </div>
                        <a href={`tel:${builder.contactInfo.customerCare}`} className="text-sm text-blue-600 hover:text-blue-700">
                          {builder.contactInfo.customerCare}
                        </a>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                          <Mail size={14} />
                          <span>Email</span>
                        </div>
                        <a href={`mailto:${builder.email}`} className="text-sm text-blue-600 hover:text-blue-700">
                          {builder.email}
                        </a>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                          <Clock size={14} />
                          <span>Hours</span>
                        </div>
                        <p className="text-sm text-gray-900">{builder.contactInfo.hours}</p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white">
                    <h3 className="text-lg font-bold mb-2">Ready to Start Building?</h3>
                    <p className="text-sm text-gray-300 mb-4">
                      Schedule a consultation with our team today!
                    </p>
                    <div className="space-y-2">
                      <button className="w-full bg-white text-gray-900 hover:bg-gray-100 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <Calendar size={16} />
                        Schedule Consultation
                      </button>
                      <button className="w-full bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <Download size={16} />
                        Download Brochure
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            )}
        </div>
        </main>
      </div>

      {/* Followers Modal */}
      {showFollowersModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Followers</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {filteredFollowers.length} {filteredFollowers.length === 1 ? 'follower' : 'followers'}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowFollowersModal(false);
                  setFollowerSearchQuery('');
                }}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            {/* Search Bar */}
            <div className="p-6 border-b border-gray-200">
              <div className="relative">
                <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search followers by name, type, or location..."
                  value={followerSearchQuery}
                  onChange={(e) => setFollowerSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent"
                />
              </div>
            </div>

            {/* Followers List */}
            <div className="flex-1 overflow-y-auto p-6">
              {filteredFollowers.length > 0 ? (
                <div className="space-y-3">
                  {filteredFollowers.map((follower) => (
                    <div
                      key={follower.id}
                      className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                    >
                      {/* Avatar */}
                      <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-gray-100">
                        <Image
                          src={follower.avatar}
                          alt={follower.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-base">
                          {follower.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            follower.type === 'Liberatus Mann'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-brand-100 text-brand-800'
                          }`}>
                            {follower.type}
                          </span>
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin size={14} />
                            {follower.location}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                          Followed {follower.followedDate}
                        </p>
                      </div>

                      {/* Action Button */}
                      <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex-shrink-0">
                        View Profile
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Users size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500 font-medium">No followers found</p>
                  <p className="text-gray-400 text-sm mt-1">
                    Try adjusting your search query
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gray-100">
                  <Settings size={24} className="text-gray-700" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Profile Settings</h2>
                  <p className="text-sm text-gray-600 mt-0.5">Manage your builder profile information</p>
                </div>
              </div>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            {/* Modal Content - Two Column Layout */}
            <div className="flex-1 overflow-hidden flex">
              {/* Left Sidebar Navigation */}
              <div className="w-64 border-r border-gray-200 bg-white pt-8 pb-8 flex flex-col overflow-y-auto">
                <div className="px-4 mb-2">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Account</h3>
                  <nav className="space-y-0.5">
                    <button
                      onClick={() => setActiveSettingsTab('general')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                        activeSettingsTab === 'general'
                          ? 'bg-gray-100 text-gray-900 border border-gray-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Users size={16} />
                      General
                    </button>
                    <button
                      onClick={() => setActiveSettingsTab('security')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                        activeSettingsTab === 'security'
                          ? 'bg-gray-100 text-gray-900 border border-gray-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Shield size={16} />
                      Security
                    </button>
                    <button
                      onClick={() => setActiveSettingsTab('notifications')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                        activeSettingsTab === 'notifications'
                          ? 'bg-gray-100 text-gray-900 border border-gray-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Bell size={16} />
                      Notifications
                    </button>
                    <button
                      onClick={() => setActiveSettingsTab('billing')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                        activeSettingsTab === 'billing'
                          ? 'bg-gray-100 text-gray-900 border border-gray-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <CreditCard size={16} />
                      Billing &amp; Plans
                    </button>
                  </nav>
                </div>

                <div className="px-4 mt-6">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Workspace</h3>
                  <nav className="space-y-0.5">
                    <button
                      onClick={() => setActiveSettingsTab('team')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                        activeSettingsTab === 'team'
                          ? 'bg-gray-100 text-gray-900 border border-gray-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Users size={16} />
                      Team Members
                    </button>
                    <button
                      onClick={() => setActiveSettingsTab('integrations')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                        activeSettingsTab === 'integrations'
                          ? 'bg-gray-100 text-gray-900 border border-gray-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Puzzle size={16} />
                      Integrations
                    </button>
                    <button
                      onClick={() => setActiveSettingsTab('api')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                        activeSettingsTab === 'api'
                          ? 'bg-gray-100 text-gray-900 border border-gray-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Code size={16} />
                      API Keys
                    </button>
                  </nav>
                </div>
              </div>

              {/* Right Content Area */}
              <div className="flex-1 overflow-y-auto p-8 md:p-12">
                {/* General Settings Section */}
                {activeSettingsTab === 'general' && (
                  <div className="animate-fade-in">
                    <div className="mb-8 border-b border-gray-200 pb-6">
                      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-2">General Settings</h1>
                      <p className="text-gray-500 text-sm">Manage your personal details and workspace preferences.</p>
                    </div>

                    {/* Avatar Section */}
                    <div className="mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center shrink-0 overflow-hidden relative group">
                        {builder?.avatar ? (
                          <Image
                            src={builder.avatar}
                            alt={builder.name}
                            width={80}
                            height={80}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="font-serif text-2xl text-gray-400">
                            {builder?.name?.charAt(0).toUpperCase()}
                          </span>
                        )}
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <Camera size={24} className="text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-gray-900 mb-1">Profile Photo</h3>
                        <p className="text-xs text-gray-500 mb-3">This will be displayed on your profile.</p>
                        <div className="flex items-center gap-3">
                          <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-medium rounded-md border border-gray-300 transition-colors">
                            Change
                          </button>
                          <button className="px-3 py-1.5 text-red-400 hover:text-red-500 hover:bg-red-50 text-xs font-medium rounded-md transition-colors">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Form Fields */}
                    <form className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-gray-600">First Name</label>
                          <input
                            type="text"
                            defaultValue={builder?.name?.split(' ')[0] || 'Perry'}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-gray-400"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-gray-600">Last Name</label>
                          <input
                            type="text"
                            defaultValue={builder?.name?.split(' ').slice(1).join(' ') || 'Homes'}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-gray-400"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-gray-600">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                          <input
                            type="email"
                            defaultValue={builder?.email || 'contact@perryhomes.com'}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-gray-400"
                          />
                        </div>
                        <p className="text-[10px] text-gray-500 pt-0.5">This is the email address you use to sign in.</p>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-gray-600">Username</label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-200 bg-gray-100 text-gray-500 text-sm">
                            artitec.com/
                          </span>
                          <input
                            type="text"
                            defaultValue={builder?.builder_id?.toLowerCase()}
                            className="flex-1 min-w-0 block w-full bg-gray-50 border border-gray-200 rounded-none rounded-r-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-gray-600">Bio</label>
                        <textarea
                          rows={4}
                          defaultValue={
                            builderData?.bio ||
                            builderData?.about ||
                            (builderData?.community_name
                              ? `At ${builderData.community_name}. We are committed to providing exceptional value and service to our homebuyers.`
                              : 'We are committed to providing exceptional value and service to our homebuyers.')
                          }
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-gray-400 resize-none"
                        />
                        <div className="flex justify-between">
                          <p className="text-[10px] text-gray-500">Brief description for your profile.</p>
                          <span className="text-[10px] text-gray-500">
                            {(builderData?.bio || builderData?.about || '')?.length || 0}/200
                          </span>
                        </div>
                      </div>

                      {/* Divider */}
                      <div className="h-px bg-gray-200 my-8"></div>

                      {/* Preferences */}
                      <div>
                        <h3 className="text-sm font-medium text-gray-900 mb-4">Preferences</h3>
                        <div className="space-y-4">
                          {/* Toggle Item */}
                          <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200 bg-gray-50">
                            <div className="flex flex-col gap-0.5">
                              <span className="text-sm font-medium text-gray-900">Public Profile</span>
                              <span className="text-xs text-gray-500">Make your profile visible to everyone.</span>
                            </div>
                            {/* Custom Toggle ON */}
                            <button
                              type="button"
                              className="w-11 h-6 bg-brand-400 rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-400"
                              role="switch"
                              aria-checked="true"
                            >
                              <span className="translate-x-5 absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></span>
                            </button>
                          </div>

                          {/* Toggle Item */}
                          <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200 bg-gray-50">
                            <div className="flex flex-col gap-0.5">
                              <span className="text-sm font-medium text-gray-900">Marketing Emails</span>
                              <span className="text-xs text-gray-500">Receive updates about new features.</span>
                            </div>
                            {/* Custom Toggle OFF */}
                            <button
                              type="button"
                              className="w-11 h-6 bg-gray-300 rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
                              role="switch"
                              aria-checked="false"
                            >
                              <span className="translate-x-1 absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>

                    {/* Danger Zone */}
                    <div className="mt-12 border border-red-200 rounded-xl overflow-hidden">
                      <div className="bg-red-50 px-6 py-4 border-b border-red-200">
                        <h3 className="text-sm font-semibold text-red-400">Danger Zone</h3>
                      </div>
                      <div className="p-6 flex items-center justify-between">
                        <div className="pr-4">
                          <h4 className="text-sm font-medium text-gray-900 mb-1">Delete Workspace</h4>
                          <p className="text-xs text-gray-500">Permanently remove your workspace and all of its contents from the platform. This action is not reversible.</p>
                        </div>
                        <button className="shrink-0 px-4 py-2 bg-gray-100 hover:bg-red-50 text-red-400 border border-gray-200 hover:border-red-300 text-sm font-medium rounded-lg transition-all whitespace-nowrap">
                          Delete Workspace
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Security Section */}
                {activeSettingsTab === 'security' && (
                  <div className="animate-fade-in">
                    <div className="mb-8 border-b border-gray-200 pb-6">
                      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-2">Security Settings</h1>
                      <p className="text-gray-500 text-sm">Manage your account security and authentication methods.</p>
                    </div>

                    {/* Password Section */}
                    <div className="mb-10">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="p-2 rounded-lg bg-blue-50">
                          <Key size={20} className="text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">Password</h3>
                          <p className="text-sm text-gray-500 mb-4">Update your password to keep your account secure.</p>
                          <div className="space-y-4">
                            <div>
                              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Current Password</label>
                              <input
                                type="password"
                                placeholder="Enter current password"
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                              />
                            </div>
                            <div>
                              <label className="text-xs font-medium text-gray-600 mb-1.5 block">New Password</label>
                              <input
                                type="password"
                                placeholder="Enter new password"
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                              />
                            </div>
                            <div>
                              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Confirm New Password</label>
                              <input
                                type="password"
                                placeholder="Confirm new password"
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                              />
                            </div>
                            <button className="px-4 py-2 bg-gray-900 hover:bg-black text-white text-sm font-medium rounded-lg transition-colors">
                              Update Password
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Two-Factor Authentication */}
                    <div className="mb-10 pb-10 border-b border-gray-200">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-green-50">
                          <Smartphone size={20} className="text-green-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-base font-semibold text-gray-900">Two-Factor Authentication</h3>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-full">
                              <AlertCircle size={12} />
                              Disabled
                            </span>
                          </div>
                          <p className="text-sm text-gray-500 mb-4">Add an extra layer of security to your account.</p>
                          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                            <div className="flex gap-3">
                              <Info size={18} className="text-yellow-600 shrink-0 mt-0.5" />
                              <div>
                                <h4 className="text-sm font-medium text-yellow-900 mb-1">Recommended Security Feature</h4>
                                <p className="text-xs text-yellow-700">Enable 2FA to protect your account from unauthorized access. You'll need to enter a code from your phone in addition to your password.</p>
                              </div>
                            </div>
                          </div>
                          <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
                            <ShieldCheck size={16} />
                            Enable Two-Factor Authentication
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Active Sessions */}
                    <div className="mb-10 pb-10 border-b border-gray-200">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-purple-50">
                          <Smartphone size={20} className="text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">Active Sessions</h3>
                          <p className="text-sm text-gray-500 mb-4">Manage devices that are currently signed into your account.</p>

                          <div className="space-y-3">
                            {/* Current Session */}
                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                              <div className="flex items-start justify-between">
                                <div className="flex gap-3">
                                  <div className="p-2 rounded-lg bg-white border border-gray-200">
                                    <Globe size={18} className="text-gray-600" />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2 mb-1">
                                      <h4 className="text-sm font-semibold text-gray-900">Chrome on macOS</h4>
                                      <span className="inline-flex items-center px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">
                                        Current
                                      </span>
                                    </div>
                                    <p className="text-xs text-gray-500">San Francisco, CA • Last active now</p>
                                    <p className="text-xs text-gray-400 mt-1">IP: 192.168.1.1</p>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Other Sessions */}
                            <div className="bg-white border border-gray-200 rounded-lg p-4">
                              <div className="flex items-start justify-between">
                                <div className="flex gap-3 flex-1">
                                  <div className="p-2 rounded-lg bg-gray-50 border border-gray-200">
                                    <Smartphone size={18} className="text-gray-600" />
                                  </div>
                                  <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-1">Safari on iPhone</h4>
                                    <p className="text-xs text-gray-500">Houston, TX • Last active 2 hours ago</p>
                                    <p className="text-xs text-gray-400 mt-1">IP: 10.0.0.5</p>
                                  </div>
                                </div>
                                <button className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors flex items-center gap-1">
                                  <LogOut size={14} />
                                  Revoke
                                </button>
                              </div>
                            </div>
                          </div>

                          <button className="mt-4 text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors flex items-center gap-2">
                            <RefreshCw size={14} />
                            Sign out of all other sessions
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Login History */}
                    <div className="mb-10">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-gray-100">
                          <Clock size={20} className="text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">Recent Login Activity</h3>
                          <p className="text-sm text-gray-500 mb-4">Review recent sign-ins to your account.</p>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between py-3 border-b border-gray-100">
                              <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">Successful login</p>
                                  <p className="text-xs text-gray-500">Chrome on macOS • San Francisco, CA</p>
                                </div>
                              </div>
                              <span className="text-xs text-gray-400">Just now</span>
                            </div>

                            <div className="flex items-center justify-between py-3 border-b border-gray-100">
                              <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">Successful login</p>
                                  <p className="text-xs text-gray-500">Safari on iPhone • Houston, TX</p>
                                </div>
                              </div>
                              <span className="text-xs text-gray-400">2 hours ago</span>
                            </div>

                            <div className="flex items-center justify-between py-3 border-b border-gray-100">
                              <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">Successful login</p>
                                  <p className="text-xs text-gray-500">Chrome on Windows • Austin, TX</p>
                                </div>
                              </div>
                              <span className="text-xs text-gray-400">1 day ago</span>
                            </div>

                            <div className="flex items-center justify-between py-3">
                              <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">Failed login attempt</p>
                                  <p className="text-xs text-gray-500">Unknown device • Dallas, TX</p>
                                </div>
                              </div>
                              <span className="text-xs text-gray-400">3 days ago</span>
                            </div>
                          </div>

                          <button className="mt-4 text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
                            View all activity →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Notifications Section */}
                {activeSettingsTab === 'notifications' && (
                  <div className="animate-fade-in">
                    <div className="mb-8 border-b border-gray-200 pb-6">
                      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-2">Notification Preferences</h1>
                      <p className="text-gray-500 text-sm">Manage how and when you receive notifications from Artitec.</p>
                    </div>

                    {/* Email Notifications */}
                    <div className="mb-10 pb-10 border-b border-gray-200">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-blue-50">
                          <Mail size={20} className="text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">Email Notifications</h3>
                          <p className="text-sm text-gray-500 mb-6">Choose what updates you want to receive via email.</p>

                          <div className="space-y-4">
                            {/* Activity */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">Activity Updates</h4>
                                <p className="text-xs text-gray-500">Get notified when someone interacts with your posts or profile.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>

                            {/* Messages */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">New Messages</h4>
                                <p className="text-xs text-gray-500">Receive emails when you get new direct messages.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>

                            {/* Comments */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">Comments & Replies</h4>
                                <p className="text-xs text-gray-500">Get notified when someone comments on your posts or replies to you.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>

                            {/* New Followers */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">New Followers</h4>
                                <p className="text-xs text-gray-500">Get notified when someone follows your company profile.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>

                            {/* Mentions */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">Mentions</h4>
                                <p className="text-xs text-gray-500">Get notified when someone mentions your company in a post.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Push Notifications */}
                    <div className="mb-10 pb-10 border-b border-gray-200">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-green-50">
                          <Bell size={20} className="text-green-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">Push Notifications</h3>
                          <p className="text-sm text-gray-500 mb-6">Receive real-time notifications on your devices.</p>

                          <div className="space-y-4">
                            {/* Browser Push */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">Browser Push Notifications</h4>
                                <p className="text-xs text-gray-500">Get instant updates directly in your browser.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>

                            {/* Mobile Push */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">Mobile Push Notifications</h4>
                                <p className="text-xs text-gray-500">Receive notifications on your mobile device.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Marketing & Updates */}
                    <div className="mb-10 pb-10 border-b border-gray-200">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-purple-50">
                          <Sparkles size={20} className="text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">Marketing & Updates</h3>
                          <p className="text-sm text-gray-500 mb-6">Stay informed about new features and industry insights.</p>

                          <div className="space-y-4">
                            {/* Product Updates */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">Product Updates</h4>
                                <p className="text-xs text-gray-500">Learn about new features and improvements to Artitec.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>

                            {/* Newsletter */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">Industry Newsletter</h4>
                                <p className="text-xs text-gray-500">Receive curated content about the construction industry.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>

                            {/* Tips & Best Practices */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">Tips & Best Practices</h4>
                                <p className="text-xs text-gray-500">Get helpful tips on maximizing your Artitec presence.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>

                            {/* Special Offers */}
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">Special Offers & Promotions</h4>
                                <p className="text-xs text-gray-500">Be the first to know about exclusive deals and promotions.</p>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Notification Frequency */}
                    <div className="mb-10 pb-10 border-b border-gray-200">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-orange-50">
                          <Clock size={20} className="text-orange-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">Notification Frequency</h3>
                          <p className="text-sm text-gray-500 mb-6">Control how often you receive email notifications.</p>

                          <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="radio"
                                name="frequency"
                                defaultChecked
                                className="w-4 h-4 text-brand-500 bg-gray-100 border-gray-300 focus:ring-brand-500 focus:ring-2"
                              />
                              <div>
                                <p className="text-sm font-medium text-gray-900">Real-time</p>
                                <p className="text-xs text-gray-500">Get notified immediately when activity happens</p>
                              </div>
                            </label>

                            <label className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="radio"
                                name="frequency"
                                className="w-4 h-4 text-brand-500 bg-gray-100 border-gray-300 focus:ring-brand-500 focus:ring-2"
                              />
                              <div>
                                <p className="text-sm font-medium text-gray-900">Daily Digest</p>
                                <p className="text-xs text-gray-500">Receive a daily summary of all notifications</p>
                              </div>
                            </label>

                            <label className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="radio"
                                name="frequency"
                                className="w-4 h-4 text-brand-500 bg-gray-100 border-gray-300 focus:ring-brand-500 focus:ring-2"
                              />
                              <div>
                                <p className="text-sm font-medium text-gray-900">Weekly Digest</p>
                                <p className="text-xs text-gray-500">Receive a weekly summary every Monday</p>
                              </div>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Do Not Disturb */}
                    <div className="mb-10">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-gray-100">
                          <VolumeX size={20} className="text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">Do Not Disturb</h3>
                          <p className="text-sm text-gray-500 mb-6">Set quiet hours when you don't want to receive notifications.</p>

                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <label className="text-xs font-medium text-gray-600 mb-1.5 block">Start Time</label>
                              <input
                                type="time"
                                defaultValue="22:00"
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                              />
                            </div>
                            <div>
                              <label className="text-xs font-medium text-gray-600 mb-1.5 block">End Time</label>
                              <input
                                type="time"
                                defaultValue="08:00"
                                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                              />
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900">Enable Do Not Disturb</p>
                              <p className="text-xs text-gray-500">Mute all notifications during specified hours</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer ml-4">
                              <input type="checkbox" className="sr-only peer" />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Billing Section */}
                {activeSettingsTab === 'billing' && (
                  <div className="max-w-2xl mx-auto">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Billing & Plans</h2>
                    <p className="text-sm text-gray-500 mb-8">Coming soon...</p>
                  </div>
                )}

                {/* Team Members Section */}
                {activeSettingsTab === 'team' && (
                  <div className="animate-fade-in max-w-6xl mx-auto">
                    <div className="mb-10">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Team Members</h1>
                          <p className="text-gray-600">Manage who has access to your company profile and their permissions.</p>
                        </div>
                        <button className="px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-sm font-semibold rounded-lg transition-all flex items-center gap-2 shadow-sm">
                          <Users size={18} />
                          Invite Member
                        </button>
                      </div>
                    </div>

                    {/* Team Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                      <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2.5 rounded-lg bg-gray-50">
                            <Users size={22} className="text-gray-700" />
                          </div>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
                        <p className="text-sm text-gray-500 font-medium">Total Members</p>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2.5 rounded-lg bg-green-50">
                            <CheckCircle size={22} className="text-green-600" />
                          </div>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-1">10</p>
                        <p className="text-sm text-gray-500 font-medium">Active Now</p>
                      </div>

                      <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div className="p-2.5 rounded-lg bg-orange-50">
                            <Clock size={22} className="text-orange-600" />
                          </div>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-1">2</p>
                        <p className="text-sm text-gray-500 font-medium">Pending Invites</p>
                      </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="mb-6 space-y-4">
                      {/* Search Bar */}
                      <div className="relative">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search by name or email..."
                          className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-100 transition-all placeholder:text-gray-400"
                        />
                      </div>

                      {/* Filter Pills */}
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-sm font-medium text-gray-500">Filter by:</span>

                        {/* Role Filters */}
                        <div className="flex flex-wrap gap-2">
                          <button className="px-4 py-2 bg-gray-900 text-white text-xs font-semibold rounded-full hover:bg-black transition-all">
                            All Roles
                          </button>
                          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-xs font-semibold rounded-full hover:border-gray-300 hover:bg-gray-50 transition-all">
                            Admin
                          </button>
                          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-xs font-semibold rounded-full hover:border-gray-300 hover:bg-gray-50 transition-all">
                            Manager
                          </button>
                          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-xs font-semibold rounded-full hover:border-gray-300 hover:bg-gray-50 transition-all">
                            Member
                          </button>
                        </div>

                        <div className="w-px h-6 bg-gray-200"></div>

                        {/* Status Filters */}
                        <div className="flex flex-wrap gap-2">
                          <button className="px-4 py-2 bg-gray-900 text-white text-xs font-semibold rounded-full hover:bg-black transition-all">
                            All Status
                          </button>
                          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-xs font-semibold rounded-full hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                            Active
                          </button>
                          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-xs font-semibold rounded-full hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                            Pending
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Team Members List */}
                    <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-100 mb-8 overflow-hidden">
                      {/* Owner */}
                      <div className="p-5 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1">
                            <div className="relative">
                              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-sm">
                                <span className="text-base font-bold text-gray-700">KG</span>
                              </div>
                              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2.5 mb-1.5">
                                <h3 className="text-base font-semibold text-gray-900">Kelle Gandy</h3>
                                <span className="inline-flex items-center px-2.5 py-0.5 bg-gray-900 text-white text-xs font-semibold rounded-md">
                                  Owner
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mb-1">kelle.gandy@perryhomes.com</p>
                              <p className="text-xs text-gray-400">Full access • Joined Jan 15, 2024</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                              View Profile
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Admin */}
                      <div className="p-5 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1">
                            <div className="relative">
                              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shadow-sm">
                                <span className="text-base font-bold text-blue-700">JD</span>
                              </div>
                              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2.5 mb-1.5">
                                <h3 className="text-base font-semibold text-gray-900">John Davis</h3>
                                <span className="inline-flex items-center px-2.5 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-md border border-blue-200">
                                  Admin
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mb-1">john.davis@perryhomes.com</p>
                              <p className="text-xs text-gray-400">Can manage team & settings • Joined Feb 3, 2024</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                              <MoreHorizontal size={20} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Manager */}
                      <div className="p-5 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1">
                            <div className="relative">
                              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center shadow-sm">
                                <span className="text-base font-bold text-green-700">SM</span>
                              </div>
                              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2.5 mb-1.5">
                                <h3 className="text-base font-semibold text-gray-900">Sarah Mitchell</h3>
                                <span className="inline-flex items-center px-2.5 py-0.5 bg-green-50 text-green-700 text-xs font-semibold rounded-md border border-green-200">
                                  Manager
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mb-1">sarah.mitchell@perryhomes.com</p>
                              <p className="text-xs text-gray-400">Can create & edit content • Joined Mar 12, 2024</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                              <MoreHorizontal size={20} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Member */}
                      <div className="p-5 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1">
                            <div className="relative">
                              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-sm">
                                <span className="text-base font-bold text-gray-600">MB</span>
                              </div>
                              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-gray-400 border-2 border-white rounded-full"></div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2.5 mb-1.5">
                                <h3 className="text-base font-semibold text-gray-900">Mike Brown</h3>
                                <span className="inline-flex items-center px-2.5 py-0.5 bg-gray-100 text-gray-700 text-xs font-semibold rounded-md border border-gray-200">
                                  Member
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mb-1">mike.brown@perryhomes.com</p>
                              <p className="text-xs text-gray-400">Can view & comment • Joined Apr 5, 2024</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                              <MoreHorizontal size={20} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Pending Invitation */}
                      <div className="p-5 bg-orange-50/50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 flex-1">
                            <div className="relative">
                              <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center shadow-sm">
                                <Mail size={24} className="text-orange-600" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2.5 mb-1.5">
                                <h3 className="text-base font-semibold text-gray-900">emily.rodriguez@perryhomes.com</h3>
                                <span className="inline-flex items-center px-2.5 py-0.5 bg-orange-100 text-orange-700 text-xs font-semibold rounded-md border border-orange-200">
                                  Pending
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mb-1">Invited as Manager</p>
                              <p className="text-xs text-gray-400">Invitation sent 2 days ago</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="px-4 py-2 text-sm font-medium text-orange-600 hover:text-orange-700 hover:bg-orange-100 rounded-lg transition-colors">
                              Resend
                            </button>
                            <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                              Revoke
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Roles & Permissions Info */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Shield size={16} />
                        Roles & Permissions
                      </h3>
                      <div className="space-y-3">
                        <div className="flex gap-3">
                          <div className="w-20 shrink-0">
                            <span className="inline-flex items-center px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-medium rounded">
                              Owner
                            </span>
                          </div>
                          <p className="text-xs text-gray-600">Full access to all features, billing, and team management. Can delete the company profile.</p>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-20 shrink-0">
                            <span className="inline-flex items-center px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                              Admin
                            </span>
                          </div>
                          <p className="text-xs text-gray-600">Can manage team members, edit settings, and access all content. Cannot access billing.</p>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-20 shrink-0">
                            <span className="inline-flex items-center px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">
                              Manager
                            </span>
                          </div>
                          <p className="text-xs text-gray-600">Can create, edit, and publish content. Can manage properties and communities.</p>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-20 shrink-0">
                            <span className="inline-flex items-center px-2 py-0.5 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                              Member
                            </span>
                          </div>
                          <p className="text-xs text-gray-600">Can view all content, comment on posts, and interact with the community.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Integrations Section */}
                {activeSettingsTab === 'integrations' && (
                  <div className="max-w-2xl mx-auto">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Integrations</h2>
                    <p className="text-sm text-gray-500 mb-8">Coming soon...</p>
                  </div>
                )}

                {/* API Keys Section */}
                {activeSettingsTab === 'api' && (
                  <div className="max-w-2xl mx-auto">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">API Keys</h2>
                    <p className="text-sm text-gray-500 mb-8">Coming soon...</p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  // TODO: Implement save functionality
                  console.log('Saving settings...');
                  setShowSettingsModal(false);
                }}
                className="px-4 py-2 bg-brand-400 hover:bg-brand-500 text-brand-950 text-sm font-bold rounded-lg shadow-[0_0_15px_rgba(245,196,48,0.2)] transition-all"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
