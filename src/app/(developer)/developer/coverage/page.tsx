'use client';

import { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Search,
  Sun,
  CloudRain,
  X,
  ArrowRight,
  Plus,
  Minus,
  User,
  ChevronDown,
  Layers,
  Globe,
  Flame,
} from 'lucide-react';
import {
  coverageService,
  CommunityMarker,
} from '@/services/developer/coverage.service';

// Community with builders interface
interface CommunityWithBuilders extends CommunityMarker {
  statusType: 'active' | 'planning' | 'sold-out';
  buildersList: Array<{
    name: string;
    lots: string;
    color: string;
  }>;
}

// Google Maps dark mode style
const darkMapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#212121' }] },
  { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#212121' }] },
  {
    featureType: 'administrative',
    elementType: 'geometry',
    stylers: [{ color: '#757575' }],
  },
  {
    featureType: 'administrative.country',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#9e9e9e' }],
  },
  {
    featureType: 'administrative.land_parcel',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#bdbdbd' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#757575' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#181818' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#616161' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#1b1b1b' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.fill',
    stylers: [{ color: '#2c2c2c' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#8a8a8a' }],
  },
  {
    featureType: 'road.arterial',
    elementType: 'geometry',
    stylers: [{ color: '#373737' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#3c3c3c' }],
  },
  {
    featureType: 'road.highway.controlled_access',
    elementType: 'geometry',
    stylers: [{ color: '#4e4e4e' }],
  },
  {
    featureType: 'road.local',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#616161' }],
  },
  {
    featureType: 'transit',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#757575' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#000000' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#3d3d3d' }],
  },
];

export default function CoveragePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [communities, setCommunities] = useState<CommunityWithBuilders[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCommunity, setSelectedCommunity] = useState<CommunityWithBuilders | null>(null);
  const [expandedCommunities, setExpandedCommunities] = useState<Set<string>>(new Set());
  const [activeLayer, setActiveLayer] = useState<'satellite' | 'heatmap' | 'standard'>('standard');
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<Map<string, google.maps.Marker>>(new Map());
  const [mapLoaded, setMapLoaded] = useState(false);
  const [stats, setStats] = useState({
    total_communities: 0,
    total_builders: 0,
  });

  useEffect(() => {
    // Load Google Maps script
    const loadGoogleMaps = () => {
      if (typeof window !== 'undefined' && !window.google) {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${
          process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY_HERE'
        }`;
        script.async = true;
        script.defer = true;
        script.onload = () => setMapLoaded(true);
        document.head.appendChild(script);
      } else if (window.google) {
        setMapLoaded(true);
      }
    };

    loadGoogleMaps();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const communitiesData = await coverageService.getCommunities({
          include: 'builder_cards',
        });

        // Transform communities data
        const transformed: CommunityWithBuilders[] = communitiesData.slice(0, 50).map((community, idx) => {
          const buildersList = community.builder_cards?.map((builder, bIdx) => ({
            name: builder.name || 'Unknown Builder',
            lots: community.homes ? `${Math.floor(community.homes / (community.builder_cards?.length || 1))} Lots` : '--',
            color: ['#6366f1', '#3b82f6', '#a855f7', '#f97316', '#ef4444', '#06b6d4'][bIdx % 6],
          })) || [];

          // Determine status based on homes
          let statusType: 'active' | 'planning' | 'sold-out' = 'active';
          if (!community.homes || community.homes === 0) {
            statusType = 'planning';
          } else if (community.homes < 5) {
            statusType = 'sold-out';
          }

          return {
            ...community,
            statusType,
            buildersList,
          };
        });

        setCommunities(transformed);

        // Calculate stats
        const buildersSet = new Set(
          transformed.flatMap(c => c.buildersList.map(b => b.name))
        );

        setStats({
          total_communities: transformed.length,
          total_builders: buildersSet.size,
        });
      } catch (error) {
        console.error('Failed to fetch coverage data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Initialize map
  useEffect(() => {
    if (mapLoaded && mapRef.current && !googleMapRef.current && communities.length > 0) {
      // Calculate center based on all communities
      const validCommunities = communities.filter(c => c.latitude != null && c.longitude != null);
      const avgLat = validCommunities.reduce((sum, c) => sum + (c.latitude || 0), 0) / validCommunities.length;
      const avgLng = validCommunities.reduce((sum, c) => sum + (c.longitude || 0), 0) / validCommunities.length;

      const map = new google.maps.Map(mapRef.current, {
        center: { lat: avgLat, lng: avgLng },
        zoom: 6,
        styles: activeLayer === 'standard' ? darkMapStyle : undefined,
        mapTypeId: activeLayer === 'satellite' ? 'hybrid' : 'roadmap',
        disableDefaultUI: true,
        backgroundColor: '#0a0a0b',
        gestureHandling: 'greedy',
      });

      googleMapRef.current = map;

      // Add markers for each community
      communities.forEach((community) => {
        if (community.latitude && community.longitude) {
          const colors = getStatusColor(community.statusType);

          const marker = new google.maps.Marker({
            position: { lat: community.latitude, lng: community.longitude },
            map: map,
            title: community.name,
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: colors.stroke,
              fillOpacity: 0.9,
              strokeColor: '#000',
              strokeWeight: 2,
            },
          });

          // Get builder names
          const builderNames = community.buildersList.map(b => b.name).join(', ') || 'No Builders';
          const priceRange = community.price_range_min && community.price_range_max
            ? `$${(community.price_range_min / 1000).toFixed(0)}K - $${(community.price_range_max / 1000).toFixed(0)}K`
            : 'Price Not Available';

          const infoWindow = new google.maps.InfoWindow({
            content: `
              <div style="padding: 12px; background: #18181b; color: #fff; border-radius: 8px; min-width: 200px;">
                <div style="font-weight: 600; font-size: 13px; margin-bottom: 6px;">${community.name}</div>
                <div style="font-size: 11px; color: #a1a1aa; margin-bottom: 4px;">
                  <strong>Location:</strong> ${community.city || 'Unknown'}, ${community.state_province || ''}
                </div>
                <div style="font-size: 11px; color: #a1a1aa; margin-bottom: 4px;">
                  <strong>Status:</strong> ${getStatusLabel(community.statusType)}
                </div>
                <div style="font-size: 11px; color: #a1a1aa; margin-bottom: 4px;">
                  <strong>Builders:</strong> ${builderNames}
                </div>
                <div style="font-size: 11px; color: #a1a1aa; margin-bottom: 4px;">
                  <strong>Homes:</strong> ${community.homes || 0}
                </div>
                <div style="font-size: 11px; color: #a1a1aa;">
                  <strong>Price Range:</strong> ${priceRange}
                </div>
              </div>
            `,
          });

          marker.addListener('click', () => {
            setSelectedCommunity(
              selectedCommunity?.community_id === community.community_id ? null : community
            );
            infoWindow.open(map, marker);
          });

          // Store marker reference
          markersRef.current.set(community.community_id, marker);
        }
      });
    }
  }, [mapLoaded, communities]);

  // Update map style when layer changes
  useEffect(() => {
    if (googleMapRef.current) {
      if (activeLayer === 'satellite') {
        googleMapRef.current.setMapTypeId('hybrid');
      } else if (activeLayer === 'heatmap') {
        googleMapRef.current.setMapTypeId('roadmap');
        googleMapRef.current.setOptions({ styles: darkMapStyle });
      } else {
        googleMapRef.current.setMapTypeId('roadmap');
        googleMapRef.current.setOptions({ styles: darkMapStyle });
      }
    }
  }, [activeLayer]);

  const handleZoomIn = () => {
    if (googleMapRef.current) {
      const currentZoom = googleMapRef.current.getZoom() || 6;
      googleMapRef.current.setZoom(currentZoom + 1);
    }
  };

  const handleZoomOut = () => {
    if (googleMapRef.current) {
      const currentZoom = googleMapRef.current.getZoom() || 6;
      googleMapRef.current.setZoom(currentZoom - 1);
    }
  };

  // Filter communities by search query
  const filteredCommunities = communities.filter(
    (community) =>
      community.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.city?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      community.state_province?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleCommunityExpanded = (communityId: string) => {
    const newExpanded = new Set(expandedCommunities);
    if (newExpanded.has(communityId)) {
      newExpanded.delete(communityId);
    } else {
      newExpanded.add(communityId);
    }
    setExpandedCommunities(newExpanded);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', stroke: '#10b981' };
      case 'planning':
        return { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', stroke: '#f59e0b' };
      case 'sold-out':
        return { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20', stroke: '#3b82f6' };
      default:
        return { bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/20', stroke: '#71717a' };
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <MapPin className="w-4 h-4" />;
      case 'planning':
        return <Sun className="w-4 h-4" />;
      case 'sold-out':
        return <CloudRain className="w-4 h-4" />;
      default:
        return <MapPin className="w-4 h-4" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'planning':
        return 'Planning';
      case 'sold-out':
        return 'Sold Out';
      default:
        return 'Unknown';
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-[#050505]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400 mx-auto mb-4"></div>
          <p className="text-sm text-gray-400">Loading coverage data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex overflow-hidden">
      {/* Sidebar: Communities & Builders List */}
      <aside className="w-[400px] flex flex-col bg-[#09090b] border-r border-gray-800/60 z-40 shrink-0">
        {/* Header */}
        <div className="h-14 flex items-center justify-between px-5 border-b border-gray-800/60 shrink-0">
          <h2 className="text-[13px] font-medium text-gray-100 tracking-tight">
            Communities Directory
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-gray-500 bg-gray-900 px-2 py-1 rounded border border-gray-800">
              USA - West
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="px-4 py-3 border-b border-gray-800/40 shrink-0">
          <div className="relative group">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
            <input
              type="text"
              placeholder="Filter by State, City or Builder..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900/50 border border-gray-800 text-xs text-gray-200 rounded-md py-2.5 pl-9 pr-3 placeholder-gray-600 focus:outline-none focus:border-gray-700 focus:ring-1 focus:ring-gray-700 transition-all font-medium"
            />
          </div>
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-5 py-3 flex items-center justify-between shrink-0">
            <span className="text-[11px] text-gray-500 font-medium">
              {filteredCommunities.length} Active Communities
            </span>
            <button className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors">
              Group by State
            </button>
          </div>

          {/* Communities List */}
          {filteredCommunities.map((community, idx) => {
            const colors = getStatusColor(community.statusType);
            const isExpanded = expandedCommunities.has(community.community_id);
            const isSelected = selectedCommunity?.community_id === community.community_id;

            return (
              <div
                key={community.community_id}
                className={`group border-b border-gray-800/40 hover:bg-gray-900/30 transition-colors cursor-pointer relative ${
                  isSelected ? 'bg-gray-900/30' : ''
                }`}
              >
                <div
                  className={`absolute left-0 top-0 bottom-0 w-[2px] ${colors.bg.replace('/10', '')} opacity-0 group-hover:opacity-100 transition-opacity ${
                    isSelected ? 'opacity-100' : ''
                  }`}
                ></div>

                {/* Community Header */}
                <div
                  className="p-4 pb-2 flex flex-col gap-1"
                  onClick={() => {
                    setSelectedCommunity(
                      selectedCommunity?.community_id === community.community_id ? null : community
                    );
                    toggleCommunityExpanded(community.community_id);
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-3 items-center">
                      <div
                        className={`w-8 h-8 rounded ${colors.bg} border ${colors.border} flex items-center justify-center ${colors.text}`}
                      >
                        {getStatusIcon(community.statusType)}
                      </div>
                      <div>
                        <h3 className="text-[13px] font-semibold text-gray-100">
                          {community.name}
                        </h3>
                        <p className="text-[11px] text-gray-500 font-medium">
                          {community.city}, {community.state_province}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-mono ${colors.bg} ${colors.text} border ${colors.border} px-1.5 py-0.5 rounded`}
                      >
                        {getStatusLabel(community.statusType)}
                      </span>
                      {community.buildersList.length > 0 && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-gray-500 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </div>
                  </div>
                </div>

                {/* Builder List - Collapsible */}
                {community.buildersList.length > 0 && isExpanded && (
                  <div className="px-4 pb-2">
                    <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider mb-2 pl-11">
                      Authorized Builders
                    </p>
                    <div className="pl-11 flex flex-col gap-2">
                      {community.buildersList.map((builder, bIdx) => (
                        <div
                          key={bIdx}
                          className="flex items-center justify-between group/builder p-2 rounded-md border border-gray-800 bg-gray-900/40 hover:border-gray-700 transition-all"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: builder.color }}
                            ></span>
                            <span className="text-xs text-gray-300 font-medium">
                              {builder.name}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-600 font-mono">
                            {builder.lots}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom User */}
        <div className="p-3 bg-gray-900/50 border-t border-gray-800/60 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-gray-400" />
            </div>
            <div>
              <div className="text-[11px] font-medium text-gray-200">Admin View</div>
              <div className="text-[10px] text-gray-500">National Region</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Map Canvas */}
      <main className="flex-1 relative bg-[#050505] overflow-hidden flex flex-col">
        {/* Top Overlay info */}
        <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none p-6">
          <div className="flex items-start justify-between">
            <div className="bg-[#09090b]/90 backdrop-blur-xl px-4 py-3 rounded-xl border border-gray-800/50 pointer-events-auto flex flex-col gap-1 shadow-2xl">
              <h1 className="text-sm font-semibold text-gray-100 flex items-center gap-2">
                National Overview
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              </h1>
              <div className="flex items-center gap-3 text-[11px] text-gray-500">
                <span>{stats.total_communities} Communities Selected</span>
                <span className="w-1 h-1 rounded-full bg-gray-700"></span>
                <span>{stats.total_builders} Active Builders</span>
              </div>
            </div>
          </div>
        </div>

        {/* Google Map Container */}
        <div ref={mapRef} className="relative w-full h-full bg-[#0a0a0b]" />

        {/* Details Floating Panel */}
        {selectedCommunity && (
          <div className="absolute bottom-6 right-6 z-20 w-80 bg-[#09090b]/90 backdrop-blur-xl border border-gray-800/50 rounded-xl p-0 shadow-2xl pointer-events-auto">
            <div className="px-4 py-3 border-b border-gray-800/50 flex justify-between items-center bg-gray-900/30">
              <span className="text-[11px] font-medium text-gray-300">Selection Details</span>
              <button
                className="text-gray-500 hover:text-white transition-colors"
                onClick={() => setSelectedCommunity(null)}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-sm font-semibold text-white">{selectedCommunity.name}</h4>
                  <p className="text-[11px] text-gray-500">
                    {selectedCommunity.city}, {selectedCommunity.state_province}
                  </p>
                </div>
                <div className="text-right">
                  <div className={`text-xs font-mono ${getStatusColor(selectedCommunity.statusType).text}`}>
                    {getStatusLabel(selectedCommunity.statusType)}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] uppercase text-gray-600 font-medium tracking-wider">
                  Builder Allocation
                </p>
                {selectedCommunity.buildersList.map((builder, bIdx) => {
                  const percentage = Math.floor(100 / selectedCommunity.buildersList.length);
                  return (
                    <div key={bIdx}>
                      <div className="flex justify-between items-center text-xs mt-2">
                        <span className="text-gray-300">{builder.name}</span>
                        <span className="font-mono text-gray-500">{percentage}%</span>
                      </div>
                      <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full"
                          style={{
                            backgroundColor: builder.color,
                            width: `${percentage}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="px-4 py-2.5 border-t border-gray-800/50 hover:bg-gray-800/50 transition-colors cursor-pointer flex items-center justify-between text-xs font-medium text-gray-400">
              <span>View Community Map</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>
        )}

        {/* Right Controls */}
        <div className="absolute bottom-6 left-6 flex flex-col gap-2 z-20">
          {/* Layer Toggle */}
          <div className="bg-[#09090b]/90 backdrop-blur-xl border border-gray-800/60 rounded-xl p-1 flex flex-col shadow-2xl">
            <button
              onClick={() => setActiveLayer('standard')}
              className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
                activeLayer === 'standard'
                  ? 'bg-gray-800 text-gray-100'
                  : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800/50'
              }`}
              title="Layers"
            >
              <Layers className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveLayer('satellite')}
              className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
                activeLayer === 'satellite'
                  ? 'bg-gray-800 text-gray-100 shadow-sm'
                  : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800/50'
              }`}
              title="Satellite"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveLayer('heatmap')}
              className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${
                activeLayer === 'heatmap'
                  ? 'bg-gray-800 text-gray-100'
                  : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800/50'
              }`}
              title="Heatmap"
            >
              <Flame className="w-4 h-4" />
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="bg-[#09090b]/90 backdrop-blur-xl border border-gray-800/60 rounded-xl p-1 flex flex-col shadow-2xl">
            <button
              onClick={handleZoomIn}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-100 hover:bg-gray-800/50 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
            <div className="h-px w-full bg-gray-800 my-0.5"></div>
            <button
              onClick={handleZoomOut}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-100 hover:bg-gray-800/50 rounded-lg transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="absolute top-24 right-6 z-20">
          <div className="bg-[#09090b]/90 backdrop-blur-xl border border-gray-800/60 rounded-xl px-3 py-2 shadow-2xl">
            <div className="flex items-center gap-4 text-[10px] font-medium text-gray-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Active
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                Planning
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Sold Out
              </div>
              <div className="h-3 w-px bg-gray-700"></div>
              <span className="text-gray-500">{communities.length} markers</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
