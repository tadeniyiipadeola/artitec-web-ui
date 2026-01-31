'use client';

/**
 * MODERN COMMUNITY PROFILE PAGE
 * New design with dark sidebar, clean header, and modern layout
 */

import { useState, useEffect, useRef } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/customer/AuthContext';
import { usersService, communitiesService } from '@/services/api';
import { User } from '@/types/api';
import Image from 'next/image';
import Link from 'next/link';
import { getCommunityById } from '@/data/communities';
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
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Pause,
  Settings,
  LogOut,
  UserCircle,
  Bell,
  Dumbbell,
  Trees,
  Dog,
  Trophy,
  Footprints,
} from 'lucide-react';
import CommunitySideNav from '@/components/CommunitySideNav';
import CommunityHeader from './components/CommunityHeader';
import MobileBottomNav from '@/components/MobileBottomNav';

type Tab = 'feed' | 'about' | 'members' | 'events' | 'media' | 'phases';

interface FeedPost {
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

interface CommunityMember {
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

interface CommunityEvent {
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

interface MediaTag {
  id: string;
  label: string;
  addedBy: {
    name: string;
    avatar: string;
  };
  addedDate: Date;
}

interface CommunityMedia {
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

interface DevelopmentPhase {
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

// Helper function to get amenity icon
const getAmenityIcon = (amenity: string) => {
  const amenityLower = amenity.toLowerCase();

  if (amenityLower.includes('pool') || amenityLower.includes('swim')) {
    return Waves;
  } else if (amenityLower.includes('fitness') || amenityLower.includes('gym')) {
    return Dumbbell;
  } else if (amenityLower.includes('dog park') || amenityLower.includes('pet')) {
    return Dog;
  } else if (amenityLower.includes('tennis') || amenityLower.includes('sport') || amenityLower.includes('court')) {
    return Trophy;
  } else if (amenityLower.includes('playground') || amenityLower.includes('play')) {
    return Footprints;
  } else if (amenityLower.includes('trail') || amenityLower.includes('park') || amenityLower.includes('green')) {
    return Trees;
  } else if (amenityLower.includes('clubhouse') || amenityLower.includes('club')) {
    return Home;
  }

  return Home; // Default icon
};

// Mock amenities as fallback when backend doesn't have amenities
const MOCK_AMENITIES = [
  'Pool',
  'Fitness Center',
  'Playground',
  'Tennis Courts',
  'Clubhouse',
  'Walking Trails',
  'Dog Park'
];

export default function CommunityProfilePage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, adminMode, logout } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeTab, setActiveTab] = useState<Tab>('feed');
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [communityAdmins, setCommunityAdmins] = useState<User[]>([]);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [memberFilter, setMemberFilter] = useState<string>('all');
  const [memberSearch, setMemberSearch] = useState<string>('');
  const [eventFilter, setEventFilter] = useState<string>('upcoming');
  const [mediaFilter, setMediaFilter] = useState<string>('all');
  const [coverSlideIndex, setCoverSlideIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [showCarousel, setShowCarousel] = useState(true);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoPlayer, setVideoPlayer] = useState<any>(null);
  const playerInitialized = useRef(false);
  const settingsMenuRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [coverImages, setCoverImages] = useState<string[]>([]);
  const [selectedCoverFiles, setSelectedCoverFiles] = useState<File[]>([]);
  const [coverVideo, setCoverVideo] = useState<string | null>(null);
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);
  const profileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const [communityData, setCommunityData] = useState<any>(null);
  const [loadingCommunity, setLoadingCommunity] = useState(true);
  const [galleryPhotos, setGalleryPhotos] = useState<any[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);

  // Theme classes
  const themeClasses = {
    mainBg: theme === 'light' ? 'bg-white' : 'bg-black',
    containerBg: theme === 'light' ? 'bg-gray-50' : 'bg-zinc-950',
    coverGradient: theme === 'light'
      ? 'bg-gradient-to-t from-gray-50/95 to-transparent to-15%'
      : 'bg-gradient-to-t from-zinc-950/95 to-transparent to-15%',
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

  // Fetch all community data in parallel on mount
  useEffect(() => {
    const fetchAllCommunityData = async () => {
      if (!params.id) return;

      try {
        setLoadingCommunity(true);
        setLoadingGallery(true);
        setLoadingAdmins(true);

        // Execute all API calls in parallel for faster loading
        const [communityData, mediaData, adminsData] = await Promise.all([
          communitiesService.getCommunity(params.id as string),
          communitiesService.getCommunityMedia(params.id as string).catch(err => {
            console.error('Error fetching gallery photos:', err);
            return [];
          }),
          communitiesService.getCommunityAdmins(params.id as string).catch(err => {
            console.error('Failed to fetch community admins:', err);
            return [];
          })
        ]);

        console.log('🔍 DEBUG: Raw API data:', communityData);
        console.log('🔍 DEBUG: data.coverUrl:', communityData.coverUrl);
        console.log('🔍 DEBUG: data.cover_url:', communityData.cover_url);

        // Transform community data
        const coverUrl = communityData.coverUrl || communityData.cover_url;
        const isVideoCover = coverUrl && (coverUrl.endsWith('.mp4') || coverUrl.endsWith('.mov') || coverUrl.endsWith('.webm'));

        const transformedData = {
          id: communityData.community_id,
          name: communityData.name,
          location: communityData.city ? `${communityData.city}, ${communityData.state}` : communityData.state,
          category: 'Residential Development',
          description: communityData.about || '',
          avatar: communityData.avatarUrl || communityData.avatar_url || '/artitec-logo.png',
          coverImage: coverUrl,
          stats: {
            members: communityData.residents ? `${(communityData.residents / 1000).toFixed(1)}k` : '0',
            dailyPosts: '0',
            support: '24/7',
            followers: communityData.followers ? String(communityData.followers) : '0',
          },
          memberCount: communityData.residents || 0,
          coverType: isVideoCover ? ('video' as const) : ('images' as const),
          coverImages: !isVideoCover && coverUrl && coverUrl.trim() ? [coverUrl] : [],
          coverVideo: isVideoCover ? coverUrl : null,
          elementary_school: communityData.elementary_school,
          middle_school: communityData.middle_school,
          high_school: communityData.high_school,
          school_district: communityData.school_district,
          amenities: communityData.amenities || [],
        };

        console.log('🔍 DEBUG: transformedData.coverImages:', transformedData.coverImages);
        console.log('🔍 DEBUG: transformedData.coverImage:', transformedData.coverImage);
        console.log('🔍 DEBUG: Setting community data with:', transformedData);

        setCommunityData(transformedData);

        // If there's a video cover, show the video instead of the carousel
        if (isVideoCover) {
          setShowCarousel(false);
        }

        // Transform gallery media
        const transformedMedia = mediaData.map((item: any, index: number) => ({
          id: item.id?.toString() || `api-${index}`,
          type: 'photo' as const,
          url: item.url,
          title: item.alt_text || item.filename || 'Community Photo',
          uploadedBy: {
            name: 'Community Admin',
            avatar: '/artitec-logo.png'
          },
          uploadedDate: new Date(),
          views: 0,
          category: item.caption || 'General',
          tags: []
        }));

        setGalleryPhotos(transformedMedia);
        setCommunityAdmins(adminsData);

        setLoadingGallery(false);
        setLoadingAdmins(false);

      } catch (error) {
        console.error('Error fetching community data:', error);
        // Fallback to mock data if API fails
        const mockData = getCommunityById(params.id as string);
        setCommunityData(mockData);
        setLoadingGallery(false);
        setLoadingAdmins(false);
      } finally {
        setLoadingCommunity(false);
      }
    };

    fetchAllCommunityData();
  }, [params.id]);

  // Debug: Log coverImages and community changes
  useEffect(() => {
    console.log('🎨 DEBUG: coverImages state changed:', coverImages);
    console.log('🎨 DEBUG: communityData changed:', communityData);
    console.log('🎨 DEBUG: communityData?.coverImages:', communityData?.coverImages);
  }, [coverImages, communityData]);

  // Use fetched community data or fallback to mock data
  const community = communityData ? {
    ...communityData,
    ownerId: user?.id || communityData.ownerId, // Add dynamic ownerId, fallback to existing
  } : getCommunityById(params.id as string);

  const canEdit = !!(user && (user.id === community?.ownerId || (user.role === 'community_admin' && adminMode)));

  // Handle profile image upload
  const handleProfileImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0 && params.id) {
      const file = files[0];

      console.log('📤 AVATAR UPLOAD START: Uploading avatar image:', file.name);

      try {
        setLoadingCommunity(true);
        const result = await communitiesService.uploadCommunityAvatar(params.id as string, file);

        console.log('✅ AVATAR UPLOAD SUCCESS: Upload result:', result);
        console.log('✅ AVATAR UPLOAD SUCCESS: result.avatar_url:', result.avatar_url);

        console.log('🔄 AVATAR RELOAD: Fetching updated community data...');
        const data = await communitiesService.getCommunity(params.id as string);

        console.log('🔄 AVATAR RELOAD: Fresh API data:', data);
        console.log('🔄 AVATAR RELOAD: data.avatar_url:', data.avatar_url);

        const transformedData = {
          id: data.community_id,
          name: data.name,
          logo: data.avatar_url,
          coverImages: data.cover_url && data.cover_url.trim() ? [data.cover_url] : [],
          coverType: 'images' as const,
          verified: data.verified || false,
          followers: data.followers_count || 0,
          following: data.following_count || 0,
          location: data.location || { city: '', state: '' },
          about: data.description || '',
        };

        console.log('💾 AVATAR STATE UPDATE: transformedData:', transformedData);
        console.log('💾 AVATAR STATE UPDATE: transformedData.logo:', transformedData.logo);

        setCommunityData(transformedData);
        setProfileImage(data.avatar_url || '');
        console.log('✅ AVATAR UPLOAD COMPLETE: State updated');

        if (profileInputRef.current) profileInputRef.current.value = '';
      } catch (error) {
        console.error('❌ AVATAR UPLOAD ERROR:', error);
        alert('Failed to upload avatar. Please try again.');
      } finally {
        setLoadingCommunity(false);
      }
    }
  };

  // Handle cover image upload
  const handleCoverImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0 && params.id) {
      const file = files[0]; // Take first file

      console.log('📤 UPLOAD START: Uploading cover image:', file.name);

      try {
        setLoadingCommunity(true);

        // Upload to backend
        const result = await communitiesService.uploadCommunityCover(params.id as string, file);

        console.log('✅ UPLOAD SUCCESS: Upload result:', result);
        console.log('✅ UPLOAD SUCCESS: result.cover_url:', result.cover_url);

        // Reload community data to show new cover
        console.log('🔄 RELOAD: Fetching updated community data...');
        const data = await communitiesService.getCommunity(params.id as string);

        console.log('🔄 RELOAD: Fresh API data:', data);
        console.log('🔄 RELOAD: data.cover_url:', data.cover_url);
        console.log('🔄 RELOAD: data.coverUrl:', data.coverUrl);

        const coverUrl = data.cover_url || data.coverUrl;
        console.log('🔄 RELOAD: Selected coverUrl:', coverUrl);

        const transformedData = {
          id: data.community_id,
          name: data.name,
          logo: data.avatar_url,
          coverImages: coverUrl && coverUrl.trim() ? [coverUrl] : [],
          coverType: 'images' as const,
          verified: data.verified || false,
          followers: data.followers_count || 0,
          following: data.following_count || 0,
          location: data.location || { city: '', state: '' },
          about: data.description || '',
        };

        console.log('💾 STATE UPDATE: transformedData:', transformedData);
        console.log('💾 STATE UPDATE: transformedData.coverImages:', transformedData.coverImages);
        console.log('💾 STATE UPDATE: Calling setCommunityData...');

        setCommunityData(transformedData);

        console.log('✅ UPLOAD COMPLETE: State updated');

        // Clear input
        if (coverInputRef.current) coverInputRef.current.value = '';
      } catch (error) {
        console.error('❌ UPLOAD ERROR:', error);
        alert('Failed to upload cover photo. Please try again.');
      } finally {
        setLoadingCommunity(false);
      }
    }
  };

  // Handle cover video upload
  const handleCoverVideoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && params.id) {
      try {
        setLoadingCommunity(true);

        // Upload to backend
        const result = await communitiesService.uploadCommunityCover(params.id as string, file);

        console.log('Cover video uploaded successfully:', result);

        // Reload community data to show new cover
        const data = await communitiesService.getCommunity(params.id as string);
        const coverUrl = data.cover_url || data.coverUrl;
        const transformedData = {
          id: data.community_id,
          name: data.name,
          logo: data.avatar_url,
          coverImages: coverUrl && coverUrl.trim() ? [coverUrl] : [],
          coverType: 'images' as const,
          verified: data.verified || false,
          followers: data.followers_count || 0,
          following: data.following_count || 0,
          location: data.location || { city: '', state: '' },
          about: data.description || '',
        };
        setCommunityData(transformedData);

        // Clear input
        if (videoInputRef.current) videoInputRef.current.value = '';
      } catch (error) {
        console.error('Error uploading cover video:', error);
        alert('Failed to upload cover video. Please try again.');
      } finally {
        setLoadingCommunity(false);
      }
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

  // Read tab from URL parameter
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['feed', 'about', 'members', 'events', 'phases', 'media'].includes(tabParam)) {
      setActiveTab(tabParam as Tab);
    }
  }, [searchParams]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(event.target as Node)) {
        setShowSettingsMenu(false);
      }
    }

    if (showNotifications || showSettingsMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showNotifications, showSettingsMenu]);

  // Track scroll position for header fade
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      setScrollY(scrollContainer.scrollTop);
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, []);

  // Load YouTube IFrame API
  useEffect(() => {
    if (community.coverType === 'video' && community.coverVideoType === 'youtube' && !playerInitialized.current) {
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
                loop: 1,
                playlist: videoId, // Required for loop to work
              },
              events: {
                onReady: (event: any) => {
                  event.target.playVideo();
                },
                onStateChange: (event: any) => {
                  // When video ends (state 0), replay it
                  if (event.data === 0) {
                    event.target.playVideo();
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
  }, [community.coverType, community.coverVideoType]);

  // Auto-carousel effect when showing carousel
  useEffect(() => {
    if (showCarousel && community.coverImages && community.coverImages.length > 1) {
      const interval = setInterval(() => {
        setCoverSlideIndex((prev) => {
          const nextIndex = prev === community.coverImages.length - 1 ? 0 : prev + 1;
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
  }, [showCarousel, community.coverImages, videoEnded, videoPlayer]);

  // Mock community posts
  const communityPosts: FeedPost[] = [
    {
      id: '1',
      user: {
        id: '1',
        name: 'Sarah Johnson',
        username: 'sarahj',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        verified: true
      },
      imageURL: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      gallery: [],
      caption: 'Just moved into our new home in The Highlands! The community amenities are amazing. Can\'t wait to meet our neighbors! 🏡✨',
      liked: false,
      likeCount: 45,
      saved: false,
      timestamp: new Date('2024-01-15T10:30:00'),
      commentCount: 12,
      community: 'The Highlands'
    },
    {
      id: '2',
      user: {
        id: '2',
        name: 'Mike Chen',
        username: 'mikechen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        verified: false
      },
      imageURL: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      gallery: [],
      caption: 'Pool day at The Highlands clubhouse! This community is unbeatable. 🏊‍♂️☀️',
      liked: true,
      likeCount: 89,
      saved: true,
      timestamp: new Date('2024-01-14T15:45:00'),
      commentCount: 23,
      community: 'The Highlands'
    },
    {
      id: '3',
      user: {
        id: '3',
        name: 'Emily Rodriguez',
        username: 'emilyrod',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        verified: true
      },
      imageURL: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      gallery: [],
      caption: 'Community event tonight! Join us at the clubhouse for movie night. Bring the whole family! 🎬🍿',
      liked: false,
      likeCount: 67,
      saved: false,
      timestamp: new Date('2024-01-13T18:20:00'),
      commentCount: 31,
      community: 'The Highlands'
    },
    {
      id: '4',
      user: {
        id: '4',
        name: 'James Wilson',
        username: 'jameswilson',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        verified: true
      },
      imageURL: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      gallery: [],
      caption: 'Beautiful morning walk around the neighborhood. The landscaping team does an incredible job!',
      liked: true,
      likeCount: 52,
      saved: false,
      timestamp: new Date('2024-01-12T08:15:00'),
      commentCount: 18,
      community: 'The Highlands'
    },
    {
      id: '5',
      user: {
        id: '5',
        name: 'Jessica Taylor',
        username: 'jessicataylor',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
        verified: false
      },
      imageURL: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800',
      gallery: [],
      caption: 'Hosting a BBQ this weekend! All neighbors welcome. Let\'s build this amazing community together!',
      liked: false,
      likeCount: 73,
      saved: true,
      timestamp: new Date('2024-01-11T16:30:00'),
      commentCount: 29,
      community: 'The Highlands'
    },
    {
      id: '6',
      user: {
        id: '6',
        name: 'Robert Anderson',
        username: 'robertanderson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        verified: true
      },
      imageURL: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      gallery: [],
      caption: 'Our new home office setup with a view of the community park. Working from home never looked so good!',
      liked: true,
      likeCount: 95,
      saved: false,
      timestamp: new Date('2024-01-10T14:00:00'),
      commentCount: 15,
      community: 'The Highlands'
    },
    {
      id: '7',
      user: {
        id: '7',
        name: 'Amanda Lee',
        username: 'amandalee',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
        verified: false
      },
      imageURL: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      gallery: [],
      caption: 'Kids playground is amazing! My children absolutely love it here. Best decision we ever made.',
      liked: false,
      likeCount: 61,
      saved: false,
      timestamp: new Date('2024-01-09T11:45:00'),
      commentCount: 22,
      community: 'The Highlands'
    },
    {
      id: '8',
      user: {
        id: '8',
        name: 'Kevin Martinez',
        username: 'kevinmartinez',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
        verified: true
      },
      imageURL: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800',
      gallery: [],
      caption: 'Sunset views from the walking trail. The Highlands really is the perfect place to call home.',
      liked: true,
      likeCount: 108,
      saved: true,
      timestamp: new Date('2024-01-08T19:30:00'),
      commentCount: 35,
      community: 'The Highlands'
    },
    {
      id: '9',
      user: {
        id: '9',
        name: 'Lauren Brown',
        username: 'laurenbrown',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
        verified: false
      },
      imageURL: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
      gallery: [],
      caption: 'Community garden harvest! Fresh vegetables for everyone. Thank you to all the volunteers!',
      liked: false,
      likeCount: 78,
      saved: false,
      timestamp: new Date('2024-01-07T10:00:00'),
      commentCount: 27,
      community: 'The Highlands'
    },
    {
      id: '10',
      user: {
        id: '10',
        name: 'Daniel Garcia',
        username: 'danielgarcia',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop',
        verified: true
      },
      imageURL: 'https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800',
      gallery: [],
      caption: 'Tennis courts are top-notch! Anyone up for a match this weekend?',
      liked: true,
      likeCount: 44,
      saved: false,
      timestamp: new Date('2024-01-06T13:15:00'),
      commentCount: 19,
      community: 'The Highlands'
    },
    {
      id: '11',
      user: {
        id: '11',
        name: 'Sophia Davis',
        username: 'sophiadavis',
        avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=100&h=100&fit=crop',
        verified: false
      },
      imageURL: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800',
      gallery: [],
      caption: 'Holiday decorations contest! Our street is looking festive. Love this community spirit!',
      liked: false,
      likeCount: 92,
      saved: true,
      timestamp: new Date('2024-01-05T17:45:00'),
      commentCount: 41,
      community: 'The Highlands'
    },
    {
      id: '12',
      user: {
        id: '12',
        name: 'Christopher Moore',
        username: 'chrismoore',
        avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop',
        verified: true
      },
      imageURL: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
      gallery: [],
      caption: 'Morning yoga session at the community center. Join us every Saturday at 8 AM!',
      liked: true,
      likeCount: 56,
      saved: false,
      timestamp: new Date('2024-01-04T09:00:00'),
      commentCount: 14,
      community: 'The Highlands'
    }
  ];

  // Mock community members
  const communityMembers: CommunityMember[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      username: 'sarahj',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      role: 'Resident',
      joinedDate: new Date('2024-01-10'),
      verified: true,
      postCount: 24,
      address: '123 Highland Dr'
    },
    {
      id: '2',
      name: 'Mike Chen',
      username: 'mikechen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      role: 'HOA Board',
      joinedDate: new Date('2023-10-15'),
      verified: true,
      postCount: 156,
      address: '456 Valley View Ln'
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      username: 'emilyrod',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      role: 'Resident',
      joinedDate: new Date('2023-11-20'),
      verified: true,
      postCount: 87,
      address: '789 Oak Ridge Ct'
    },
    {
      id: '4',
      name: 'David Martinez',
      username: 'davidm',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      role: 'Builder',
      joinedDate: new Date('2023-10-01'),
      verified: true,
      postCount: 203,
      address: 'Highland Homes LLC'
    },
    {
      id: '5',
      name: 'Jessica Williams',
      username: 'jessicaw',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
      role: 'Property Manager',
      joinedDate: new Date('2023-09-25'),
      verified: true,
      postCount: 412,
      address: 'Management Office'
    },
    {
      id: '6',
      name: 'Robert Taylor',
      username: 'robertt',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      role: 'HOA Board',
      joinedDate: new Date('2023-10-05'),
      verified: true,
      postCount: 178,
      address: '321 Pine Hill Way'
    },
    {
      id: '7',
      name: 'Amanda Lee',
      username: 'amandalee',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      role: 'Resident',
      joinedDate: new Date('2023-12-01'),
      verified: false,
      postCount: 45,
      address: '654 Maple Grove Dr'
    },
    {
      id: '8',
      name: 'James Wilson',
      username: 'jameswilson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      role: 'Resident',
      joinedDate: new Date('2024-01-05'),
      verified: false,
      postCount: 12,
      address: '987 Cedar Point Ln'
    },
    {
      id: '9',
      name: 'Maria Garcia',
      username: 'mariag',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
      role: 'Admin',
      joinedDate: new Date('2023-09-20'),
      verified: true,
      postCount: 531,
      address: 'Community Admin'
    },
    {
      id: '10',
      name: 'Christopher Brown',
      username: 'chrisbrown',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop',
      role: 'Resident',
      joinedDate: new Date('2023-11-10'),
      verified: false,
      postCount: 63,
      address: '147 Birch Wood Ct'
    },
    {
      id: '11',
      name: 'Lisa Anderson',
      username: 'lisaa',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
      role: 'HOA Board',
      joinedDate: new Date('2023-10-12'),
      verified: true,
      postCount: 194,
      address: '258 Willow Creek Dr'
    },
    {
      id: '12',
      name: 'Thomas Moore',
      username: 'thomasm',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop',
      role: 'Resident',
      joinedDate: new Date('2023-12-15'),
      verified: false,
      postCount: 31,
      address: '369 Elm Street'
    }
  ];

  // Mock community events
  const communityEvents: CommunityEvent[] = [
    {
      id: '1',
      title: 'Summer Pool Party',
      description: 'Join us for our annual summer pool party! BBQ, music, games for kids, and great company. Bring your swim gear and sunscreen!',
      date: new Date('2025-01-15'),
      time: '2:00 PM - 6:00 PM',
      location: 'Community Pool & Clubhouse',
      imageURL: 'https://images.unsplash.com/photo-1530542666989-b38c85ab21b5?w=800',
      category: 'Social',
      attendeeCount: 45,
      maxAttendees: 100,
      isRSVPd: true,
      organizer: {
        name: 'Jessica Williams',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
      }
    },
    {
      id: '2',
      title: 'HOA Board Meeting',
      description: 'Monthly HOA board meeting to discuss community updates, budget review, and upcoming maintenance projects. All residents welcome.',
      date: new Date('2025-01-08'),
      time: '7:00 PM - 9:00 PM',
      location: 'Clubhouse Meeting Room',
      category: 'Meeting',
      attendeeCount: 23,
      isRSVPd: false,
      organizer: {
        name: 'Mike Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      }
    },
    {
      id: '3',
      title: 'Community Garage Sale',
      description: 'Annual neighborhood garage sale! Clear out your clutter and find great deals. Set up your booth in your driveway or the common area.',
      date: new Date('2025-01-22'),
      time: '8:00 AM - 2:00 PM',
      location: 'Throughout Community',
      imageURL: 'https://images.unsplash.com/photo-1607083681126-c615a2b8c6f7?w=800',
      category: 'Social',
      attendeeCount: 67,
      isRSVPd: true,
      organizer: {
        name: 'Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
      }
    },
    {
      id: '4',
      title: 'Landscape Maintenance Day',
      description: 'Community-wide landscape maintenance and beautification project. Volunteers needed! We provide tools, gloves, and refreshments.',
      date: new Date('2025-01-12'),
      time: '9:00 AM - 1:00 PM',
      location: 'Main Entrance & Common Areas',
      category: 'Maintenance',
      attendeeCount: 28,
      maxAttendees: 50,
      isRSVPd: false,
      organizer: {
        name: 'David Martinez',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
      }
    },
    {
      id: '5',
      title: 'Tennis Tournament',
      description: 'Annual community tennis tournament! Singles and doubles categories. Prizes for winners. All skill levels welcome.',
      date: new Date('2025-01-28'),
      time: '10:00 AM - 4:00 PM',
      location: 'Community Tennis Courts',
      imageURL: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800',
      category: 'Sports',
      attendeeCount: 32,
      maxAttendees: 40,
      isRSVPd: true,
      organizer: {
        name: 'Robert Taylor',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
      }
    },
    {
      id: '6',
      title: 'Holiday Lights Contest',
      description: 'Annual holiday lights decorating contest! Judges will tour the neighborhood. Prizes for best display in multiple categories.',
      date: new Date('2024-12-20'),
      time: '6:00 PM - 8:00 PM',
      location: 'Throughout Community',
      imageURL: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800',
      category: 'Holiday',
      attendeeCount: 89,
      isRSVPd: true,
      organizer: {
        name: 'Amanda Lee',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
      }
    },
    {
      id: '7',
      title: 'Movie Night Under the Stars',
      description: 'Family-friendly outdoor movie night! Bring blankets and lawn chairs. Popcorn and drinks provided. This month: Classic family adventure film.',
      date: new Date('2025-02-05'),
      time: '7:30 PM - 10:00 PM',
      location: 'Community Green Space',
      imageURL: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800',
      category: 'Social',
      attendeeCount: 12,
      maxAttendees: 150,
      isRSVPd: false,
      organizer: {
        name: 'Jessica Williams',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
      }
    },
    {
      id: '8',
      title: 'Thanksgiving Potluck',
      description: 'Community Thanksgiving potluck dinner! Bring your favorite dish to share. Turkey and beverages provided by HOA.',
      date: new Date('2024-11-28'),
      time: '4:00 PM - 8:00 PM',
      location: 'Clubhouse Main Hall',
      imageURL: 'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=800',
      category: 'Holiday',
      attendeeCount: 124,
      isRSVPd: true,
      organizer: {
        name: 'Maria Garcia',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop'
      }
    }
  ];

  // Mock community media (fallback data)
  const mockCommunityMedia: CommunityMedia[] = [
    {
      id: '1',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      title: 'New Construction Progress - Phase 3',
      uploadedBy: {
        name: 'David Martinez',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-12-20'),
      views: 342,
      category: 'Construction',
      tags: [
        {
          id: '1-1',
          label: 'Phase 3',
          addedBy: { name: 'David Martinez', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
          addedDate: new Date('2024-12-20')
        },
        {
          id: '1-2',
          label: 'Progress Update',
          addedBy: { name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
          addedDate: new Date('2024-12-21')
        }
      ]
    },
    {
      id: '2',
      type: 'video',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      title: 'Community Pool Grand Opening',
      uploadedBy: {
        name: 'Jessica Williams',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-12-15'),
      views: 1248,
      category: 'Events',
      tags: [
        {
          id: '2-1',
          label: 'Pool',
          addedBy: { name: 'Jessica Williams', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
          addedDate: new Date('2024-12-15')
        }
      ]
    },
    {
      id: '3',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      title: 'Clubhouse Interior Design',
      uploadedBy: {
        name: 'Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-12-18'),
      views: 567,
      category: 'Amenities',
      tags: []
    },
    {
      id: '4',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1530542666989-b38c85ab21b5?w=800',
      title: 'Summer BBQ Event 2024',
      uploadedBy: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-12-10'),
      views: 823,
      category: 'Events',
      tags: []
    },
    {
      id: '5',
      type: 'video',
      url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      title: 'Landscape Transformation Timelapse',
      uploadedBy: {
        name: 'David Martinez',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-12-05'),
      views: 2134,
      category: 'Landscape',
      tags: []
    },
    {
      id: '6',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      title: 'Model Home Showcase',
      uploadedBy: {
        name: 'Mike Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-11-28'),
      views: 1456,
      category: 'Construction',
      tags: []
    },
    {
      id: '7',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1607083681126-c615a2b8c6f7?w=800',
      title: 'Community Garage Sale',
      uploadedBy: {
        name: 'Amanda Lee',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-11-22'),
      views: 645,
      category: 'Community',
      tags: []
    },
    {
      id: '8',
      type: 'video',
      url: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800',
      thumbnail: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800',
      title: 'Tennis Tournament Highlights',
      uploadedBy: {
        name: 'Robert Taylor',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-11-18'),
      views: 987,
      category: 'Events',
      tags: []
    },
    {
      id: '9',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1585128792020-803d29415281?w=800',
      title: 'Walking Trails & Green Spaces',
      uploadedBy: {
        name: 'Lisa Anderson',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-11-15'),
      views: 734,
      category: 'Landscape',
      tags: []
    },
    {
      id: '10',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800',
      title: 'Holiday Lights Display',
      uploadedBy: {
        name: 'Christopher Brown',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-11-10'),
      views: 1892,
      category: 'Community',
      tags: []
    },
    {
      id: '11',
      type: 'video',
      url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
      thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
      title: 'Amenities Tour Video',
      uploadedBy: {
        name: 'Jessica Williams',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-11-05'),
      views: 3421,
      category: 'Amenities',
      tags: []
    },
    {
      id: '12',
      type: 'photo',
      url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800',
      title: 'Movie Night Setup',
      uploadedBy: {
        name: 'Maria Garcia',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop'
      },
      uploadedDate: new Date('2024-10-28'),
      views: 456,
      category: 'Events',
      tags: []
    }
  ];

  // Merge API gallery photos with mock data (API photos first)
  const communityMedia: CommunityMedia[] = galleryPhotos.length > 0
    ? [...galleryPhotos, ...mockCommunityMedia]
    : mockCommunityMedia;

  // Mock builders data
  const activeBuilders = [
    {
      id: 'BLD-1',
      name: 'Perry Homes',
      logo: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200&h=200&fit=crop',
      homesBuilt: 42,
      activeProjects: 3,
      phases: ['Phase 1', 'Phase 3'],
      specialties: ['Energy Efficient', 'Smart Homes'],
      rating: 4.8,
      lotsBuilding: 28,
    },
    {
      id: 'BLD-2',
      name: 'Highland Homes',
      logo: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=200&h=200&fit=crop',
      homesBuilt: 35,
      activeProjects: 2,
      phases: ['Phase 2', 'Phase 4'],
      specialties: ['Luxury Homes', 'Custom Design'],
      rating: 4.9,
      lotsBuilding: 22,
    },
    {
      id: 'BLD-3',
      name: 'David Weekley Homes',
      logo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&h=200&fit=crop',
      homesBuilt: 38,
      activeProjects: 2,
      phases: ['Phase 1', 'Phase 2'],
      specialties: ['First Time Buyers', 'Move-up Homes'],
      rating: 4.7,
      lotsBuilding: 25,
    },
    {
      id: 'BLD-4',
      name: 'Pulte Homes',
      logo: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=200&h=200&fit=crop',
      homesBuilt: 31,
      activeProjects: 1,
      phases: ['Phase 3'],
      specialties: ['Family Homes', 'Green Building'],
      rating: 4.6,
      lotsBuilding: 18,
    },
    {
      id: 'BLD-5',
      name: 'Taylor Morrison',
      logo: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=200&h=200&fit=crop',
      homesBuilt: 29,
      activeProjects: 2,
      phases: ['Phase 2', 'Phase 3'],
      specialties: ['Modern Design', 'Open Concepts'],
      rating: 4.7,
      lotsBuilding: 20,
    },
    {
      id: 'BLD-6',
      name: 'Lennar Homes',
      logo: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=200&h=200&fit=crop',
      homesBuilt: 45,
      activeProjects: 3,
      phases: ['Phase 1', 'Phase 4'],
      specialties: ['Everything Included', 'Tech Ready'],
      rating: 4.8,
      lotsBuilding: 32,
    },
    {
      id: 'BLD-7',
      name: 'KB Home',
      logo: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=200&h=200&fit=crop',
      homesBuilt: 27,
      activeProjects: 2,
      phases: ['Phase 2'],
      specialties: ['Affordable Homes', 'Customization'],
      rating: 4.5,
      lotsBuilding: 15,
    },
    {
      id: 'BLD-8',
      name: 'Meritage Homes',
      logo: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=200&h=200&fit=crop',
      homesBuilt: 33,
      activeProjects: 2,
      phases: ['Phase 1', 'Phase 3'],
      specialties: ['Energy Star', 'Green Building'],
      rating: 4.7,
      lotsBuilding: 24,
    },
    {
      id: 'BLD-9',
      name: 'Chesmar Homes',
      logo: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=200&h=200&fit=crop',
      homesBuilt: 26,
      activeProjects: 1,
      phases: ['Phase 4'],
      specialties: ['Value Homes', 'Quality Build'],
      rating: 4.6,
      lotsBuilding: 16,
    },
    {
      id: 'BLD-10',
      name: 'Coventry Homes',
      logo: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=200&h=200&fit=crop',
      homesBuilt: 30,
      activeProjects: 2,
      phases: ['Phase 2', 'Phase 3'],
      specialties: ['Custom Luxury', 'Premium Finishes'],
      rating: 4.9,
      lotsBuilding: 19,
    },
    {
      id: 'BLD-11',
      name: 'Trendmaker Homes',
      logo: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200&h=200&fit=crop',
      homesBuilt: 34,
      activeProjects: 2,
      phases: ['Phase 1', 'Phase 2'],
      specialties: ['Contemporary Style', 'Urban Living'],
      rating: 4.8,
      lotsBuilding: 21,
    },
    {
      id: 'BLD-12',
      name: 'Village Builders',
      logo: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=200&h=200&fit=crop',
      homesBuilt: 40,
      activeProjects: 3,
      phases: ['Phase 3', 'Phase 4'],
      specialties: ['Master Planned', 'Community Focus'],
      rating: 4.7,
      lotsBuilding: 27,
    },
  ];

  const guidelines = [
    {
      title: 'Be Respectful & Constructive',
      description:
        'Critique the work, not the person. Keep feedback actionable and kind.',
    },
    {
      title: 'Community First',
      description:
        'We embrace collaboration and transparency. Please participate in community events.',
    },
    {
      title: 'No Spam',
      description: 'Limit promotion to the designated channels only.',
    },
    {
      title: 'Safe for Work',
      description:
        'This is a family-friendly community. No explicit content allowed.',
    },
  ];

  const leadershipTeam = [
    {
      name: 'Marcus Chen',
      role: 'Founder & Creative Lead',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      verified: true,
    },
    {
      name: 'Elara Vance',
      role: 'Head of Community',
      image:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      verified: false,
    },
  ];

  // Development Phases Data
  const developmentPhases: DevelopmentPhase[] = [
    {
      id: 'phase-1',
      name: 'Phase 1 - The Meadows',
      status: 'completed',
      description: 'Our inaugural phase featuring 85 premium homesites along scenic meadow views. Fully sold out with 100% construction completion.',
      timeline: {
        start: new Date('2022-03-01'),
        end: new Date('2023-11-30'),
        completionPercentage: 100,
      },
      stats: {
        totalLots: 85,
        soldLots: 85,
        availableLots: 0,
        reservedLots: 0,
      },
      siteplan: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop',
      builders: [
        {
          name: 'Highland Custom Homes',
          logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
          lotsBuilding: 45,
          specialties: ['Luxury Estates', 'Custom Design', 'Smart Home Integration'],
        },
        {
          name: 'Porter Valley Builders',
          logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
          lotsBuilding: 40,
          specialties: ['Family Homes', 'Energy Efficient', 'Traditional Style'],
        },
      ],
      floorPlans: [
        {
          id: 'fp-1',
          name: 'The Aspen',
          image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&h=400&fit=crop',
          sqft: '3,245',
          beds: 4,
          baths: 3.5,
          startingPrice: '$425,000',
          builder: 'Highland Custom Homes',
        },
        {
          id: 'fp-2',
          name: 'The Oakmont',
          image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&h=400&fit=crop',
          sqft: '2,890',
          beds: 3,
          baths: 2.5,
          startingPrice: '$385,000',
          builder: 'Porter Valley Builders',
        },
      ],
      amenities: ['Community Pool', 'Walking Trails', 'Playground', 'Dog Park'],
      highlights: [
        'First phase - completely sold out',
        'Award-winning builders',
        'Scenic meadow and pond views',
        'Mature landscaping throughout',
      ],
    },
    {
      id: 'phase-2',
      name: 'Phase 2 - Highland Ridge',
      status: 'current',
      description: 'Currently under active development with 120 homesites. Featuring elevated lots with panoramic views and premium amenities. 68% sold with homes in various stages of construction.',
      timeline: {
        start: new Date('2023-06-01'),
        end: null,
        completionPercentage: 68,
      },
      stats: {
        totalLots: 120,
        soldLots: 82,
        availableLots: 28,
        reservedLots: 10,
      },
      siteplan: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&h=600&fit=crop',
      builders: [
        {
          name: 'Highland Custom Homes',
          logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
          lotsBuilding: 52,
          specialties: ['Luxury Estates', 'Custom Design', 'Smart Home Integration'],
        },
        {
          name: 'Porter Valley Builders',
          logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
          lotsBuilding: 38,
          specialties: ['Family Homes', 'Energy Efficient', 'Traditional Style'],
        },
        {
          name: 'Sunset Ridge Construction',
          logo: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=100&h=100&fit=crop',
          lotsBuilding: 30,
          specialties: ['Modern Design', 'Sustainable Building', 'Open Concepts'],
        },
      ],
      floorPlans: [
        {
          id: 'fp-3',
          name: 'The Everest',
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=400&fit=crop',
          sqft: '4,120',
          beds: 5,
          baths: 4.5,
          startingPrice: '$565,000',
          builder: 'Highland Custom Homes',
        },
        {
          id: 'fp-4',
          name: 'The Summit',
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&h=400&fit=crop',
          sqft: '3,680',
          beds: 4,
          baths: 3.5,
          startingPrice: '$495,000',
          builder: 'Sunset Ridge Construction',
        },
        {
          id: 'fp-5',
          name: 'The Vista',
          image: 'https://images.unsplash.com/photo-1600573472556-e636c2acda6c?w=500&h=400&fit=crop',
          sqft: '3,125',
          beds: 4,
          baths: 3,
          startingPrice: '$445,000',
          builder: 'Porter Valley Builders',
        },
      ],
      amenities: [
        'Resort-Style Pool & Splash Pad',
        'Clubhouse with Fitness Center',
        'Tennis & Pickleball Courts',
        'Covered Pavilions',
        'Scenic Overlook',
        'Nature Trails - 2.5 miles',
      ],
      highlights: [
        '68% sold - limited availability',
        'Elevated lots with hill country views',
        'Three premier builders',
        'Multiple new floor plans available',
        'Resort-style amenities included',
      ],
    },
    {
      id: 'phase-3',
      name: 'Phase 3 - Creekside Estate',
      status: 'upcoming',
      description: 'Future phase planned for Q3 2025, featuring 95 exclusive waterfront and creekside lots. Pre-registration opening soon.',
      timeline: {
        start: new Date('2025-09-01'),
        end: null,
        completionPercentage: 0,
      },
      stats: {
        totalLots: 95,
        soldLots: 0,
        availableLots: 95,
        reservedLots: 0,
      },
      siteplan: 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=800&h=600&fit=crop',
      builders: [
        {
          name: 'Highland Custom Homes',
          logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
          lotsBuilding: 0,
          specialties: ['Luxury Estates', 'Custom Design', 'Waterfront Homes'],
        },
        {
          name: 'Creekstone Builders',
          logo: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=100&h=100&fit=crop',
          lotsBuilding: 0,
          specialties: ['Estate Homes', 'Natural Integration', 'Luxury Finishes'],
        },
      ],
      floorPlans: [
        {
          id: 'fp-6',
          name: 'The Riverside',
          image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=500&h=400&fit=crop',
          sqft: '4,850',
          beds: 5,
          baths: 5.5,
          startingPrice: '$685,000',
          builder: 'Creekstone Builders',
        },
        {
          id: 'fp-7',
          name: 'The Watermark',
          image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=500&h=400&fit=crop',
          sqft: '4,325',
          beds: 5,
          baths: 4.5,
          startingPrice: '$625,000',
          builder: 'Highland Custom Homes',
        },
      ],
      amenities: [
        'Private Creek Access',
        'Fishing Pier',
        'Waterfront Park',
        'Kayak Launch',
        'Nature Preserve',
        'Bike Trails',
      ],
      highlights: [
        'Premium waterfront & creekside lots',
        'Natural preserve integration',
        'Limited release - exclusive opportunity',
        'Larger lot sizes (10,000+ sq ft avg)',
        'Pre-registration available',
      ],
    },
  ];

  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab);
    // Update URL to reflect the active tab
    const url = new URL(window.location.href);
    url.searchParams.set('tab', tab);
    router.push(url.pathname + url.search, { scroll: false });
  };

  // Show loading state while fetching
  if (loadingCommunity || !community) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading community...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <CommunitySideNav
        user={user}
        currentCommunity={{ id: community.id, name: community.name, avatar: community.avatar }}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className={`flex-1 flex flex-col min-w-0 ${themeClasses.containerBg}`}>
        <main className={`flex-1 flex flex-col h-full overflow-hidden ${themeClasses.mainBg} relative`}>
          {/* Top Navigation */}
          <header
            className="absolute top-0 left-0 right-0 z-30 h-16 px-8 flex items-center justify-end pointer-events-none transition-opacity duration-300"
            style={{ opacity: Math.max(0, 1 - scrollY / 150) }}
          >
            <div className="flex items-center gap-3 pointer-events-auto">
              <Link
                href={`/profile/community/${community.id}/messages`}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
                title="Messages"
              >
                <MessageCircle size={16} />
              </Link>

              {/* Notifications */}
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors relative"
                  title="Notifications"
                >
                  <Bell size={16} />
                  {(() => {
                    // Sample notifications with unread count
                    const notifications = [
                      {
                        id: '1',
                        type: 'comment',
                        icon: <MessageCircle size={16} className="text-blue-600" />,
                        user: {
                          name: 'Sarah Johnson',
                          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
                        },
                        title: 'New comment on Phase 2',
                        message: 'Sarah Johnson commented on "Phase 2 - Riverbend"',
                        time: '5m ago',
                        unread: true,
                      },
                      {
                        id: '2',
                        type: 'like',
                        icon: <Heart size={16} className="text-red-500" />,
                        user: {
                          name: 'Michael Chen',
                          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
                        },
                        title: 'Someone liked your post',
                        message: 'Michael Chen and 12 others liked your update',
                        time: '1h ago',
                        unread: true,
                      },
                      {
                        id: '3',
                        type: 'follow',
                        icon: <Users size={16} className="text-green-600" />,
                        user: {
                          name: 'Emma Wilson',
                          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
                        },
                        title: 'New follower',
                        message: 'Emma Wilson started following you',
                        time: '2h ago',
                        unread: false,
                      },
                      {
                        id: '4',
                        type: 'trending',
                        icon: <TrendingUp size={16} className="text-amber-600" />,
                        user: {
                          name: 'System',
                          avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
                        },
                        title: 'Phase update',
                        message: 'Phase 3 is now 75% sold out',
                        time: '3h ago',
                        unread: false,
                      },
                    ];
                    const unreadCount = notifications.filter(n => n.unread).length;

                    return (
                      <>
                        {unreadCount > 0 && (
                          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-black/40" />
                        )}
                      </>
                    );
                  })()}
                </button>

                {/* Notification Dropdown */}
                {showNotifications && (() => {
                  const notifications = [
                    {
                      id: '1',
                      type: 'comment',
                      icon: <MessageCircle size={16} className="text-blue-600" />,
                      user: {
                        name: 'Sarah Johnson',
                        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
                      },
                      title: 'New comment on Phase 2',
                      message: 'Sarah Johnson commented on "Phase 2 - Riverbend"',
                      time: '5m ago',
                      unread: true,
                    },
                    {
                      id: '2',
                      type: 'like',
                      icon: <Heart size={16} className="text-red-500" />,
                      user: {
                        name: 'Michael Chen',
                        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
                      },
                      title: 'Someone liked your post',
                      message: 'Michael Chen and 12 others liked your update',
                      time: '1h ago',
                      unread: true,
                    },
                    {
                      id: '3',
                      type: 'follow',
                      icon: <Users size={16} className="text-green-600" />,
                      user: {
                        name: 'Emma Wilson',
                        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
                      },
                      title: 'New follower',
                      message: 'Emma Wilson started following you',
                      time: '2h ago',
                      unread: false,
                    },
                    {
                      id: '4',
                      type: 'trending',
                      icon: <TrendingUp size={16} className="text-amber-600" />,
                      user: {
                        name: 'System',
                        avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
                      },
                      title: 'Phase update',
                      message: 'Phase 3 is now 75% sold out',
                      time: '3h ago',
                      unread: false,
                    },
                  ];
                  const unreadCount = notifications.filter(n => n.unread).length;

                  return (
                    <div className="absolute right-0 mt-2 w-80 bg-[#0F1117] border border-gray-800 rounded-lg shadow-xl overflow-hidden z-50">
                      {/* Header */}
                      <div className="px-4 py-3 border-b border-gray-800/50 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-white">Notifications</h3>
                        {unreadCount > 0 && (
                          <span className="text-xs font-medium text-gray-400 bg-white/5 px-2 py-0.5 rounded-full">
                            {unreadCount} new
                          </span>
                        )}
                      </div>

                      {/* Notifications List */}
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`px-4 py-3 hover:bg-white/5 transition-colors cursor-pointer border-b border-gray-800/50 last:border-b-0 ${
                              notification.unread ? 'bg-brand-400/10' : ''
                            }`}
                          >
                            <div className="flex gap-3">
                              {/* User Avatar with Notification Icon Badge */}
                              <div className="flex-shrink-0 relative">
                                <Image
                                  src={notification.user.avatar}
                                  alt={notification.user.name}
                                  width={40}
                                  height={40}
                                  className="rounded-full object-cover"
                                />
                                <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#0F1117] flex items-center justify-center shadow-sm border border-gray-800">
                                  {notification.icon}
                                </div>
                              </div>

                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white mb-0.5">
                                  {notification.title}
                                </p>
                                <p className="text-xs text-gray-400 line-clamp-2">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {notification.time}
                                </p>
                              </div>
                              {notification.unread && (
                                <div className="flex-shrink-0 w-2 h-2 bg-brand-400 rounded-full mt-1.5" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="px-4 py-3 border-t border-gray-800/50">
                        <button
                          onClick={() => {
                            setShowNotifications(false);
                            router.push('/activity');
                          }}
                          className="w-full text-center text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors"
                        >
                          View all notifications
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Audio Toggle Button */}
              <button
                onClick={() => {
                  const newMutedState = !isVideoMuted;
                  setIsVideoMuted(newMutedState);
                  // Also control YouTube player if it exists
                  if (videoPlayer) {
                    if (newMutedState) {
                      videoPlayer.mute();
                    } else {
                      videoPlayer.unMute();
                    }
                  }
                }}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
                title={isVideoMuted ? "Unmute" : "Mute"}
              >
                {isVideoMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>

              {/* Settings Button with Dropdown */}
              <div className="relative" ref={settingsMenuRef}>
                <button
                  onClick={() => setShowSettingsMenu(!showSettingsMenu)}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
                  title="Settings"
                >
                  <Settings size={16} />
                </button>

                {/* Settings Dropdown Menu */}
                {showSettingsMenu && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-[#0F1117] border border-gray-800 rounded-lg shadow-xl overflow-hidden">
                    <div className="p-2">
                      {/* Profile Link */}
                      {user?.id && (
                        <Link
                          href={`/profile/${user.id}`}
                          onClick={() => setShowSettingsMenu(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          <UserCircle size={18} />
                          <span>Your Profile</span>
                        </Link>
                      )}

                      {/* Admin Dashboard - only for community_admin */}
                      {user?.role === 'community_admin' && (
                        <Link
                          href={`/dashboard/community/${community.id}/dashboard`}
                          onClick={() => setShowSettingsMenu(false)}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          <Shield size={18} className="text-brand-400" />
                          <span>Admin Dashboard</span>
                        </Link>
                      )}

                      {/* Notifications */}
                      <Link
                        href="/notifications"
                        onClick={() => setShowSettingsMenu(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        <Bell size={18} />
                        <span>Notifications</span>
                      </Link>

                      {/* General Settings */}
                      <Link
                        href="/settings"
                        onClick={() => setShowSettingsMenu(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        <Settings size={18} />
                        <span>Settings</span>
                      </Link>
                    </div>

                    <div className="border-t border-gray-800/50 p-2">
                      {/* Dark Mode Toggle */}
                      <button
                        onClick={() => {
                          setTheme(theme === 'light' ? 'dark' : 'light');
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        <span className="text-lg">{theme === 'light' ? '🌙' : '☀️'}</span>
                        <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                      </button>

                      {/* Logout */}
                      <button
                        onClick={() => {
                          setShowSettingsMenu(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut size={18} />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
        {/* Enhanced Cover Section - Carousel/Video */}
        <div className={`h-96 w-full ${themeClasses.mainBg} relative overflow-hidden group border-b-2 border-brand-400`}>
          {/* YouTube Video Player - Always in DOM, visibility toggled */}
          {!coverVideo && community.coverType === 'video' && community.coverVideoType === 'youtube' && (
            <div
              id="youtube-cover-player"
              className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500 ${themeClasses.mainBg} ${
                showCarousel ? 'opacity-0 invisible' : 'opacity-100 visible'
              }`}
            />
          )}

          {/* Uploaded Video Player */}
          {(coverVideo || community.coverVideo) && (
            <div className={`absolute inset-0 ${themeClasses.mainBg} transition-opacity duration-500 ${
              showCarousel ? 'opacity-0 invisible' : 'opacity-100 visible'
            }`}>
              <video
                src={coverVideo || community.coverVideo}
                className={`w-full h-full object-contain ${themeClasses.mainBg}`}
                controls
                autoPlay
                muted={isVideoMuted}
                loop
              />
            </div>
          )}

          {/* Image Carousel - Always in DOM, visibility toggled */}
          <div className={`absolute inset-0 transition-opacity duration-500 ${
            showCarousel ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}>
            {(() => {
              const imagesToDisplay = coverImages.length > 0 ? coverImages : community.coverImages;
              const filteredImages = imagesToDisplay?.filter((image: string) => image && image.trim()) || [];
              console.log('🖼️ DEBUG RENDER: imagesToDisplay:', imagesToDisplay);
              console.log('🖼️ DEBUG RENDER: filteredImages:', filteredImages);
              console.log('🖼️ DEBUG RENDER: coverImages.length:', coverImages.length);
              console.log('🖼️ DEBUG RENDER: community.coverImages:', community.coverImages);
              console.log('🖼️ DEBUG RENDER: showCarousel:', showCarousel);

              return filteredImages.map((image: string, index: number) => (
                <div
                  key={index}
                  className={`absolute inset-0 bg-contain bg-center bg-no-repeat transition-opacity duration-700 ${
                    index === coverSlideIndex ? 'opacity-60' : 'opacity-0'
                  }`}
                  style={{ backgroundImage: `url('${image}')` }}
                />
              ));
            })()}

            {/* Carousel Navigation Arrows */}
            {community.coverImages && community.coverImages.length > 1 && (
              <>
                <button
                  onClick={() => setCoverSlideIndex((prev) =>
                    prev === 0 ? community.coverImages.length - 1 : prev - 1
                  )}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white p-3 rounded-full border border-white/20 transition-all opacity-0 group-hover:opacity-100 z-20 pointer-events-auto"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={() => setCoverSlideIndex((prev) =>
                    prev === community.coverImages.length - 1 ? 0 : prev + 1
                  )}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white p-3 rounded-full border border-white/20 transition-all opacity-0 group-hover:opacity-100 z-20 pointer-events-auto"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            {/* Carousel Dots Indicator */}
            {community.coverImages && community.coverImages.length > 1 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {community.coverImages.map((_: any, index: number) => (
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

          {/* Back to Video Button */}
          {showCarousel && community.coverType === 'video' && videoEnded && (
            <div className="absolute top-4 right-4 flex gap-2 z-40 pointer-events-auto">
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
        <div className="max-w-6xl mx-auto px-6 pb-12">
          <div className="relative -mt-12 mb-6 flex flex-col md:flex-row md:items-end gap-6">
            {/* Avatar */}
            <div className="relative group">
              <div className={`w-36 h-36 rounded-full ${themeClasses.avatarRing} p-1 shadow-xl shadow-slate-200/50`}>
                <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-white overflow-hidden relative">
                  {(profileImage || community.avatar) ? (
                    <Image
                      src={profileImage || community.avatar}
                      alt={community.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-4xl font-bold">{community.name?.charAt(0) || 'C'}</span>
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
                        <Upload size={20} />
                      </div>
                    </>
                  )}
                </div>
              </div>
              {community.isActive && (
                <div
                  className={`absolute -bottom-2 right-0 w-12 h-12 flex items-center justify-center`}
                  title="Verified"
                >
                  <svg className="w-12 h-12 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>

            {/* Text Info */}
            <div className="flex-1 pb-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className={`text-3xl font-bold ${themeClasses.headingText} tracking-tight mb-1`}>
                    {community.name}
                  </h1>
                  <p className={`${themeClasses.metaText} font-medium text-sm flex items-center gap-2`}>
                    <Globe size={14} />
                    {community.tagline}
                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                    <span>created {community.created}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                    <Heart size={14} className="text-red-500" />
                    <span>{community.followers || '0'} followers</span>
                  </p>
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
                  <button className={`p-2 border rounded-md transition-all ${themeClasses.buttonPrimary}`}>
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className={`border-b ${themeClasses.tabBorder} mb-8 sticky top-0 ${themeClasses.tabBg} backdrop-blur z-20`}>
            <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
              <TabLink
                active={activeTab === 'feed'}
                onClick={() => handleTabClick('feed')}
              >
                Feed
              </TabLink>
              <TabLink
                active={activeTab === 'about'}
                onClick={() => handleTabClick('about')}
              >
                About
              </TabLink>
              <TabLink
                active={activeTab === 'members'}
                onClick={() => handleTabClick('members')}
                badge={community.memberCount}
              >
                Members
              </TabLink>
              <TabLink
                active={activeTab === 'events'}
                onClick={() => handleTabClick('events')}
              >
                Events
              </TabLink>
              <TabLink
                active={activeTab === 'phases'}
                onClick={() => handleTabClick('phases')}
              >
                Phases
              </TabLink>
              <TabLink
                active={activeTab === 'media'}
                onClick={() => handleTabClick('media')}
              >
                Media
              </TabLink>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'feed' && (
            <div className="max-w-6xl mx-auto pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Feed Posts - Left Column with Grid Layout */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {communityPosts.map((post) => (
                    <CommunityPostCard key={post.id} post={post} />
                  ))}
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                  <CommunityInfoSidebar community={community} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'members' && (
            <div className="max-w-6xl mx-auto pb-12">
              {/* Search and Filter Bar */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 overflow-hidden">
                <div className="p-5 border-b border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900">Members</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Community members and roles</p>
                </div>
                <div className="p-5">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="text"
                        placeholder="Search members..."
                        value={memberSearch}
                        onChange={(e) => setMemberSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-300 text-sm transition-colors"
                      />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <FilterButton
                        active={memberFilter === 'all'}
                        onClick={() => setMemberFilter('all')}
                      >
                        All
                      </FilterButton>
                      <FilterButton
                        active={memberFilter === 'residents'}
                        onClick={() => setMemberFilter('residents')}
                      >
                        Residents
                      </FilterButton>
                      <FilterButton
                        active={memberFilter === 'hoa'}
                        onClick={() => setMemberFilter('hoa')}
                      >
                        HOA
                      </FilterButton>
                      <FilterButton
                        active={memberFilter === 'builders'}
                        onClick={() => setMemberFilter('builders')}
                      >
                        Builders
                      </FilterButton>
                    </div>
                  </div>
                </div>
              </div>

              {/* Members Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {communityMembers
                  .filter(member => {
                    // Filter by role
                    if (memberFilter === 'residents' && member.role !== 'Resident') return false;
                    if (memberFilter === 'hoa' && member.role !== 'HOA Board') return false;
                    if (memberFilter === 'builders' && member.role !== 'Builder') return false;

                    // Filter by search
                    if (memberSearch) {
                      const searchLower = memberSearch.toLowerCase();
                      return (
                        member.name.toLowerCase().includes(searchLower) ||
                        member.username.toLowerCase().includes(searchLower)
                      );
                    }

                    return true;
                  })
                  .map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
              </div>

              {/* No Results */}
              {communityMembers.filter(member => {
                if (memberFilter === 'residents' && member.role !== 'Resident') return false;
                if (memberFilter === 'hoa' && member.role !== 'HOA Board') return false;
                if (memberFilter === 'builders' && member.role !== 'Builder') return false;
                if (memberSearch) {
                  const searchLower = memberSearch.toLowerCase();
                  return (
                    member.name.toLowerCase().includes(searchLower) ||
                    member.username.toLowerCase().includes(searchLower)
                  );
                }
                return true;
              }).length === 0 && (
                <div className="text-center py-16">
                  <Users size={40} className="mx-auto text-gray-300 mb-3" />
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">No members found</h3>
                  <p className="text-sm text-gray-500">Try adjusting your filters or search terms</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'events' && (
            <div className="max-w-6xl mx-auto pb-12">
              {/* Filter Bar */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 overflow-hidden">
                <div className="p-5 border-b border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900">Events</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Community events and activities</p>
                </div>
                <div className="p-5">
                  <div className="flex gap-2">
                    <FilterButton
                      active={eventFilter === 'upcoming'}
                      onClick={() => setEventFilter('upcoming')}
                    >
                      Upcoming
                    </FilterButton>
                    <FilterButton
                      active={eventFilter === 'past'}
                      onClick={() => setEventFilter('past')}
                    >
                      Past
                    </FilterButton>
                    <FilterButton
                      active={eventFilter === 'all'}
                      onClick={() => setEventFilter('all')}
                    >
                      All
                    </FilterButton>
                  </div>
                </div>
              </div>

              {/* Events Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {communityEvents
                  .filter(event => {
                    const now = new Date();
                    const eventDate = event.date;

                    if (eventFilter === 'upcoming') {
                      return eventDate >= now;
                    } else if (eventFilter === 'past') {
                      return eventDate < now;
                    }
                    return true;
                  })
                  .sort((a, b) => {
                    // Sort by date
                    if (eventFilter === 'past') {
                      return b.date.getTime() - a.date.getTime(); // Most recent first for past events
                    }
                    return a.date.getTime() - b.date.getTime(); // Soonest first for upcoming
                  })
                  .map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
              </div>

              {/* No Results */}
              {communityEvents.filter(event => {
                const now = new Date();
                const eventDate = event.date;

                if (eventFilter === 'upcoming') {
                  return eventDate >= now;
                } else if (eventFilter === 'past') {
                  return eventDate < now;
                }
                return true;
              }).length === 0 && (
                <div className="text-center py-12">
                  <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">No events found</h3>
                  <p className="text-sm text-gray-500">
                    {eventFilter === 'upcoming' ? 'No upcoming events scheduled' : 'No past events to display'}
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'media' && (
            <div className="max-w-6xl mx-auto pb-12">
              {/* Filter Bar */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 overflow-hidden">
                <div className="p-5 border-b border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900">Media</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Photos and videos from the community</p>
                </div>
                <div className="p-5">
                  <div className="flex gap-2 flex-wrap">
                    <FilterButton
                      active={mediaFilter === 'all'}
                      onClick={() => setMediaFilter('all')}
                    >
                      All
                    </FilterButton>
                    <FilterButton
                      active={mediaFilter === 'photos'}
                      onClick={() => setMediaFilter('photos')}
                    >
                      Photos
                    </FilterButton>
                    <FilterButton
                      active={mediaFilter === 'videos'}
                      onClick={() => setMediaFilter('videos')}
                    >
                      Videos
                    </FilterButton>
                    <FilterButton
                      active={mediaFilter === 'events'}
                      onClick={() => setMediaFilter('events')}
                    >
                      Events
                    </FilterButton>
                    <FilterButton
                      active={mediaFilter === 'amenities'}
                      onClick={() => setMediaFilter('amenities')}
                    >
                      Amenities
                    </FilterButton>
                    <FilterButton
                      active={mediaFilter === 'construction'}
                      onClick={() => setMediaFilter('construction')}
                    >
                      Construction
                    </FilterButton>
                  </div>
                </div>
              </div>

              {/* Media Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {communityMedia
                  .filter(media => {
                    // Filter by type/category
                    if (mediaFilter === 'photos' && media.type !== 'photo') return false;
                    if (mediaFilter === 'videos' && media.type !== 'video') return false;
                    if (mediaFilter === 'events' && media.category !== 'Events') return false;
                    if (mediaFilter === 'amenities' && media.category !== 'Amenities') return false;
                    if (mediaFilter === 'construction' && media.category !== 'Construction') return false;

                    return true;
                  })
                  .sort((a, b) => b.uploadedDate.getTime() - a.uploadedDate.getTime())
                  .map((media) => (
                    <MediaCard key={media.id} media={media} />
                  ))}
              </div>

              {/* No Results */}
              {communityMedia.filter(media => {
                if (mediaFilter === 'photos' && media.type !== 'photo') return false;
                if (mediaFilter === 'videos' && media.type !== 'video') return false;
                if (mediaFilter === 'events' && media.category !== 'Events') return false;
                if (mediaFilter === 'amenities' && media.category !== 'Amenities') return false;
                if (mediaFilter === 'construction' && media.category !== 'Construction') return false;

                return true;
              }).length === 0 && (
                <div className="text-center py-12">
                  <ImageIcon size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">No media found</h3>
                  <p className="text-sm text-gray-500">
                    {mediaFilter === 'videos'
                      ? 'No videos available'
                      : 'No media available in this category'}
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'about' && (
            <>
              {/* Community Gallery */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8 overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">Community Gallery</h2>
                      <p className="text-sm text-gray-500 mt-0.5">Explore our community</p>
                    </div>
                    <button
                      onClick={() => setActiveTab('media')}
                      className="text-sm font-medium text-gray-900 hover:text-gray-700 flex items-center gap-1.5 transition-colors"
                    >
                      View All
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                {/* Gallery Grid */}
                <div className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {communityMedia
                      .filter(media => media.type === 'photo')
                      .slice(0, 8)
                      .map((media) => (
                        <div
                          key={media.id}
                          className="relative aspect-square rounded-lg overflow-hidden cursor-pointer bg-gray-100 border border-gray-200 hover:border-gray-300 transition-colors"
                        >
                          <Image
                            src={media.url}
                            alt={media.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ))}
                  </div>
                </div>

                {/* Empty State */}
                {communityMedia.filter(media => media.type === 'photo').length === 0 && (
                  <div className="text-center py-16">
                    <ImageIcon size={40} className="mx-auto text-gray-300 mb-3" />
                    <h3 className="text-sm font-semibold text-gray-900 mb-1">No photos yet</h3>
                    <p className="text-sm text-gray-500">
                      Photos shared by members will appear here
                    </p>
                  </div>
                )}
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start mb-8">
                {/* Left Column - Description */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100">
                      <h2 className="text-lg font-bold text-gray-900">
                        About {community.name}
                      </h2>
                    </div>
                    <div className="p-6">
                      <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed space-y-3">
                        {community.description.split('\n\n').map((paragraph, idx) => (
                          <p key={idx} className="text-sm">{paragraph}</p>
                        ))}
                      </div>

                      {/* Key Stats Grid */}
                      <div className="grid grid-cols-3 gap-6 mt-8 pt-6 border-t border-gray-100">
                        <div>
                          <p className="text-2xl font-bold text-gray-900">
                            {community.stats.members}
                          </p>
                          <p className="text-xs text-gray-500 font-medium mt-1">
                            Members
                          </p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-gray-900">
                            {community.stats.dailyPosts}
                          </p>
                          <p className="text-xs text-gray-500 font-medium mt-1">
                            Daily Posts
                          </p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-gray-900">
                            {community.stats.support}
                          </p>
                          <p className="text-xs text-gray-500 font-medium mt-1">
                            Support
                          </p>
                        </div>
                      </div>

                      {/* Community Details */}
                      <div className="mt-8 pt-6 border-t border-gray-100 space-y-4">
                        {/* Residents & Starting Price */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-gray-900">Residents</p>
                              <p className="text-sm text-gray-600">~850 families</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-gray-900">Starting Price</p>
                              <p className="text-sm text-gray-600">From $425,000</p>
                            </div>
                          </div>
                        </div>

                        {/* HOA Dues */}
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">HOA Dues</p>
                            <p className="text-sm text-gray-600">$185/month</p>
                          </div>
                        </div>

                        {/* Schools */}
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900 mb-2">Nearby Schools</p>
                            <div className="space-y-1.5">
                              {communityData?.elementary_school && (
                                <div className="flex justify-between items-center">
                                  <p className="text-sm text-gray-700">{communityData.elementary_school}</p>
                                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">9/10</span>
                                </div>
                              )}
                              {communityData?.middle_school && (
                                <div className="flex justify-between items-center">
                                  <p className="text-sm text-gray-700">{communityData.middle_school}</p>
                                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">8/10</span>
                                </div>
                              )}
                              {communityData?.high_school && (
                                <div className="flex justify-between items-center">
                                  <p className="text-sm text-gray-700">{communityData.high_school}</p>
                                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">7/10</span>
                                </div>
                              )}
                              {communityData?.school_district && (
                                <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100">
                                  <p className="text-xs text-gray-500">District: {communityData.school_district}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Amenities */}
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900 mb-2">Community Amenities</p>
                            <div className="flex flex-wrap gap-2">
                              {(communityData?.amenities && communityData.amenities.length > 0
                                ? communityData.amenities
                                : MOCK_AMENITIES
                              ).map((amenity: string, index: number) => {
                                const IconComponent = getAmenityIcon(amenity);
                                return (
                                  <span
                                    key={index}
                                    className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full flex items-center gap-1.5"
                                  >
                                    <IconComponent size={14} className="flex-shrink-0" />
                                    {amenity}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Sidebar */}
                <CommunityInfoSidebar community={community} />
              </div>

              {/* Active Builders Section */}
              <ActiveBuildersSection builders={activeBuilders} />

              {/* Guidelines Section */}
              <CommunityGuidelines guidelines={guidelines} />
            </>
          )}

          {/* PHASES TAB */}
          {activeTab === 'phases' && (
            <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 space-y-10">

              {/* Header & Overall Progress */}
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">Development Phases</h1>
                    <p className="text-sm text-gray-500 max-w-xl leading-relaxed">
                      Track the community's growth from inception to completion. Monitor sales velocity, active builders, and upcoming lot releases.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition-colors">
                      <Download size={14} />
                      Export Report
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-white bg-gray-900 rounded-full shadow-sm hover:bg-gray-800 transition-colors">
                      <PlusCircle size={14} />
                      New Phase
                    </button>
                  </div>
                </div>

                {/* Global Stats Dashboard */}
                <div className="bg-white rounded-2xl border border-gray-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                      <Layers className="text-gray-600" size={16} />
                      Master Plan Progress
                    </h2>
                    <span className="text-xs font-medium text-gray-500">Last updated: Today, 9:00 AM</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between text-xs font-medium mb-2">
                      <span className="text-gray-900">
                        {Math.round(((developmentPhases.reduce((acc, p) => acc + p.stats.soldLots, 0)) / (developmentPhases.reduce((acc, p) => acc + p.stats.totalLots, 0))) * 100)}% Sold
                      </span>
                      <span className="text-gray-500">Total Capacity: {developmentPhases.reduce((acc, p) => acc + p.stats.totalLots, 0)} Lots</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gray-900 rounded-full relative"
                        style={{ width: `${((developmentPhases.reduce((acc, p) => acc + p.stats.soldLots, 0)) / (developmentPhases.reduce((acc, p) => acc + p.stats.totalLots, 0))) * 100}%` }}
                      >
                        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/20 to-transparent"></div>
                      </div>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Lots</p>
                      <p className="text-2xl font-bold text-gray-900 tracking-tight">
                        {developmentPhases.reduce((acc, p) => acc + p.stats.totalLots, 0)}
                      </p>
                    </div>
                    <div className="space-y-1 relative">
                      <div className="hidden md:block absolute -left-4 top-1 bottom-1 w-px bg-gray-100"></div>
                      <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider flex items-center gap-1">
                        Sold <span className="bg-emerald-100 text-emerald-700 px-1 rounded text-[10px]">+12%</span>
                      </p>
                      <p className="text-2xl font-bold text-gray-900 tracking-tight">
                        {developmentPhases.reduce((acc, p) => acc + p.stats.soldLots, 0)}
                      </p>
                    </div>
                    <div className="space-y-1 relative">
                      <div className="hidden md:block absolute -left-4 top-1 bottom-1 w-px bg-gray-100"></div>
                      <p className="text-xs font-medium text-gray-600 uppercase tracking-wider">Available</p>
                      <p className="text-2xl font-bold text-gray-900 tracking-tight">
                        {developmentPhases.reduce((acc, p) => acc + p.stats.availableLots, 0)}
                      </p>
                    </div>
                    <div className="space-y-1 relative">
                      <div className="hidden md:block absolute -left-4 top-1 bottom-1 w-px bg-gray-100"></div>
                      <p className="text-xs font-medium text-gray-600 uppercase tracking-wider">Reserved</p>
                      <p className="text-2xl font-bold text-gray-900 tracking-tight">
                        {developmentPhases.reduce((acc, p) => acc + p.stats.reservedLots, 0)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline Container */}
              <div className="relative pl-4 md:pl-8 space-y-12 border-l border-gray-200 ml-4 md:ml-6">
                {developmentPhases.map((phase, index) => (
                  <div key={phase.id} className={`relative ${phase.status === 'completed' ? 'opacity-75 hover:opacity-100 transition-opacity' : ''}`}>
                    {/* Timeline Dot */}
                    <div className={`absolute -left-[39px] md:-left-[57px] top-6 h-6 w-6 rounded-full border-4 border-white shadow-md ring-1 ring-gray-100 flex items-center justify-center ${
                      phase.status === 'completed' ? 'bg-emerald-500' :
                      phase.status === 'current' ? 'bg-gray-900' :
                      'bg-gray-200'
                    }`}>
                      {phase.status === 'completed' ? (
                        <CheckCircle2 size={12} className="text-white" strokeWidth={3} />
                      ) : phase.status === 'current' ? (
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                      ) : null}
                    </div>

                    {/* Phase Card */}
                    <div className={`bg-white rounded-2xl overflow-hidden group ${
                      phase.status === 'upcoming'
                        ? 'border border-dashed border-gray-300 hover:border-gray-400 transition-colors'
                        : 'border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow duration-300'
                    }`}>

                      {/* Phase Header */}
                      {phase.status === 'upcoming' ? (
                        <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-gray-100 border border-gray-200 text-gray-600 text-[11px] font-semibold uppercase tracking-wide">
                                Coming Soon
                              </span>
                              <span className="text-xs text-gray-500 font-medium">
                                Est. {phase.timeline.start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                              </span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900">{phase.name}</h3>
                          </div>
                          <button className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
                            <AlertCircle size={16} />
                            Join Waitlist
                          </button>
                        </div>
                      ) : phase.status === 'completed' ? (
                        <>
                          <div className="px-6 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-100/50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold uppercase tracking-wide">
                                  Completed
                                </span>
                                <span className="text-xs text-gray-500 font-medium">
                                  Sold Out {phase.timeline.end?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                </span>
                              </div>
                              <h3 className="text-lg font-bold text-gray-900">{phase.name}</h3>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-emerald-600 tracking-tight">100%</div>
                              <div className="text-xs text-gray-500 font-medium">Sold</div>
                            </div>
                          </div>
                          <div className="px-6 py-5 flex items-center justify-between">
                            <div className="grid grid-cols-3 gap-8">
                              <div>
                                <div className="text-lg font-bold text-gray-900">{phase.stats.totalLots}</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Total Homes</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-gray-900">12 mo</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Build Time</div>
                              </div>
                            </div>
                            <button className="text-sm font-medium text-gray-600 hover:text-gray-900 flex items-center gap-1">
                              View Historical Data <ArrowRight size={16} />
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="px-6 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-gray-50/30 to-transparent">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-gray-100/50 border border-gray-200 text-gray-700 text-[11px] font-semibold uppercase tracking-wide">
                                  <span className="w-1.5 h-1.5 rounded-full bg-gray-900"></span>
                                  Selling Now
                                </span>
                                <span className="text-xs text-gray-500 font-medium">
                                  Started {phase.timeline.start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                                </span>
                              </div>
                              <h3 className="text-lg font-bold text-gray-900">{phase.name}</h3>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-gray-900 tracking-tight">{phase.timeline.completionPercentage}%</div>
                              <div className="text-xs text-gray-500 font-medium">Completion</div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-12">
                            {/* Left Column: Visuals & Map (Span 5) */}
                            <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-gray-100 bg-gray-50/50">
                              <div className="space-y-6">
                                <div>
                                  <div className="flex items-center justify-between mb-3">
                                    <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider">Site Plan</h4>
                                    <button className="text-xs text-gray-600 hover:text-gray-900 font-medium flex items-center gap-1">
                                      Expand <Maximize2 size={12} />
                                    </button>
                                  </div>
                                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-gray-200 bg-white group shadow-sm cursor-pointer">
                                    <Image
                                      src={phase.siteplan}
                                      alt={`${phase.name} site plan`}
                                      fill
                                      className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                                      <div className="px-3 py-1.5 bg-white/90 backdrop-blur rounded-lg text-xs font-semibold text-gray-900 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                                        View Interactive Map
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                  <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                                    <div className="text-xs text-gray-500 mb-1">Lot Size Avg</div>
                                    <div className="text-sm font-semibold text-gray-900">0.25 - 0.5 Ac</div>
                                  </div>
                                  <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                                    <div className="text-xs text-gray-500 mb-1">Starting At</div>
                                    <div className="text-sm font-semibold text-gray-900">$145,000</div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Right Column: Details & Builders (Span 7) */}
                            <div className="lg:col-span-7 p-6 space-y-8">
                              {/* Builders Section */}
                              <div>
                                <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                                  <Building size={14} />
                                  Featured Builders
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  {phase.builders.map((builder, idx) => (
                                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all cursor-pointer group/builder">
                                      <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                                        {builder.logo ? <Image src={builder.logo} alt={builder.name} fill className="object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-semibold">{builder.name.charAt(0)}</div>}
                                      </div>
                                      <div>
                                        <div className="text-sm font-semibold text-gray-900 group-hover/builder:text-gray-700 transition-colors">{builder.name}</div>
                                        <div className="text-xs text-gray-500 mt-0.5">{builder.lotsBuilding} Lots Available</div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Floor Plans Slider/Grid */}
                              <div>
                                <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                                  <FileText size={14} />
                                  Popular Models
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  {phase.floorPlans.map((plan) => (
                                    <div key={plan.id} className="group/card cursor-pointer">
                                      <div className="aspect-[16/9] rounded-lg bg-gray-100 overflow-hidden relative mb-2">
                                        <Image
                                          src={plan.image}
                                          alt={plan.name}
                                          fill
                                          className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                                        />
                                        <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] font-medium text-white">
                                          {plan.sqft} sqft
                                        </div>
                                      </div>
                                      <div className="flex justify-between items-start">
                                        <div>
                                          <div className="text-sm font-semibold text-gray-900">{plan.name}</div>
                                          <div className="text-xs text-gray-500">{plan.beds} Bed • {plan.baths} Bath</div>
                                        </div>
                                        <div className="text-sm font-medium text-gray-900">{plan.startingPrice}+</div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Actions */}
                              <div className="pt-4 border-t border-gray-100 flex gap-3">
                                <button className="flex-1 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium py-2.5 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2">
                                  <Mail size={16} />
                                  Contact Sales
                                </button>
                                <button className="px-4 py-2.5 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-all">
                                  View Brochure
                                </button>
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {/* Engagement Section - Likes & Comments */}
                      <PhaseEngagement phaseId={phase.id} phaseName={phase.name} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Spacer */}
        <div className="h-12" />
        </div>
      </main>
      </div>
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
      {badge !== undefined && (
        <span className="bg-brand-500 text-white px-1.5 py-0.5 rounded text-[10px] font-semibold">
          {badge.toLocaleString()}
        </span>
      )}
    </button>
  );
}

// Community Info Sidebar
function CommunityInfoSidebar({ community }: { community: any }) {
  return (
    <div className="space-y-6">
      {/* Info Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
        <h3 className="font-semibold text-gray-900 text-sm mb-4">Info</h3>

        <div className="space-y-4">
          <InfoItem
            icon={<MapPin size={16} />}
            label="Location"
            value={typeof community.location === 'object' && community.location
              ? [community.location.city, community.location.state].filter(Boolean).join(', ')
              : community.location || ''
            }
          />
          <InfoItem
            icon={<LinkIcon size={16} />}
            label="Website"
            value={community.website}
            link
          />
          <InfoItem icon={<Hash size={16} />} label="Category" value={community.category} />
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <div className="flex gap-2">
            <a
              href="#"
              className="flex-1 py-2 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-md text-xs font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              Discord
            </a>
            <a
              href="#"
              className="flex-1 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-md text-xs font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
              Twitter
            </a>
          </div>
        </div>
      </div>

      {/* Leadership Team */}
      <LeadershipTeam />
    </div>
  );
}

// Helper Components
function InfoItem({
  icon,
  label,
  value,
  link = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  link?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded bg-gray-50 flex items-center justify-center text-gray-400">
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
        {link ? (
          <a href="#" className="text-sm text-amber-600 hover:text-amber-700 hover:underline">
            {value}
          </a>
        ) : (
          <p className="text-sm text-gray-900">{value}</p>
        )}
      </div>
    </div>
  );
}

function LeadershipTeam() {
  const leaders = [
    {
      name: 'Marcus Chen',
      role: 'Founder & Creative Lead',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      verified: true,
    },
    {
      name: 'Elara Vance',
      role: 'Head of Community',
      image:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      verified: false,
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
      <h3 className="font-semibold text-gray-900 text-sm mb-4">Leadership Team</h3>
      <div className="space-y-4">
        {leaders.map((leader, idx) => (
          <div key={idx} className="flex items-center gap-3 group cursor-pointer">
            <Image
              src={leader.image}
              alt={leader.name}
              width={36}
              height={36}
              className="rounded-full ring-2 ring-white group-hover:ring-amber-100 transition-all"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <p className="text-sm font-medium text-gray-900 truncate">{leader.name}</p>
                {leader.verified ? (
                  <ShieldCheck size={12} className="text-amber-500" />
                ) : (
                  <Shield size={12} className="text-blue-500" />
                )}
              </div>
              <p className="text-xs text-gray-500">{leader.role}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-4 py-2 text-xs text-gray-500 hover:text-gray-900 border border-gray-200 hover:bg-gray-50 rounded-md transition-all font-medium">
        View all 8 moderators
      </button>
    </div>
  );
}

function ActiveBuildersSection({ builders }: { builders: any[] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8 overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg profile-ring flex items-center justify-center">
              <Hammer size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Active Builders</h3>
              <p className="text-sm text-gray-500 mt-0.5">{builders.length} builders creating your community</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {builders.map((builder) => (
            <Link
              key={builder.id}
              href={`/profile/builder/${builder.id}`}
              className="group bg-white rounded-xl border border-gray-200 hover:border-brand-400/30 hover:shadow-md transition-all duration-200 overflow-hidden"
            >
              {/* Builder Logo with Gold Ring */}
              <div className="p-5 border-b border-gray-100">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-xl profile-ring p-[2px] mb-3">
                    <div className="w-full h-full rounded-xl overflow-hidden relative">
                      <Image
                        src={builder.logo}
                        alt={builder.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900 group-hover:text-brand-500 transition-colors">
                    {builder.name}
                  </h4>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-semibold text-gray-700">{builder.rating}</span>
                  </div>
                </div>
              </div>

              {/* Builder Stats */}
              <div className="p-4 bg-gray-50">
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">{builder.homesBuilt}</p>
                    <p className="text-[10px] text-gray-500 font-medium">Homes Built</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">{builder.lotsBuilding}</p>
                    <p className="text-[10px] text-gray-500 font-medium">Active Lots</p>
                  </div>
                </div>

                {/* Phases */}
                <div className="mb-3">
                  <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Active in</p>
                  <div className="flex flex-wrap gap-1">
                    {builder.phases.map((phase: string, idx: number) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-white text-gray-700 px-2 py-0.5 rounded border border-gray-200 font-medium"
                      >
                        {phase}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Specialties */}
                <div>
                  <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Specialties</p>
                  <div className="flex flex-wrap gap-1">
                    {builder.specialties.slice(0, 2).map((specialty: string, idx: number) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Profile Button */}
              <div className="p-4">
                <div className="flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white py-2.5 px-4 rounded-lg text-xs font-medium transition-colors">
                  <span>View Profile</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommunityGuidelines({ guidelines }: { guidelines: any[] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-6 py-5 border-b border-gray-100">
        <h3 className="text-lg font-bold text-gray-900">Community Guidelines</h3>
        <p className="text-sm text-gray-500 mt-0.5">Rules and expectations for members</p>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guidelines.map((guideline, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="w-6 h-6 rounded bg-gray-100 text-gray-700 flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">{guideline.title}</h4>
                <p className="text-sm text-gray-500 mt-1 leading-relaxed">{guideline.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Community Post Card Component
function CommunityPostCard({ post }: { post: FeedPost }) {
  const [liked, setLiked] = useState(post.liked);
  const [saved, setSaved] = useState(post.saved);
  const [likeCount, setLikeCount] = useState(post.likeCount);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full profile-ring p-[2px]">
            <div className="w-full h-full rounded-full overflow-hidden relative">
              <Image
                src={post.user.avatar}
                alt={post.user.name}
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <p className="font-semibold text-gray-900 text-sm">{post.user.name}</p>
              {post.user.verified && (
                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <p className="text-xs text-gray-500">
              {post.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </p>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600 transition-colors p-1">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Post Image */}
      {post.imageURL && (
        <div className="relative aspect-[4/3] bg-gray-100">
          <Image
            src={post.imageURL}
            alt="Post"
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className="flex items-center gap-1.5 text-gray-600 hover:text-red-500 transition-colors"
            >
              <svg
                className={`w-6 h-6 ${liked ? 'fill-red-500 text-red-500' : ''}`}
                fill={liked ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span className="text-sm font-medium">{likeCount}</span>
            </button>
            <button className="flex items-center gap-1.5 text-gray-600 hover:text-amber-500 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="text-sm font-medium">{post.commentCount}</span>
            </button>
          </div>
          <button
            onClick={() => setSaved(!saved)}
            className="text-gray-600 hover:text-amber-500 transition-colors"
          >
            <svg className={`w-6 h-6 ${saved ? 'fill-amber-500 text-amber-500' : ''}`} fill={saved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>

        {/* Caption */}
        <div className="text-sm">
          <span className="font-semibold text-gray-900">{post.user.username}</span>{' '}
          <span className="text-gray-700">{post.caption}</span>
        </div>
      </div>
    </div>
  );
}

// Filter Button Component
function FilterButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
        active
          ? 'bg-gray-900 text-white shadow-sm'
          : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
      }`}
    >
      {children}
    </button>
  );
}

// Phase Engagement Component
function PhaseEngagement({ phaseId, phaseName }: { phaseId: string; phaseName: string }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(24);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([
    {
      id: '1',
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      },
      text: 'The site plans for this phase look amazing! Can\'t wait to see more homes completed.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
      id: '2',
      user: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      },
      text: 'Love the variety of builders! When do you expect the next lot release?',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    },
  ]);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now().toString(),
        user: {
          name: 'Current User',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        },
        text: newComment,
        timestamp: new Date(),
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="border-t border-gray-100 bg-gray-50/30">
      {/* Engagement Actions */}
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {/* Like Button */}
          <button
            onClick={handleLike}
            className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors group"
          >
            <Heart
              size={20}
              className={`transition-all ${liked ? 'fill-red-500 text-red-500 scale-110' : 'group-hover:scale-110'}`}
            />
            <span className={`text-sm font-medium ${liked ? 'text-red-500' : ''}`}>
              {likeCount}
            </span>
          </button>

          {/* Comments Button */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors group"
          >
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">{comments.length}</span>
          </button>
        </div>

        <button className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors">
          Share Phase
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="px-6 pb-6 space-y-4 border-t border-gray-100 pt-4">
          {/* Add Comment Input */}
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
              CU
            </div>
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder:text-gray-400"
              />
              <button
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Send size={16} />
              </button>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Image
                  src={comment.user.avatar}
                  alt={comment.user.name}
                  width={32}
                  height={32}
                  className="rounded-full flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="bg-white rounded-lg px-4 py-2.5 border border-gray-200">
                    <p className="text-sm font-semibold text-gray-900">{comment.user.name}</p>
                    <p className="text-sm text-gray-700 mt-0.5">{comment.text}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-1 px-2">
                    <span className="text-xs text-gray-500">{formatTimestamp(comment.timestamp)}</span>
                    <button className="text-xs font-medium text-gray-500 hover:text-gray-900">
                      Like
                    </button>
                    <button className="text-xs font-medium text-gray-500 hover:text-gray-900">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {comments.length > 2 && (
            <button className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              View all {comments.length} comments
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// Member Card Component
function MemberCard({ member }: { member: CommunityMember }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer">
      <div className="flex items-start gap-3">
        {/* Avatar with brand ring */}
        <div className="relative flex-shrink-0">
          <div className="w-12 h-12 rounded-full profile-ring p-[2px]">
            <div className="w-full h-full rounded-full overflow-hidden relative">
              <Image
                src={member.avatar}
                alt={member.name}
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          {member.verified && (
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-600 rounded-full flex items-center justify-center border-2 border-white">
              <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 text-sm truncate">{member.name}</h3>
              <p className="text-xs text-gray-500 truncate">@{member.username}</p>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-700 border border-gray-200 whitespace-nowrap">
              {member.role}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
            <div>
              <p className="text-xs text-gray-500">Posts</p>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">{member.postCount}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Joined</p>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">
                {member.joinedDate.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
              </p>
            </div>
          </div>

          {/* Address (if available) */}
          {member.address && (
            <div className="mt-2 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                <MapPin size={10} className="inline mr-1" />
                {member.address}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Event Card Component
function EventCard({ event }: { event: CommunityEvent }) {
  const [isRSVPd, setIsRSVPd] = useState(event.isRSVPd);
  const [attendeeCount, setAttendeeCount] = useState(event.attendeeCount);

  const handleRSVP = () => {
    setIsRSVPd(!isRSVPd);
    setAttendeeCount(isRSVPd ? attendeeCount - 1 : attendeeCount + 1);
  };

  const isUpcoming = event.date >= new Date();
  const isPast = event.date < new Date();

  return (
    <div className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer ${isPast ? 'opacity-75' : ''}`}>
      {/* Event Image */}
      {event.imageURL && (
        <div className="relative h-48 bg-gray-100">
          <Image
            src={event.imageURL}
            alt={event.title}
            fill
            className="object-cover"
          />
          {isPast && (
            <div className="absolute top-3 right-3 bg-gray-900/80 text-white px-3 py-1 rounded-full text-xs font-medium">
              Past Event
            </div>
          )}
        </div>
      )}

      {/* Event Content */}
      <div className="p-5">
        {/* Category Badge */}
        <span className="px-2.5 py-1 rounded-full text-[10px] font-medium border bg-gray-100 text-gray-700 border-gray-200 inline-block mb-3">
          {event.category}
        </span>

        {/* Event Title */}
        <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2">{event.title}</h3>

        {/* Event Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{event.description}</p>

        {/* Event Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Calendar size={16} className="text-gray-400 flex-shrink-0" />
            <span className="font-medium">
              {event.date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <Clock size={16} className="text-gray-400 flex-shrink-0" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <MapPin size={16} className="text-gray-400 flex-shrink-0" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>

        {/* Organizer & Attendees */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full profile-ring p-[2px] flex-shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <Image
                  src={event.organizer.avatar}
                  alt={event.organizer.name}
                  width={24}
                  height={24}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <span className="text-xs text-gray-500">by {event.organizer.name}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Users size={14} />
            <span className="font-medium">{attendeeCount}</span>
            {event.maxAttendees && <span className="text-gray-400">/ {event.maxAttendees}</span>}
          </div>
        </div>

        {/* RSVP Button */}
        {isUpcoming && (
          <button
            onClick={handleRSVP}
            className={`w-full mt-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              isRSVPd
                ? 'bg-gray-900 text-white hover:bg-gray-800'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
            }`}
          >
            {isRSVPd ? 'You\'re Going!' : 'RSVP'}
          </button>
        )}

        {isPast && (
          <div className="w-full mt-4 py-2.5 rounded-lg text-sm font-medium text-center bg-gray-50 text-gray-500 border border-gray-200">
            Event Ended
          </div>
        )}
      </div>
    </div>
  );
}

// Media Card Component
function MediaCard({ media }: { media: CommunityMedia }) {
  const [showTagInput, setShowTagInput] = useState(false);
  const [newTagText, setNewTagText] = useState('');

  const handleAddTag = () => {
    if (newTagText.trim()) {
      // In a real app, this would call an API to add the tag
      console.log(`Adding tag "${newTagText}" to media ${media.id}`);
      setNewTagText('');
      setShowTagInput(false);
    }
  };

  const handleRemoveTag = (tagId: string) => {
    // In a real app, this would call an API to remove the tag
    console.log(`Removing tag ${tagId} from media ${media.id}`);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-gray-300 hover:shadow-sm transition-all group cursor-pointer">
      {/* Media Thumbnail */}
      <div className="relative h-52 bg-gray-100">
        <Image
          src={media.type === 'video' && media.thumbnail ? media.thumbnail : media.url}
          alt={media.title}
          fill
          className="object-cover"
        />

        {/* Video Play Overlay */}
        {media.type === 'video' && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
              <Play size={24} className="text-gray-900 ml-1" fill="currentColor" />
            </div>
          </div>
        )}

        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-black/60 text-white backdrop-blur-sm flex items-center gap-1.5">
            {media.type === 'video' ? (
              <>
                <Film size={12} />
                Video
              </>
            ) : (
              <>
                <ImageIcon size={12} />
                Photo
              </>
            )}
          </span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-medium border backdrop-blur-sm bg-gray-100 text-gray-700 border-gray-200">
            {media.category}
          </span>
        </div>
      </div>

      {/* Media Info */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-bold text-gray-900 text-sm mb-3 line-clamp-2">
          {media.title}
        </h3>

        {/* Stats Row */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-1">
            <Eye size={14} className="text-gray-400" />
            <span className="font-medium text-gray-700">{media.views.toLocaleString()}</span>
            <span>views</span>
          </div>
          <span>
            {media.uploadedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </div>

        {/* Uploader Info */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-full profile-ring p-[2px] flex-shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <Image
                  src={media.uploadedBy.avatar}
                  alt={media.uploadedBy.name}
                  width={24}
                  height={24}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <span className="text-xs text-gray-500 truncate">by {media.uploadedBy.name}</span>
          </div>
          <button className="text-gray-400 hover:text-gray-700 transition-colors flex-shrink-0">
            <Download size={16} />
          </button>
        </div>

        {/* Tags Section */}
        <div className="border-t border-gray-100 pt-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Tags</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTagInput(!showTagInput);
              }}
              className="text-[10px] text-gray-600 hover:text-gray-900 font-medium flex items-center gap-1"
            >
              <Tag size={10} />
              Add Tag
            </button>
          </div>

          {/* Existing Tags */}
          {media.tags && media.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {media.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="group/tag px-2 py-1 bg-gray-100 text-gray-700 rounded text-[10px] font-medium border border-gray-200 flex items-center gap-1 hover:bg-gray-200 transition-colors"
                  title={`Added by ${tag.addedBy.name} on ${tag.addedDate.toLocaleDateString()}`}
                >
                  <Tag size={10} />
                  {tag.label}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveTag(tag.id);
                    }}
                    className="ml-0.5 opacity-0 group-hover/tag:opacity-100 text-gray-600 hover:text-red-600 transition-all"
                  >
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Tag Input */}
          {showTagInput && (
            <div className="flex gap-1.5 mt-2">
              <input
                type="text"
                value={newTagText}
                onChange={(e) => setNewTagText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  } else if (e.key === 'Escape') {
                    setShowTagInput(false);
                    setNewTagText('');
                  }
                }}
                onClick={(e) => e.stopPropagation()}
                placeholder="Enter tag name..."
                className="flex-1 px-2 py-1 text-[10px] border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-300"
                autoFocus
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddTag();
                }}
                className="px-2 py-1 bg-gray-900 text-white rounded text-[10px] font-medium hover:bg-gray-800 transition-colors"
              >
                Add
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTagInput(false);
                  setNewTagText('');
                }}
                className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-[10px] font-medium hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
