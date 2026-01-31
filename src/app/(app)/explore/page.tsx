'use client';

/**
 * ZILLOW-STYLE EXPLORE - SPLIT-SCREEN PROPERTY SEARCH
 *
 * Desktop: Split-screen layout with property grid (left) and map (right)
 * Mobile: Grid view with floating "Map View" toggle button
 * - Horizontal filter chips (not modal drawer)
 * - Properties displayed in aspect-[4/5] cards with gradient overlays
 * - Map with price markers
 * - Left sidebar with navigation
 */

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/customer/AuthContext';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { DynamicSideNav } from '@/components/DynamicSideNav';
import ArtitecHeader from '@/components/ArtitecHeader';
import MobileBottomNav from '@/components/MobileBottomNav';
import { getCommunityById } from '@/data/communities';
import { useQuery } from '@tanstack/react-query';
import { buildersService } from '@/services/api/builders.service';

type Category = 'For Sale' | 'For Rent' | 'Sold';
type SortOption = 'relevance' | 'price_high' | 'price_low' | 'newest' | 'size_large' | 'size_small';

// Google Maps API Key - Get free key at: https://console.cloud.google.com/google/maps-apis
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'AIzaSyDemoKey_ReplaceWithReal';

interface PropertyFilters {
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  maxBeds?: number;
  minBaths?: number;
  maxBaths?: number;
  minSqft?: number;
  maxSqft?: number;
  propertyTypes?: string[];
  hasPool?: boolean;
  quickMoveIn?: boolean;
}

interface Property {
  id: string;
  type: 'property' | 'builder' | 'community';
  title: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price?: number;
  bedrooms?: number;
  bathrooms?: number;
  squareFeet?: number;
  imageUrl?: string;
  images?: string[];
  isNew?: boolean;
  latitude: number;
  longitude: number;
  description?: string;
  rating?: number;
  projectCount?: number;
  featured?: boolean;
  status?: string;
  viewCount?: number;
  daysOnMarket?: number;
  priceChange?: number;
}

interface BuilderLocation {
  id: string;
  name: string;
  location: string;
  avatar?: string;
}

export default function ExplorePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Check if page is in embedded mode (for landing page preview)
  const isEmbedded = searchParams.get('embedded') === 'true';

  // Fetch all builder profiles for the current user
  // SECURITY: Disabled in embedded mode to prevent data leakage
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
    enabled: !isEmbedded && !!user && (user?.role === 'sales_rep' || user?.role === 'corporate_management' || user?.role === 'builder'),
  });

  // Transform profiles for sidebar locations dropdown
  const builderLocations = useMemo(() => {
    // Group profiles by company name to ensure consistent logo usage
    const companyLogos: Record<string, string> = {};

    // First pass: collect company logos (prefer company_logo, fallback to avatar)
    myProfiles.forEach((profile: any) => {
      const companyName = profile.name || 'Builder';
      if (!companyLogos[companyName] && (profile.company_logo || profile.avatar)) {
        companyLogos[companyName] = profile.company_logo || profile.avatar;
      }
    });

    // Second pass: map profiles with consistent company logos
    return myProfiles.map((profile: any) => {
      const companyName = profile.name || 'Builder';
      return {
        id: profile.builder_id || profile.user_id,
        name: companyName,
        location: profile.city && profile.state ? `${profile.city}, ${profile.state}` : profile.city || 'Location',
        avatar: companyLogos[companyName] || profile.avatar || '/artitec-logo.png',
      };
    });
  }, [myProfiles]);

  // Get managed communities for community admins - disabled in embedded mode
  const managedCommunities = useMemo(() => {
    if (isEmbedded) return [];
    if (user?.role === 'community_admin') {
      const highlands = getCommunityById('CMY-1');
      return highlands ? [{ id: highlands.id, name: highlands.name, avatar: highlands.avatar }] : [];
    }
    return [];
  }, [user?.role, isEmbedded]);

  // Basic state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<Category>('For Sale');
  const [isLoading, setIsLoading] = useState(true);
  const [properties, setProperties] = useState<Property[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // View state
  const [showMapOnMobile, setShowMapOnMobile] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [mapFullscreen, setMapFullscreen] = useState(false);

  // Filter state
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [activeFilterCount, setActiveFilterCount] = useState(0);
  const [selectedType, setSelectedType] = useState<'all' | 'property' | 'builder' | 'community'>('all');

  // Infinite scroll state
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const observerTarget = useRef<HTMLDivElement>(null);

  // Selected property state for map marker interaction
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  // Saved properties and interactions
  const [savedProperties, setSavedProperties] = useState<Set<string>>(new Set());
  const [compareList, setCompareList] = useState<string[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState<Record<string, number>>({});

  // Map state
  const [mapCenter, setMapCenter] = useState({ lat: 30.2672, lng: -97.7431 });
  const [mapZoom, setMapZoom] = useState(11);

  // Load Google Maps
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
  });

  // Handle Google Maps loading error
  if (loadError) {
    console.warn('Google Maps failed to load:', loadError);
  }

  useEffect(() => {
    // Skip auth check if in embedded mode
    if (!user && !isEmbedded) {
      router.push('/login');
      return;
    }

    loadProperties();
  }, [user, router, isEmbedded]);

  // Load more properties callback
  const loadMoreProperties = useCallback(async () => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));

      const newData = generateMockData(page + 1);

      // Simulate end of data after 15 pages (180 total items)
      if (page >= 15) {
        setHasMore(false);
      } else {
        setProperties(prev => [...prev, ...newData]);
        setPage(prev => prev + 1);
      }
    } catch (err) {
      console.error('Error loading more properties:', err);
    } finally {
      setLoadingMore(false);
    }
  }, [page, loadingMore, hasMore]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loadingMore) {
          loadMoreProperties();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, loadingMore, loadMoreProperties]);

  // Update active filter count
  useEffect(() => {
    let count = 0;
    if (filters.minPrice || filters.maxPrice) count++;
    if (filters.minBeds || filters.maxBeds) count++;
    if (filters.minBaths || filters.maxBaths) count++;
    if (filters.minSqft || filters.maxSqft) count++;
    if (filters.propertyTypes && filters.propertyTypes.length > 0) count++;
    if (filters.hasPool) count++;
    if (filters.quickMoveIn) count++;
    setActiveFilterCount(count);
  }, [filters]);

  const generateMockData = (pageNum: number): Property[] => {
    const items: Property[] = [];
    const startIndex = (pageNum - 1) * 12;

    // Expanded variety
    const propertyTitles = [
      'Modern Farmhouse', 'Luxury Estate', 'Contemporary Villa', 'Coastal Retreat',
      'Mediterranean Mansion', 'Urban Loft', 'Ranch Style Home', 'Craftsman Bungalow',
      'Victorian Charmer', 'Mid-Century Modern', 'Colonial Estate', 'Tudor Revival',
      'Spanish Colonial', 'French Country', 'Mountain Lodge', 'Lakefront Property',
      'Desert Oasis', 'Penthouse Suite', 'Smart Home', 'Eco-Friendly Residence'
    ];

    // City-State-ZIP mapping for realistic data
    const locations = [
      { city: 'Austin', state: 'TX', zipBase: 78700 },
      { city: 'Dallas', state: 'TX', zipBase: 75200 },
      { city: 'Houston', state: 'TX', zipBase: 77000 },
      { city: 'San Antonio', state: 'TX', zipBase: 78200 },
      { city: 'Denver', state: 'CO', zipBase: 80200 },
      { city: 'Colorado Springs', state: 'CO', zipBase: 80900 },
      { city: 'Seattle', state: 'WA', zipBase: 98100 },
      { city: 'Portland', state: 'OR', zipBase: 97200 },
      { city: 'San Diego', state: 'CA', zipBase: 92100 },
      { city: 'Phoenix', state: 'AZ', zipBase: 85000 },
      { city: 'Tucson', state: 'AZ', zipBase: 85700 },
      { city: 'Nashville', state: 'TN', zipBase: 37200 },
      { city: 'Raleigh', state: 'NC', zipBase: 27600 },
      { city: 'Charlotte', state: 'NC', zipBase: 28200 },
      { city: 'Atlanta', state: 'GA', zipBase: 30300 },
      { city: 'Tampa', state: 'FL', zipBase: 33600 },
      { city: 'Miami', state: 'FL', zipBase: 33100 },
      { city: 'Boise', state: 'ID', zipBase: 83700 },
      { city: 'Salt Lake City', state: 'UT', zipBase: 84100 },
      { city: 'Fort Worth', state: 'TX', zipBase: 76100 }
    ];

    const streetNames = [
      'Main Street', 'Oak Avenue', 'Maple Drive', 'Park Lane', 'Lake View Drive',
      'Mountain Road', 'Sunset Boulevard', 'River Road', 'Highland Avenue', 'Valley View',
      'Cedar Lane', 'Pine Street', 'Elm Court', 'Birch Way', 'Willow Creek Drive'
    ];

    const builderNames = [
      'Highland Homes', 'Oakwood Builders', 'Summit Construction', 'Taylor Morrison',
      'Lennar Homes', 'KB Home', 'Pulte Homes', 'DR Horton', 'Toll Brothers',
      'Meritage Homes', 'Centex Homes', 'David Weekley', 'Perry Homes', 'Ashton Woods'
    ];

    const builderDescriptions = [
      'Award-winning builder', 'Luxury home specialist', 'Sustainable construction leader',
      'Custom home expert', 'Energy-efficient homes', 'Modern design innovator',
      'Family-focused builder', 'Premium craftsmanship', 'Smart home integration'
    ];

    const communityNames = [
      'Riverside Commons', 'Oakwood Estates', 'Summit Hills', 'Willow Creek',
      'Harbor View', 'Mountain Ridge', 'Lakeside Village', 'Sunset Meadows',
      'Heritage Park', 'Maple Grove', 'Silver Springs', 'Copper Canyon',
      'Golden Valley', 'Crystal Lake', 'Pine Forest', 'Stone Creek'
    ];

    const communityDescriptions = [
      'Family-friendly community', 'Resort-style living', 'Master-planned community',
      'Gated luxury community', '55+ active adult community', 'Waterfront living',
      'Golf course community', 'Urban village lifestyle', 'Nature preserve community'
    ];

    const imageUrls = [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f'
    ];

    const builderImageUrls = [
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa',
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf',
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83',
      'https://images.unsplash.com/photo-1572120360610-d971b9d7767c',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be',
      'https://images.unsplash.com/photo-1598228723793-52759bba239c',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6',
      'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750',
      'https://images.unsplash.com/photo-1576941089067-2de3c901e126',
      'https://images.unsplash.com/photo-1571939228382-b2f2b585ce15'
    ];

    const communityImageUrls = [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d',
      'https://images.unsplash.com/photo-1558036117-15d82a90b9b1',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00',
      'https://images.unsplash.com/photo-1600563438938-a9a27216b4f5',
      'https://images.unsplash.com/photo-1600573472550-1b0c93b78439',
      'https://images.unsplash.com/photo-1605146769289-440113cc3d00',
      'https://images.unsplash.com/photo-1600047509358-9dc75507daeb',
      'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4',
      'https://images.unsplash.com/photo-1628012209120-0a28dd9bf38a',
      'https://images.unsplash.com/photo-1600585152915-d208bec867a1',
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115'
    ];

    const builderStatuses = [
      'Move-In Ready',
      'In Progress',
      'Coming Soon',
      'Model Available',
      'Quick Delivery'
    ];

    for (let i = 0; i < 12; i++) {
      const index = startIndex + i;
      // Make every 12th item a featured builder or community
      const isFeatured = (index + 1) % 12 === 0;
      let itemType: 'property' | 'builder' | 'community';

      if (isFeatured) {
        // Alternate between featured builders and communities
        itemType = index % 24 === 11 ? 'builder' : 'community';
      } else {
        itemType = index % 3 === 0 ? 'community' : index % 3 === 1 ? 'builder' : 'property';
      }

      if (itemType === 'property') {
        const location = locations[index % locations.length];

        // Realistic bedroom count (2-5 bedrooms)
        const bedrooms = 2 + (index % 4);

        // Bathrooms correlate with bedrooms (min 1.5, scales with bedrooms)
        const bathrooms = Math.max(1.5, Math.min(bedrooms - 0.5, bedrooms * 0.75 + (index % 2) * 0.5));

        // Square footage correlates with bedrooms (realistic ranges)
        const sqftBase = bedrooms * 600; // 600 sqft per bedroom baseline
        const sqftVariation = (index % 8) * 150;
        const squareFeet = sqftBase + sqftVariation;

        // Price correlates with square footage and bedrooms
        const pricePerSqft = 150 + (index % 10) * 25; // $150-$375 per sqft
        const price = Math.round((squareFeet * pricePerSqft) / 1000) * 1000; // Round to nearest $1000

        // Generate image array (3-5 images per property)
        const imageCount = 3 + (index % 3);
        const propertyImages = Array.from({ length: imageCount }, (_, i) => {
          const imageIndex = (index + i) % imageUrls.length;
          return `${imageUrls[imageIndex]}?q=80&w=800&auto=format&fit=crop`;
        });

        // Social proof data
        const viewCount = 5 + (index % 95); // 5-100 views
        const daysOnMarket = 1 + (index % 90); // 1-90 days
        const hasPriceChange = index % 7 === 0;
        const priceChange = hasPriceChange ? (-5000 - (index % 4) * 2500) : undefined; // -$5K to -$12.5K

        items.push({
          id: `p${index}`,
          type: 'property',
          title: propertyTitles[index % propertyTitles.length],
          address: `${1000 + (index * 17)} ${streetNames[index % streetNames.length]}`,
          city: location.city,
          state: location.state,
          zipCode: `${location.zipBase + (index % 100)}`,
          price: price,
          bedrooms: bedrooms,
          bathrooms: bathrooms,
          squareFeet: squareFeet,
          isNew: index % 5 === 0,
          latitude: 30.3072 + (index * 0.008) - ((index % 3) * 0.02),
          longitude: -97.7560 + (index * 0.009) - ((index % 4) * 0.015),
          imageUrl: propertyImages[0],
          images: propertyImages,
          viewCount: viewCount,
          daysOnMarket: daysOnMarket,
          priceChange: priceChange,
        });
      } else if (itemType === 'builder') {
        const location = locations[index % locations.length];

        items.push({
          id: `b${index}`,
          type: 'builder',
          title: builderNames[index % builderNames.length],
          address: 'Builder Office',
          city: location.city,
          state: location.state,
          zipCode: `${location.zipBase + (index % 100)}`,
          latitude: 30.2672 + (index * 0.007) - ((index % 3) * 0.018),
          longitude: -97.7431 + (index * 0.008) - ((index % 4) * 0.012),
          imageUrl: `${builderImageUrls[index % builderImageUrls.length]}?q=80&w=800&auto=format&fit=crop`,
          rating: 4.2 + ((index % 8) * 0.1),
          projectCount: 15 + (index % 50),
          description: builderDescriptions[index % builderDescriptions.length],
          featured: isFeatured,
          status: builderStatuses[index % builderStatuses.length],
        });
      } else {
        const location = locations[index % locations.length];

        items.push({
          id: `c${index}`,
          type: 'community',
          title: communityNames[index % communityNames.length],
          address: 'Community',
          city: location.city,
          state: location.state,
          zipCode: `${location.zipBase + (index % 100)}`,
          latitude: 30.5083 + (index * 0.009) - ((index % 3) * 0.025),
          longitude: -97.6789 + (index * 0.011) - ((index % 4) * 0.018),
          imageUrl: `${communityImageUrls[index % communityImageUrls.length]}?q=80&w=800&auto=format&fit=crop`,
          rating: 4.3 + ((index % 7) * 0.1),
          description: communityDescriptions[index % communityDescriptions.length],
          featured: isFeatured,
        });
      }
    }

    return items;
  };

  const loadProperties = async () => {
    try {
      const mockData = generateMockData(1);
      setProperties(mockData);
    } catch (err) {
      console.error('Error loading properties:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({});
  };

  const applyFilters = () => {
    setShowFilters(false);
  };

  const filteredProperties = properties.filter(property => {
    // Filter by type
    if (selectedType !== 'all' && property.type !== selectedType) {
      return false;
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesAddress = property.address.toLowerCase().includes(query);
      const matchesCity = property.city.toLowerCase().includes(query);
      const matchesTitle = property.title.toLowerCase().includes(query);

      if (!matchesAddress && !matchesCity && !matchesTitle) {
        return false;
      }
    }

    if (filters.minPrice && property.price != null && property.price < filters.minPrice) return false;
    if (filters.maxPrice && property.price != null && property.price > filters.maxPrice) return false;
    if (filters.minBeds && property.bedrooms != null && property.bedrooms < filters.minBeds) return false;
    if (filters.maxBeds && property.bedrooms != null && property.bedrooms > filters.maxBeds) return false;
    if (filters.minBaths && property.bathrooms != null && property.bathrooms < filters.minBaths) return false;
    if (filters.maxBaths && property.bathrooms != null && property.bathrooms > filters.maxBaths) return false;
    if (filters.minSqft && property.squareFeet != null && property.squareFeet < filters.minSqft) return false;
    if (filters.maxSqft && property.squareFeet != null && property.squareFeet > filters.maxSqft) return false;

    return true;
  });

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'price_high':
        return (b.price || 0) - (a.price || 0);
      case 'price_low':
        return (a.price || 0) - (b.price || 0);
      case 'size_large':
        return (b.squareFeet || 0) - (a.squareFeet || 0);
      case 'size_small':
        return (a.squareFeet || 0) - (b.squareFeet || 0);
      case 'newest':
        return 0;
      case 'relevance':
      default:
        // Random order for mixed content
        return Math.random() - 0.5;
    }
  });

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(2)}M`;
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatPriceShort = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(2)}M`;
    }
    if (price >= 1000) {
      return `$${Math.round(price / 1000)}K`;
    }
    return `$${price}`;
  };

  // Interaction handlers
  const toggleSave = (propertyId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedProperties(prev => {
      const newSet = new Set(prev);
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId);
      } else {
        newSet.add(propertyId);
      }
      return newSet;
    });
  };

  const handleShare = (property: Property, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out this property: ${property.address}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast notification here
    }
  };

  const toggleCompare = (propertyId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompareList(prev => {
      if (prev.includes(propertyId)) {
        return prev.filter(id => id !== propertyId);
      } else if (prev.length < 4) {
        return [...prev, propertyId];
      }
      return prev;
    });
  };

  const nextImage = (property: Property, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!property.images || property.images.length <= 1) return;

    setCurrentImageIndex(prev => ({
      ...prev,
      [property.id]: ((prev[property.id] || 0) + 1) % property.images!.length
    }));
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-black">
      {/* Dark Sidebar - Hide in embedded mode */}
      {!isEmbedded && (
        <DynamicSideNav
          user={user}
          activePage="explore"
          context="platform"
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          onLogout={logout}
          builderLocations={builderLocations}
          communities={managedCommunities}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#FAFAFA] dark:bg-zinc-950">
        {/* Top Header - Hide in embedded mode */}
        {!isEmbedded && (
          <ArtitecHeader settingsHref="/settings/account" showSearch={false}>
          <div className="flex items-center gap-6 flex-1">
            {/* Animated Title */}
            <div className="flex flex-col gap-0.5 overflow-hidden flex-shrink-0">
              {/* Artitec text - shown when sidebar collapsed */}
              <div
                className={`font-serif font-bold text-gray-900 dark:text-white leading-tight transition-all duration-300 ease-in-out ${
                  sidebarCollapsed
                    ? 'text-lg opacity-100 max-h-6'
                    : 'text-[0px] opacity-0 max-h-0'
                }`}
              >
                Artitec
              </div>

              {/* Explore text - grows when sidebar expands */}
              <div
                className={`font-franklin leading-tight transition-all duration-300 ease-in-out ${
                  sidebarCollapsed
                    ? 'text-xs text-gray-500 dark:text-zinc-400 font-medium'
                    : 'text-xl font-bold text-black dark:text-white tracking-tight'
                }`}
              >
                Explore
              </div>
            </div>

            {/* Large Search Bar */}
            <div className="relative flex-1 max-w-2xl hidden sm:block">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500 w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search properties by location, price, or features..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500"
              />
            </div>
          </div>
        </ArtitecHeader>
        )}

        {/* Explore Content Area */}
        <div className="flex-1 flex relative overflow-hidden">
          {/* Animated Background Layer */}
          <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-white dark:bg-black">
            {/* Amber Blob */}
            <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-amber-400/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-blob"></div>
            {/* Blue Blob */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-400/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>
            {/* Rose Blob */}
            <div className="absolute -bottom-64 left-1/4 w-[800px] h-[800px] bg-rose-400/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-blob" style={{ animationDelay: '8s' }}></div>

            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.02]" style={{
              backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')"
            }}></div>
          </div>

          {/* Custom Styles */}
          <style jsx global>{`
            .scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
            .scrollbar-hide {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
            .custom-scroll::-webkit-scrollbar {
              width: 6px;
            }
            .custom-scroll::-webkit-scrollbar-track {
              background: transparent;
            }
            .custom-scroll::-webkit-scrollbar-thumb {
              background-color: #E5E7EB;
              border-radius: 20px;
            }

            @keyframes shimmer {
              0% {
                background-position: -200% 0;
              }
              100% {
                background-position: 200% 0;
              }
            }
          `}</style>
          {/* List View (Left Side) */}
          <div className={`${showMapOnMobile ? 'hidden lg:block' : 'block'} ${mapFullscreen ? 'hidden' : 'w-full lg:w-[60%] xl:w-[55%]'} flex flex-col h-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm relative z-10 shadow-xl transition-all duration-300`}>
            {/* Filters Bar */}
            <div className="sticky top-0 z-20 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-zinc-800/50 px-4 py-3 flex items-center gap-2 overflow-x-auto scrollbar-hide supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-zinc-900/70">
              {/* Type Filter Buttons */}
              <button
                onClick={() => setSelectedType('all')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium shadow-sm transition-all duration-300 transform flex-shrink-0 ${
                  selectedType === 'all'
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-100 scale-105 shadow-lg'
                    : 'bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 hover:border-gray-400 dark:hover:border-zinc-600 hover:shadow-md active:scale-95'
                }`}
              >
                {selectedType === 'all' && (
                  <svg className="w-3 h-3 animate-[spin_0.5s_ease-in-out]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                All
              </button>
              <button
                onClick={() => setSelectedType('property')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium shadow-sm transition-all duration-300 transform flex-shrink-0 ${
                  selectedType === 'property'
                    ? 'bg-blue-600 text-white hover:bg-blue-700 scale-105 shadow-lg'
                    : 'bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 hover:border-gray-400 dark:hover:border-zinc-600 hover:shadow-md active:scale-95'
                }`}
              >
                {selectedType === 'property' && (
                  <svg className="w-3 h-3 animate-[spin_0.5s_ease-in-out]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                Property
              </button>
              <button
                onClick={() => setSelectedType('builder')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium shadow-sm transition-all duration-300 transform flex-shrink-0 ${
                  selectedType === 'builder'
                    ? 'bg-amber-500 text-white hover:bg-amber-600 scale-105 shadow-lg'
                    : 'bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 hover:border-gray-400 dark:hover:border-zinc-600 hover:shadow-md active:scale-95'
                }`}
              >
                {selectedType === 'builder' && (
                  <svg className="w-3 h-3 animate-[spin_0.5s_ease-in-out]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                Builder
              </button>
              <button
                onClick={() => setSelectedType('community')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium shadow-sm transition-all duration-300 transform flex-shrink-0 ${
                  selectedType === 'community'
                    ? 'bg-green-500 text-white hover:bg-green-600 scale-105 shadow-lg'
                    : 'bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 hover:border-gray-400 dark:hover:border-zinc-600 hover:shadow-md active:scale-95'
                }`}
              >
                {selectedType === 'community' && (
                  <svg className="w-3 h-3 animate-[spin_0.5s_ease-in-out]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                Community
              </button>
              {/* Property-specific filters - only show when Property is selected */}
              {selectedType === 'property' && (
                <>
                  <div className="h-6 w-px bg-gray-200 dark:bg-zinc-700 mx-1"></div>
                  <button
                    onClick={() => setShowFilters(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 rounded-full text-xs font-medium hover:border-gray-300 dark:hover:border-zinc-600 transition flex-shrink-0"
                  >
                    For Sale
                    <svg className="h-3 w-3 text-gray-400 dark:text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setShowFilters(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 rounded-full text-xs font-medium hover:border-gray-300 dark:hover:border-zinc-600 transition flex-shrink-0"
                  >
                    Price
                    <svg className="h-3 w-3 text-gray-400 dark:text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setShowFilters(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 rounded-full text-xs font-medium hover:border-gray-300 dark:hover:border-zinc-600 transition flex-shrink-0"
                  >
                    Beds & Baths
                    <svg className="h-3 w-3 text-gray-400 dark:text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setShowFilters(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 rounded-full text-xs font-medium hover:border-gray-300 dark:hover:border-zinc-600 transition flex-shrink-0"
                  >
                    Home Type
                    <svg className="h-3 w-3 text-gray-400 dark:text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="h-6 w-px bg-gray-200 dark:bg-zinc-700 mx-2"></div>
                  <button
                    onClick={() => setShowFilters(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 rounded-full text-xs font-medium hover:border-gray-300 dark:hover:border-zinc-600 transition flex-shrink-0 relative"
                  >
                    More Filters
                    {activeFilterCount > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 h-5 w-5 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                        {activeFilterCount}
                      </span>
                    )}
                    <svg className="h-3 w-3 text-gray-400 dark:text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                    </svg>
                  </button>
                </>
              )}
              <span className="ml-auto text-xs font-medium text-gray-500 dark:text-zinc-400 whitespace-nowrap hidden sm:block">
                {sortedProperties.length} Results
              </span>
            </div>

            {/* Grid Content */}
            <div className="flex-1 overflow-y-auto custom-scroll p-4">
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-white shadow-sm">
                      {/* Image skeleton with shimmer */}
                      <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-[shimmer_2s_infinite]" />

                      {/* Content skeleton */}
                      <div className="absolute inset-x-0 bottom-0 p-4 space-y-3">
                        <div className="h-6 w-3/4 bg-gray-300/50 rounded animate-pulse" />
                        <div className="h-4 w-1/2 bg-gray-300/50 rounded animate-pulse" />
                        <div className="h-4 w-2/3 bg-gray-300/50 rounded animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {sortedProperties.map((item) => {
                      // Featured builders and communities - full width banner
                      if (item.featured && (item.type === 'builder' || item.type === 'community')) {
                        return (
                          <div
                            key={item.id}
                            onClick={() => router.push(`/${item.type}/${item.id}`)}
                            className="col-span-full group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                          >
                            {/* Responsive aspect ratio */}
                            <div className="relative w-full aspect-[4/3] sm:aspect-[16/7] lg:aspect-[16/5]">
                              <img
                                src={item.imageUrl}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                alt={item.title}
                              />
                              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent">
                                <div className="h-full flex flex-col sm:flex-row items-start sm:items-center px-4 sm:px-6 lg:px-8 py-6 sm:py-0 gap-4 sm:gap-6">
                                  {/* Icon Section */}
                                  <div className="flex-shrink-0">
                                    <div className={`h-16 w-16 sm:h-20 sm:w-20 rounded-2xl flex items-center justify-center shadow-2xl ${
                                      item.type === 'builder'
                                        ? 'bg-gradient-to-br from-amber-400 to-amber-600 shadow-amber-500/30'
                                        : 'bg-gradient-to-br from-green-500 to-green-600 shadow-green-500/30'
                                    }`}>
                                      {item.type === 'builder' ? (
                                        <svg className="h-8 w-8 sm:h-10 sm:w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
                                        </svg>
                                      ) : (
                                        <svg className="h-8 w-8 sm:h-10 sm:w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                                        </svg>
                                      )}
                                    </div>
                                  </div>

                                  {/* Content Section */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                                      <span className={`px-2.5 sm:px-3 py-1 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full shadow-lg ${
                                        item.type === 'builder' ? 'bg-amber-500' : 'bg-green-500'
                                      }`}>
                                        Featured {item.type}
                                      </span>
                                      {item.status && item.type === 'builder' && (
                                        <span className="px-2.5 sm:px-3 py-1 bg-white/95 backdrop-blur-sm text-gray-900 text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full shadow-lg border border-gray-200">
                                          {item.status}
                                        </span>
                                      )}
                                      <div className="flex items-center gap-1.5 text-yellow-400">
                                        <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-current" viewBox="0 0 20 20">
                                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                        </svg>
                                        <span className="text-white font-semibold text-xs sm:text-sm">{item.rating?.toFixed(1)}</span>
                                      </div>
                                    </div>

                                    <h2 className="text-white font-bold text-xl sm:text-2xl lg:text-3xl mb-1.5 sm:mb-2 tracking-tight line-clamp-1">{item.title}</h2>

                                    <p className="text-gray-200 text-xs sm:text-sm lg:text-base mb-2 sm:mb-3 max-w-2xl line-clamp-2">{item.description}</p>

                                    <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-white/90 text-xs sm:text-sm">
                                      <div className="flex items-center gap-1.5 sm:gap-2">
                                        <svg className={`h-4 w-4 sm:h-5 sm:w-5 ${item.type === 'builder' ? 'text-amber-400' : 'text-green-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span className="font-medium">{item.city}, {item.state}</span>
                                      </div>
                                      {item.projectCount && (
                                        <div className="flex items-center gap-1.5 sm:gap-2">
                                          <svg className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                          </svg>
                                          <span className="font-medium hidden sm:inline">{item.projectCount} Active Projects</span>
                                          <span className="font-medium sm:hidden">{item.projectCount} Projects</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>

                                  {/* CTA Button */}
                                  <div className="flex-shrink-0 hidden lg:block">
                                    <button className={`px-4 lg:px-6 py-2.5 lg:py-3 bg-white text-gray-900 text-sm font-semibold rounded-lg transition-all shadow-xl transform hover:scale-105 ${
                                      item.type === 'builder' ? 'hover:bg-amber-500' : 'hover:bg-green-500'
                                    } hover:text-white`}>
                                      View {item.type === 'builder' ? 'Builder' : 'Community'}
                                      <svg className="h-4 w-4 inline ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                      </svg>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      // Regular property cards
                      if (item.type === 'property') {
                        const isSaved = savedProperties.has(item.id);
                        const isInCompare = compareList.includes(item.id);
                        const currentImg = currentImageIndex[item.id] || 0;
                        const displayImage = item.images?.[currentImg] || item.imageUrl;

                        return (
                          <div
                            id={`property-${item.id}`}
                            key={item.id}
                            onClick={() => router.push(`/property/${item.id}`)}
                            className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100 dark:bg-zinc-800 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                          >
                            {/* Image Carousel */}
                            <div
                              className="h-full w-full"
                              onClick={(e) => item.images && item.images.length > 1 && nextImage(item, e)}
                            >
                              <img
                                src={displayImage}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                alt={item.title}
                              />
                            </div>

                            {/* Image Indicators */}
                            {item.images && item.images.length > 1 && (
                              <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-1">
                                {item.images.map((_, idx) => (
                                  <div
                                    key={idx}
                                    className={`h-1 w-6 rounded-full transition-all ${
                                      idx === currentImg ? 'bg-white' : 'bg-white/40'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}

                            {/* Top Left Badges */}
                            <div className="absolute top-3 left-3 flex flex-col gap-2">
                              {item.isNew && (
                                <div className="px-2 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider rounded shadow-sm">
                                  New
                                </div>
                              )}
                              {item.priceChange && item.priceChange < 0 && (
                                <div className="px-2 py-1 bg-green-500 text-white text-[10px] font-bold rounded shadow-sm flex items-center gap-1">
                                  ↓ ${Math.abs(item.priceChange / 1000).toFixed(0)}K
                                </div>
                              )}
                            </div>

                            {/* Quick Action Buttons - Show on hover */}
                            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <button
                                onClick={(e) => toggleSave(item.id, e)}
                                className={`p-2 backdrop-blur-md rounded-full transition ${
                                  isSaved
                                    ? 'bg-amber-500 text-white'
                                    : 'bg-black/20 text-white hover:bg-amber-500'
                                }`}
                                title={isSaved ? 'Saved' : 'Save'}
                              >
                                <svg className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                                </svg>
                              </button>
                              <button
                                onClick={(e) => handleShare(item, e)}
                                className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-amber-500 transition"
                                title="Share"
                              >
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
                                </svg>
                              </button>
                              <button
                                onClick={(e) => toggleCompare(item.id, e)}
                                className={`p-2 backdrop-blur-md rounded-full transition ${
                                  isInCompare
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-black/20 text-white hover:bg-blue-500'
                                }`}
                                title={isInCompare ? 'In Compare' : 'Add to Compare'}
                              >
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
                                </svg>
                              </button>
                            </div>

                            {/* Social Proof Badge */}
                            {item.viewCount && item.viewCount > 10 && (
                              <div className="absolute bottom-20 left-3 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-white text-[10px] font-medium">
                                👁️ {item.viewCount} views today
                              </div>
                            )}

                            {/* Content Overlay */}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12">
                              {item.price && (
                                <div className="flex items-baseline gap-2 mb-1">
                                  <p className="text-white font-bold text-xl tracking-tight">{formatPrice(item.price)}</p>
                                </div>
                              )}
                              <div className="flex items-center gap-2 text-white/90 text-xs font-medium mb-1">
                                {item.bedrooms && <span>{item.bedrooms} bds</span>}
                                {item.bedrooms && item.bathrooms && <span className="w-1 h-1 bg-white/50 rounded-full"></span>}
                                {item.bathrooms && <span>{item.bathrooms} ba</span>}
                                {(item.bedrooms || item.bathrooms) && item.squareFeet && <span className="w-1 h-1 bg-white/50 rounded-full"></span>}
                                {item.squareFeet && <span>{item.squareFeet.toLocaleString()} sqft</span>}
                              </div>
                              <p className="text-gray-300 text-xs mb-1 truncate">
                                {item.address}, {item.city}
                              </p>
                              {item.daysOnMarket && (
                                <p className="text-gray-400 text-[10px]">
                                  Listed {item.daysOnMarket} {item.daysOnMarket === 1 ? 'day' : 'days'} ago
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      } else if (item.type === 'builder' && !item.featured) {
                        return (
                          <div
                            key={item.id}
                            onClick={() => router.push(`/profile/profile/builder/${item.id}`)}
                            className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100 dark:bg-zinc-800 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                          >
                            <img
                              src={item.imageUrl}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              alt={item.title}
                            />
                            {/* Status Badge - Top Right */}
                            {item.status && (
                              <div className="absolute top-3 right-3 px-2.5 py-1.5 bg-white/95 backdrop-blur-sm text-gray-900 text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-lg border border-gray-200">
                                {item.status}
                              </div>
                            )}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12">
                              <div className="flex items-center gap-2 mb-2">
                                <div className="px-2 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider rounded">
                                  Builder
                                </div>
                              </div>
                              <h3 className="text-white font-semibold text-lg mb-1">{item.title}</h3>
                              <p className="text-gray-300 text-xs mb-1">{item.description}</p>
                              <div className="flex items-center gap-2 text-white/90 text-xs">
                                {item.rating && (
                                  <>
                                    <span>⭐ {item.rating.toFixed(1)}</span>
                                    <span>•</span>
                                  </>
                                )}
                                {item.projectCount && (
                                  <>
                                    <span>{item.projectCount} projects</span>
                                    <span>•</span>
                                  </>
                                )}
                                <span>{item.city}, {item.state}</span>
                              </div>
                            </div>
                          </div>
                        );
                      } else if (item.type === 'community' && !item.featured) {
                        return (
                          <div
                            key={item.id}
                            onClick={() => router.push(`/community/${item.id}`)}
                            className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100 dark:bg-zinc-800 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                          >
                            <img
                              src={item.imageUrl}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              alt={item.title}
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12">
                              <div className="flex items-center gap-2 mb-2">
                                <div className="px-2 py-1 bg-green-500 text-white text-[10px] font-bold uppercase tracking-wider rounded">
                                  Community
                                </div>
                              </div>
                              <h3 className="text-white font-semibold text-lg mb-1">{item.title}</h3>
                              <p className="text-gray-300 text-xs mb-1">{item.description}</p>
                              <div className="flex items-center gap-2 text-white/90 text-xs">
                                {item.rating && (
                                  <>
                                    <span>⭐ {item.rating.toFixed(1)}</span>
                                    <span>•</span>
                                  </>
                                )}
                                <span>{item.city}, {item.state}</span>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      return null;
                    })}
                  </div>

                  {/* Loading indicator */}
                  {loadingMore && (
                    <div className="py-8 flex justify-center">
                      <div className="flex items-center gap-3 text-gray-600">
                        <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-sm font-medium">Loading more...</span>
                      </div>
                    </div>
                  )}

                  {/* Observer target for infinite scroll */}
                  <div ref={observerTarget} className="h-4"></div>

                  {/* End of results */}
                  {!hasMore && (
                    <div className="py-8 text-center">
                      <p className="text-sm text-gray-500 dark:text-zinc-400">You've reached the end of the listings</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Map View (Right Side - Desktop Only) */}
          <div className={`${showMapOnMobile ? 'block' : 'hidden lg:block'} ${mapFullscreen ? 'w-full' : 'w-full lg:w-[40%] xl:w-[45%]'} h-full bg-gray-100 dark:bg-zinc-900 relative overflow-hidden border-l border-gray-200 dark:border-zinc-800 transition-all duration-300`}>
            {/* Google Map */}
            {isLoaded ? (
              <GoogleMap
                center={mapCenter}
                zoom={mapZoom}
                mapContainerStyle={{ width: '100%', height: '100%' }}
                options={{
                  zoomControl: true,
                  streetViewControl: false,
                  mapTypeControl: false,
                  fullscreenControl: false,
                }}
                onCenterChanged={() => {
                  // Handle center change if needed
                }}
              >
                {/* Property Markers */}
                {sortedProperties
                  .filter(item => item.type === 'property' && item.price)
                  .map((property) => {
                    const isSelected = selectedPropertyId === property.id;
                    const isPremium = property.price! > 3000000;

                    return (
                      <Marker
                        key={property.id}
                        position={{ lat: property.latitude, lng: property.longitude }}
                        onClick={() => {
                          setSelectedPropertyId(property.id);
                          const element = document.getElementById(`property-${property.id}`);
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          }
                        }}
                        icon={{
                          url: `data:image/svg+xml,${encodeURIComponent(`
                            <svg width="80" height="40" xmlns="http://www.w3.org/2000/svg">
                              <rect x="5" y="5" width="70" height="25" rx="6" fill="${
                                isSelected
                                  ? '#1f2937'
                                  : isPremium
                                  ? '#f59e0b'
                                  : '#ffffff'
                              }" stroke="${
                                isSelected
                                  ? '#1f2937'
                                  : isPremium
                                  ? '#d97706'
                                  : '#e5e7eb'
                              }" stroke-width="1"/>
                              <text x="40" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="bold" fill="${
                                isSelected || isPremium ? '#ffffff' : '#1f2937'
                              }" text-anchor="middle" dominant-baseline="middle">${property.price ? formatPriceShort(property.price) : 'N/A'}</text>
                              <polygon points="40,30 35,25 45,25" fill="${
                                isSelected
                                  ? '#1f2937'
                                  : isPremium
                                  ? '#f59e0b'
                                  : '#ffffff'
                              }" stroke="${
                                isSelected
                                  ? '#1f2937'
                                  : isPremium
                                  ? '#d97706'
                                  : '#e5e7eb'
                              }" stroke-width="1"/>
                            </svg>
                          `)}`,
                          scaledSize: new google.maps.Size(80, 40),
                          anchor: new google.maps.Point(40, 40),
                        }}
                      />
                    );
                  })}
              </GoogleMap>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                <p className="text-gray-500">Loading map...</p>
              </div>
            )}

            {/* Floating Controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                {/* Fullscreen Toggle */}
                <button
                  onClick={() => setMapFullscreen(!mapFullscreen)}
                  className={`bg-white/70 backdrop-blur-sm p-2 rounded-lg shadow-md border border-gray-200/50 hover:bg-white/90 text-gray-600 transition-all ${mapFullscreen ? 'bg-amber-500/90 backdrop-blur-sm text-white hover:bg-amber-600' : ''}`}
                  title={mapFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                >
                  {mapFullscreen ? (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                    </svg>
                  )}
                </button>
                <button className="bg-white/70 backdrop-blur-sm p-2 rounded-lg shadow-md border border-gray-200/50 hover:bg-white/90 text-gray-600 transition-all">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3" />
                  </svg>
                </button>
                <button className="bg-white/70 backdrop-blur-sm p-2 rounded-lg shadow-md border border-gray-200/50 hover:bg-white/90 text-gray-600 transition-all">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </button>
                <div className="flex flex-col bg-white/70 backdrop-blur-sm rounded-lg shadow-md border border-gray-200/50 divide-y divide-gray-100">
                  <button className="p-2 hover:bg-white/90 text-gray-600 transition-all">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                  <button className="p-2 hover:bg-white/90 text-gray-600 transition-all">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                </div>
              </div>
          </div>

          {/* Floating Map Toggle (Mobile Only) */}
          <div className="lg:hidden absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30">
            <button
              onClick={() => setShowMapOnMobile(!showMapOnMobile)}
              className="bg-gray-900 text-white px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 hover:bg-gray-800 transition active:scale-95"
            >
              <span className="text-sm font-medium">{showMapOnMobile ? 'List View' : 'Map View'}</span>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {showMapOnMobile ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end lg:items-center lg:justify-center">
          <div className="bg-white/95 backdrop-blur-xl w-full lg:max-w-2xl rounded-t-2xl lg:rounded-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-gray-200/50">
              <h2 className="text-lg font-bold text-gray-900">Filters</h2>
              <button onClick={() => setShowFilters(false)} className="p-2 text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Filter content (same as before) */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">Price Range</label>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice || ''}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value ? Number(e.target.value) : undefined })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice || ''}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : undefined })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex space-x-3">
              <button onClick={clearFilters} className="flex-1 px-4 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50">
                Clear All
              </button>
              <button onClick={applyFilters} className="flex-1 px-4 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg font-medium hover:from-amber-600 hover:to-amber-600">
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation - Hide in embedded mode */}
      {!isEmbedded && <MobileBottomNav user={user} />}

    </div>
  );
}
