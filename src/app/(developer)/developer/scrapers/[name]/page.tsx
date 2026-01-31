'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MapPin,
  Building2,
  Search,
  ExternalLink,
  Filter,
  Download,
  Calendar,
  Bed,
  Bath,
  Square,
  Car,
  Clock,
  Play,
  AlertCircle,
  CheckCircle2,
  XCircle,
  TrendingUp,
  FileText,
  Database,
  RotateCcw,
  FileWarning,
  User,
  Webhook,
  Link,
  CalendarDays,
  Code2,
  Zap,
  ShieldCheck,
  Monitor,
  Settings2,
  RefreshCw,
  Save,
  Percent,
  Gem,
  Ruler,
  LayoutGrid,
  List,
  Tag,
  Home,
  BedDouble,
  CarFront,
  CalendarClock,
} from 'lucide-react';
import {
  HierarchyTree,
  SyncModal,
  CommunityHeader,
  CommunityTabs,
  LotsGrid,
  type CommunityTabType,
} from '@/components/scrapers/builder';
import { mockLots } from '@/components/scrapers/builder/mockData';
import { createBuilderScraperService } from '@/services/developer/builder-scraper.service';

export default function ScraperDetailPage() {
  const params = useParams();
  const router = useRouter();
  const scraperName = params.name as string;
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCommunity, setSelectedCommunity] = useState('Bridgeland');
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedStates, setExpandedStates] = useState<{ [key: string]: boolean }>({
    Texas: true,
  });
  const [expandedCities, setExpandedCities] = useState<{ [key: string]: boolean }>({
    Houston: true,
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [currentSyncRunId, setCurrentSyncRunId] = useState<string | null>(null);
  const [syncType, setSyncType] = useState<'all' | 'state' | 'city' | 'community'>('all');
  const [syncTarget, setSyncTarget] = useState<string>('');
  const [communityTab, setCommunityTab] = useState<CommunityTabType>('lots');
  const [selectedCommunityData, setSelectedCommunityData] = useState<{
    name: string;
    city: string;
    state: string;
    url?: string;
  } | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Create builder-specific scraper service
  const scraperService = useMemo(() => createBuilderScraperService(scraperName), [scraperName]);

  const formatScraperName = (name: string) => {
    return name
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const toggleState = (state: string) => {
    setExpandedStates((prev) => ({ ...prev, [state]: !prev[state] }));
  };

  const toggleCity = (city: string) => {
    setExpandedCities((prev) => ({ ...prev, [city]: !prev[city] }));
  };

  const handleSyncAll = async () => {
    try {
      const response = await scraperService.syncAll();
      setCurrentSyncRunId(response.run_id);
      setSyncType('all');
      setSyncTarget('All Communities');
      setSyncModalOpen(true);
    } catch (error) {
      console.error('Failed to start sync:', error);
    }
  };

  const handleSyncState = async (stateSlug: string) => {
    try {
      const response = await scraperService.syncState(stateSlug);
      setCurrentSyncRunId(response.run_id);
      setSyncType('state');
      setSyncTarget(stateSlug);
      setSyncModalOpen(true);
      console.log(`Started sync for ${response.total_communities} communities in ${stateSlug}`);
    } catch (error) {
      console.error('Failed to start state sync:', error);
    }
  };

  const handleSyncCity = async (stateSlug: string, cityName: string) => {
    try {
      const response = await scraperService.syncCity(stateSlug, cityName);
      setCurrentSyncRunId(response.run_id);
      setSyncType('city');
      setSyncTarget(cityName);
      setSyncModalOpen(true);
      console.log(`Started sync for ${response.total_communities} communities in ${cityName}`);
    } catch (error) {
      console.error('Failed to start city sync:', error);
    }
  };

  const handleSelectCommunity = (community: { name: string; url: string; state: string; city: string }) => {
    setSelectedCommunity(community.name);
    setSelectedCommunityData({
      name: community.name,
      city: community.city,
      state: community.state,
      url: community.url,
    });
  };

  const hierarchyData = {
    Texas: {
      communities: {
        Houston: ["Bridgeland", "Grand Mission", "Woodson's Reserve", "Elyson", "Jordan Ranch", "Tavola"],
        Austin: ["Travisso", "Sweetwater", "Rough Hollow", "Bryson", "Edgewater", "Reserve at Lake Travis"],
        "San Antonio": ["Stone Oak", "Alamo Ranch", "Cibolo Canyons", "Kinder Ranch", "The Preserve", "Bulverde Creek"],
        Dallas: ["Trinity Falls", "Lexington Country", "Ventana", "Light Farms", "Castle Hills"],
        "Fort Worth": ["Walsh", "Westland Oaks", "Parkview", "Lakeside Ranch", "Bluffview"],
      },
    },
    Florida: {
      communities: {
        Tampa: ["FishHawk Ranch", "Watergrass", "Wiregrass", "Epperson", "Magnolia Park"],
        Orlando: ["Lake Nona", "Winter Garden Village", "Avalon Park", "Laureate Park", "Solara Resort"],
        Jacksonville: ["Nocatee", "Julington Lakes", "Bartram Park", "Palencia", "RiverTown"],
        Miami: ["Doral", "Weston", "Aventura Lakes", "Kendall Breeze", "Parkland Bay"],
      },
    },
    Georgia: {
      communities: {
        Atlanta: ["Sterling on the Lake", "Traditions of Braselton", "Suwanee Station", "Orchard Hills", "Seven Hills"],
        Savannah: ["The Landings", "Pooler Commons", "Southbridge", "Bonterra", "Oak Ridge"],
        Augusta: ["Evans Crossing", "Columbia Pointe", "Riverside Estates", "Summerville", "River North"],
      },
    },
    Arizona: {
      communities: {
        Phoenix: ["Verrado", "Eastmark", "Cadence", "Victory at Verrado", "Weston"],
        Tucson: ["Rancho Sahuarita", "Dove Mountain", "Gladden Farms", "Continental Reserve", "Marana"],
        Scottsdale: ["DC Ranch", "Desert Ridge", "Silverleaf", "McDowell Mountain Ranch", "Troon North"],
      },
    },
    California: {
      communities: {
        "San Diego": ["Del Sur", "4S Ranch", "Harmony Grove Village", "Civita", "Pacific Highlands Ranch"],
        Sacramento: ["River Islands", "The Cannery", "Natomas Field", "Westlake", "Folsom Ranch"],
        "Inland Empire": ["Eastvale", "Menifee Lakes", "Summerwind", "Audie Murphy Ranch", "Spencer's Crossing"],
      },
    },
    Nevada: {
      communities: {
        "Las Vegas": ["Cadence", "Inspirada", "Mountain's Edge", "Summerlin", "Providence"],
        Reno: ["Somersett", "South Meadows", "Damonte Ranch", "Caughlin Ranch", "Legends at Sparks Marina"],
      },
    },
  };

  const stats = {
    total: 342,
    inventory: 128,
    plans: 187,
    lots: 27,
  };

  const inventoryData = [
    // Inventory Homes
    {
      id: 1,
      type: 'Inventory',
      address: '14821 Daylily Drive',
      community: 'Cypress, TX 77429 • Bridgeland 50\'',
      beds: '4',
      baths: '3.5',
      sqft: 2840,
      garage: '3',
      price: 642900,
      status: 'Move-In Ready',
      moveInDate: 'Dec 2023',
      image: 'https://images.unsplash.com/photo-1600596542815-e32870110009?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829103',
      lot: 'Lot 14, Block 3',
      incentives: '$12,000 towards closing costs when using preferred lender. Special 4.99% rate lock available.',
      upgrades: ['Extended Patio', 'Smart Home Pkg', 'Hardwood Floors'],
    },
    {
      id: 2,
      type: 'Inventory',
      address: '24103 Woodland Heights Dr',
      community: 'Houston, TX 77494 • Grand Mission',
      beds: '5',
      baths: '4',
      sqft: 4120,
      garage: '3',
      price: 725000,
      status: 'Available',
      moveInDate: 'Jan 2024',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829104',
      lot: 'Lot 22, Block 7',
      incentives: '$15,000 towards closing costs. Rate buydown available.',
      upgrades: ['Gourmet Kitchen', 'Study', 'Game Room'],
    },
    {
      id: 3,
      type: 'Inventory',
      address: '8927 Meadow Vista Ct',
      community: 'Katy, TX 77493 • Elyson',
      beds: '3',
      baths: '2.5',
      sqft: 2450,
      garage: '2',
      price: 445000,
      status: 'Available',
      moveInDate: 'Mar 2024',
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829105',
      lot: 'Lot 5, Block 2',
      incentives: '$8,000 Design Center credit.',
      upgrades: ['Corner Lot', 'Bay Window'],
    },
    {
      id: 4,
      type: 'Inventory',
      address: '15632 Heritage Oak Blvd',
      community: 'Cypress, TX 77433 • Jordan Ranch',
      beds: '4',
      baths: '3',
      sqft: 3650,
      garage: '3',
      price: 615000,
      status: 'Reserved',
      moveInDate: 'Feb 2024',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829106',
      lot: 'Lot 18, Block 5',
      incentives: '$10,000 towards closing costs or upgrades.',
      upgrades: ['Media Room', 'Crown Molding', 'Covered Patio'],
    },
    {
      id: 5,
      type: 'Inventory',
      address: '7419 Sunset Ridge Way',
      community: 'Houston, TX 77494 • Grand Mission',
      beds: '5',
      baths: '4.5',
      sqft: 4580,
      garage: '3',
      price: 825000,
      status: 'Available',
      moveInDate: 'Apr 2024',
      image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829107',
      lot: 'Lot 3, Block 1',
      incentives: '$20,000 Design Center credit. Premium lot with lake view.',
      upgrades: ['Lake View', 'Wine Cellar', 'Chef\'s Kitchen', 'Smart Home'],
    },
    {
      id: 6,
      type: 'Inventory',
      address: '12845 Crystal Creek Ln',
      community: 'Katy, TX 77493 • Elyson',
      beds: '3',
      baths: '2',
      sqft: 2180,
      garage: '2',
      price: 398000,
      status: 'Available',
      moveInDate: 'Jan 2024',
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829108',
      lot: 'Lot 12, Block 4',
      incentives: '$5,000 towards rate buydown.',
      upgrades: ['Upgraded Cabinets', 'Tile Backsplash'],
    },
    {
      id: 7,
      type: 'Inventory',
      address: '31205 Willow Bend Trail',
      community: 'Richmond, TX 77407 • Tavola',
      beds: '4',
      baths: '3.5',
      sqft: 3890,
      garage: '3',
      price: 685000,
      status: 'Available',
      moveInDate: 'Mar 2024',
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829109',
      lot: 'Lot 8, Block 9',
      incentives: '$13,000 towards closing costs when using preferred lender.',
      upgrades: ['Outdoor Kitchen', 'Study', 'Extended Primary'],
    },
    {
      id: 8,
      type: 'Inventory',
      address: '9876 Silver Maple Dr',
      community: 'Cypress, TX 77429 • Bridgeland 60\'',
      beds: '6',
      baths: '5',
      sqft: 5240,
      garage: '4',
      price: 975000,
      status: 'Available',
      moveInDate: 'May 2024',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829110',
      lot: 'Lot 1, Block 12',
      incentives: '$25,000 Design Center credit. Luxury upgrades included.',
      upgrades: ['Pool & Spa', 'Casita', 'Home Theater', 'Summer Kitchen', 'Wine Room'],
    },
    {
      id: 9,
      type: 'Inventory',
      address: '4521 Garden Valley Rd',
      community: 'Katy, TX 77493 • Elyson',
      beds: '3',
      baths: '2.5',
      sqft: 2620,
      garage: '2',
      price: 465000,
      status: 'Reserved',
      moveInDate: 'Feb 2024',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829111',
      lot: 'Lot 19, Block 6',
      incentives: '$7,500 towards closing costs.',
      upgrades: ['Flex Room', 'Granite Countertops'],
    },
    {
      id: 10,
      type: 'Inventory',
      address: '18903 Lakeside Estates Dr',
      community: 'Houston, TX 77494 • Grand Mission',
      beds: '5',
      baths: '4',
      sqft: 4350,
      garage: '3',
      price: 795000,
      status: 'Available',
      moveInDate: 'Apr 2024',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829112',
      lot: 'Lot 7, Block 15',
      incentives: '$18,000 towards closing costs or upgrades. Waterfront premium lot.',
      upgrades: ['Waterfront Lot', 'Extended Covered Patio', 'Gourmet Kitchen', 'Game Room'],
    },
    {
      id: 11,
      type: 'Inventory',
      address: '6734 Parkview Summit Ln',
      community: 'Cypress, TX 77433 • Jordan Ranch',
      beds: '4',
      baths: '3',
      sqft: 3420,
      garage: '2',
      price: 575000,
      status: 'Available',
      moveInDate: 'Mar 2024',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829113',
      lot: 'Lot 25, Block 8',
      incentives: '$9,000 towards closing costs.',
      upgrades: ['Study', 'Extended Primary Suite', 'Tile Flooring'],
    },
    {
      id: 12,
      type: 'Inventory',
      address: '22187 Autumn Ridge Way',
      community: 'Richmond, TX 77407 • Tavola',
      beds: '4',
      baths: '3.5',
      sqft: 3725,
      garage: '3',
      price: 645000,
      status: 'Available',
      moveInDate: 'Feb 2024',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      mls: '829114',
      lot: 'Lot 11, Block 10',
      incentives: '$11,000 towards closing costs when using preferred lender.',
      upgrades: ['Conservatory', 'Upgraded Flooring', 'Smart Home Pkg'],
    },

    // Floor Plans
    {
      id: 101,
      type: 'Plan',
      name: 'The Valencia',
      beds: '5',
      baths: '4',
      sqft: 3850,
      garage: '3',
      priceFrom: 625000,
      status: 'Build Ready',
    },
    {
      id: 102,
      type: 'Plan',
      name: 'The Ashford',
      beds: '4',
      baths: '3.5',
      sqft: 3280,
      garage: '3',
      priceFrom: 545000,
      status: 'Build Ready',
    },
    {
      id: 103,
      type: 'Plan',
      name: 'The Westbrook',
      beds: '3',
      baths: '2.5',
      sqft: 2450,
      garage: '2',
      priceFrom: 425000,
      status: 'Build Ready',
    },
    {
      id: 104,
      type: 'Plan',
      name: 'The Madison',
      beds: '5',
      baths: '4.5',
      sqft: 4120,
      garage: '3',
      priceFrom: 695000,
      status: 'Build Ready',
    },
    {
      id: 105,
      type: 'Plan',
      name: 'The Savannah',
      beds: '4',
      baths: '3',
      sqft: 3150,
      garage: '2',
      priceFrom: 515000,
      status: 'Build Ready',
    },
    {
      id: 106,
      type: 'Plan',
      name: 'The Charleston',
      beds: '6',
      baths: '5',
      sqft: 4890,
      garage: '3',
      priceFrom: 825000,
      status: 'Build Ready',
    },
    {
      id: 107,
      type: 'Plan',
      name: 'The Cambridge',
      beds: '3',
      baths: '2',
      sqft: 2180,
      garage: '2',
      priceFrom: 385000,
      status: 'Build Ready',
    },
    {
      id: 108,
      type: 'Plan',
      name: 'The Monterey',
      beds: '4',
      baths: '3.5',
      sqft: 3620,
      garage: '3',
      priceFrom: 595000,
      status: 'Build Ready',
    },
    {
      id: 109,
      type: 'Plan',
      name: 'The Lancaster',
      beds: '5',
      baths: '4',
      sqft: 3950,
      garage: '3',
      priceFrom: 655000,
      status: 'Build Ready',
    },
    {
      id: 110,
      type: 'Plan',
      name: 'The Wellington',
      beds: '4',
      baths: '3',
      sqft: 3380,
      garage: '2',
      priceFrom: 535000,
      status: 'Build Ready',
    },
    {
      id: 111,
      type: 'Plan',
      name: 'The Kensington',
      beds: '5',
      baths: '4.5',
      sqft: 4240,
      garage: '3',
      priceFrom: 715000,
      status: 'Build Ready',
    },
    {
      id: 112,
      type: 'Plan',
      name: 'The Bordeaux',
      beds: '3',
      baths: '2.5',
      sqft: 2580,
      garage: '2',
      priceFrom: 445000,
      status: 'Build Ready',
    },
    {
      id: 113,
      type: 'Plan',
      name: 'The Newport',
      beds: '6',
      baths: '5',
      sqft: 5120,
      garage: '4',
      priceFrom: 895000,
      status: 'Build Ready',
    },
    {
      id: 114,
      type: 'Plan',
      name: 'The Richmond',
      beds: '4',
      baths: '3.5',
      sqft: 3490,
      garage: '3',
      priceFrom: 565000,
      status: 'Build Ready',
    },
    {
      id: 115,
      type: 'Plan',
      name: 'The Vanderbilt',
      beds: '5',
      baths: '4',
      sqft: 4050,
      garage: '3',
      priceFrom: 675000,
      status: 'Build Ready',
    },
    {
      id: 116,
      type: 'Plan',
      name: 'The Preston',
      beds: '3',
      baths: '2',
      sqft: 2320,
      garage: '2',
      priceFrom: 405000,
      status: 'Build Ready',
    },
    {
      id: 117,
      type: 'Plan',
      name: 'The Thornhill',
      beds: '4',
      baths: '3',
      sqft: 3220,
      garage: '2',
      priceFrom: 525000,
      status: 'Build Ready',
    },
    {
      id: 118,
      type: 'Plan',
      name: 'The Bellaire',
      beds: '5',
      baths: '4.5',
      sqft: 4380,
      garage: '3',
      priceFrom: 735000,
      status: 'Build Ready',
    },
    {
      id: 119,
      type: 'Plan',
      name: 'The Grandview',
      beds: '4',
      baths: '3.5',
      sqft: 3580,
      garage: '3',
      priceFrom: 585000,
      status: 'Build Ready',
    },
    {
      id: 120,
      type: 'Plan',
      name: 'The Catalina',
      beds: '6',
      baths: '5',
      sqft: 4950,
      garage: '3',
      priceFrom: 845000,
      status: 'Build Ready',
    },
  ];

  const runHistoryData = [
    {
      id: 'run_8293',
      status: 'running',
      version: 'v2.4.1 (main)',
      trigger: 'API Trigger',
      triggerIcon: 'webhook',
      duration: '48s...',
      itemsFound: 12,
      itemsChange: null,
      finished: '-',
      error: null,
    },
    {
      id: 'run_8292',
      status: 'success',
      version: 'v2.4.0 (main)',
      trigger: 'Schedule',
      triggerIcon: 'clock',
      duration: '4m 12s',
      itemsFound: 1204,
      itemsChange: '+12',
      finished: '14 mins ago',
      error: null,
    },
    {
      id: 'run_8291',
      status: 'success',
      version: 'v2.4.0 (main)',
      trigger: 'Schedule',
      triggerIcon: 'clock',
      duration: '3m 58s',
      itemsFound: 1192,
      itemsChange: '0',
      finished: '12h ago',
      error: null,
    },
    {
      id: 'run_8290',
      status: 'failed',
      version: 'v2.4.0 (main)',
      trigger: 'Manual',
      triggerIcon: 'user',
      duration: '1m 02s',
      itemsFound: null,
      itemsChange: null,
      finished: '14h ago',
      error: 'TimeoutError: 504 Gateway...',
    },
    {
      id: 'run_8289',
      status: 'success',
      version: 'v2.3.9',
      trigger: 'Schedule',
      triggerIcon: 'clock',
      duration: '4m 05s',
      itemsFound: 1192,
      itemsChange: '-2',
      finished: '1d ago',
      error: null,
    },
    {
      id: 'run_8288',
      status: 'success',
      version: 'v2.3.9',
      trigger: 'Schedule',
      triggerIcon: 'clock',
      duration: '4m 10s',
      itemsFound: 1194,
      itemsChange: '+5',
      finished: '1d 12h ago',
      error: null,
    },
  ];

  const filteredInventory =
    activeFilter === 'all'
      ? inventoryData
      : inventoryData.filter((item) => item.type.toLowerCase() === activeFilter);

  return (
    <div className="h-full flex flex-col overflow-hidden bg-black">
      <div className="h-20 px-8 flex items-center justify-between border-b border-zinc-800/50 bg-black/50 backdrop-blur-md flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/developer/scrapers')}
            className="p-2 rounded hover:bg-zinc-800/50 text-zinc-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2 text-sm">
            <button
              onClick={() => router.push('/developer/scrapers')}
              className="text-zinc-500 hover:text-white transition-colors"
            >
              Web Scrapers
            </button>
            <ChevronRight className="w-3 h-3 text-zinc-600" />
            <span className="text-zinc-100 font-medium">{formatScraperName(scraperName)}</span>
            <ChevronRight className="w-3 h-3 text-zinc-600" />
            <span className="text-zinc-500 capitalize">{activeTab.replace('-', ' ')}</span>
          </div>
        </div>
      </div>

      <div className="h-14 px-8 flex items-center gap-6 border-b border-zinc-800/50 bg-zinc-950/30 flex-shrink-0">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'data-explorer', label: 'Data Explorer' },
          { id: 'run-history', label: 'Run History' },
          { id: 'configuration', label: 'Configuration' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-sm font-medium px-1 pb-0.5 border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'text-zinc-100 border-brand-400'
                : 'text-zinc-500 border-transparent hover:text-zinc-300 hover:border-zinc-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {activeTab === 'overview' ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#050505]">
            {/* Top Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Metric 1 */}
              <div className="p-4 bg-[#0a0a0c] border border-zinc-800 rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                      <Database className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-medium text-zinc-400">Total Records</span>
                  </div>
                  <span className="text-[10px] text-emerald-500 font-medium bg-emerald-950/30 px-1.5 py-0.5 rounded border border-emerald-900/50">+12%</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-white tracking-tight">12,402</span>
                  <span className="text-xs text-zinc-500 font-mono">homes</span>
                </div>
              </div>

              {/* Metric 2 */}
              <div className="p-4 bg-[#0a0a0c] border border-zinc-800 rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                      <TrendingUp className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-medium text-zinc-400">Success Rate</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-white tracking-tight">99.8%</span>
                  <span className="text-xs text-zinc-500 font-mono">last 30d</span>
                </div>
                <div className="w-full h-1 bg-zinc-800 mt-3 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: '99.8%' }}></div>
                </div>
              </div>

              {/* Metric 3 */}
              <div className="p-4 bg-[#0a0a0c] border border-zinc-800 rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                      <Clock className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-medium text-zinc-400">Avg Duration</span>
                  </div>
                  <span className="text-[10px] text-brand-500 font-medium bg-brand-950/30 px-1.5 py-0.5 rounded border border-brand-900/50">~40m</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-white tracking-tight">40m</span>
                  <span className="text-xs text-zinc-500 font-mono">per run</span>
                </div>
              </div>

              {/* Metric 4 */}
              <div className="p-4 bg-[#0a0a0c] border border-zinc-800 rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                      <RefreshCw className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs font-medium text-zinc-400">Last Sync</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] text-emerald-500 uppercase font-medium">Active</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold text-white tracking-tight">24m</span>
                  <span className="text-xs text-zinc-500 font-mono">ago</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Chart Area */}
              <div className="lg:col-span-2 p-6 bg-[#0a0a0c] border border-zinc-800 rounded-lg">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-sm font-medium text-zinc-200">Volume</h3>
                    <p className="text-xs text-zinc-500">Homes scraped over the last 14 days</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
                      <Calendar className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-1.5 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Custom CSS Chart Implementation */}
                <div className="h-48 flex items-end justify-between gap-1">
                  {[40, 65, 50, 80, 75, 45, 60, 85, 90, 70, 55, 65, 95, 88].map((height, index) => (
                    <div
                      key={index}
                      className="group relative flex-1 bg-zinc-800/30 hover:bg-brand-500/80 transition-all rounded-sm"
                      style={{ height: `${height}%` }}
                    >
                      {index === 12 && (
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                          <div className="bg-zinc-900 text-white text-[10px] px-2 py-1 rounded border border-zinc-700 shadow-xl whitespace-nowrap">
                            342 Homes
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 text-[10px] text-zinc-600 font-mono uppercase tracking-wider">
                  <span>Oct 12</span>
                  <span>Oct 19</span>
                  <span>Today</span>
                </div>
              </div>

              {/* Health & Config */}
              <div className="p-6 bg-[#0a0a0c] border border-zinc-800 rounded-lg flex flex-col">
                <h3 className="text-sm font-medium text-zinc-200 mb-6">Health & Status</h3>

                <div className="space-y-6 flex-1">
                  {/* Status Item */}
                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-zinc-500">Current Status</span>
                      <span className="text-emerald-500 font-medium">Operational</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-zinc-900/50 rounded border border-zinc-800">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="text-xs text-zinc-300">Idle - Waiting for schedule</span>
                    </div>
                  </div>

                  {/* Schedule Item */}
                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-zinc-500">Next Run</span>
                      <span className="text-zinc-300 font-mono">14:00 UTC</span>
                    </div>
                    <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-zinc-700 h-full" style={{ width: '65%' }}></div>
                    </div>
                  </div>

                  {/* Config Summary */}
                  <div className="pt-4 border-t border-zinc-800/50">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs text-zinc-500">Target Region</span>
                      <span className="text-xs text-zinc-300 bg-zinc-800 px-1.5 py-0.5 rounded">Texas (TX)</span>
                    </div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs text-zinc-500">Concurrency</span>
                      <span className="text-xs text-zinc-300 font-mono">5 Workers</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-zinc-500">Proxy Rotation</span>
                      <span className="text-xs text-emerald-500">Enabled</span>
                    </div>
                  </div>
                </div>

                <button className="mt-6 w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium rounded border border-zinc-700 transition-colors flex items-center justify-center gap-2">
                  <Play className="w-3 h-3" />
                  Trigger Manual Run
                </button>
              </div>
            </div>

            {/* Recent Runs Table */}
            <div className="border border-zinc-800 rounded-lg bg-[#0a0a0c] overflow-hidden">
              <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
                <h3 className="text-sm font-medium text-zinc-200">Recent Runs</h3>
                <button className="text-xs text-brand-500 hover:text-brand-400 transition-colors">View All History</button>
              </div>

              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800/50 text-[10px] uppercase tracking-wider text-zinc-500 font-medium">
                    <th className="px-6 py-3 font-medium w-32">Status</th>
                    <th className="px-6 py-3 font-medium">Run ID</th>
                    <th className="px-6 py-3 font-medium">Items Scraped</th>
                    <th className="px-6 py-3 font-medium">Changes</th>
                    <th className="px-6 py-3 font-medium">Duration</th>
                    <th className="px-6 py-3 font-medium text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {/* Row 1 */}
                  <tr className="border-b border-zinc-800/30 group hover:bg-zinc-900/30 transition-colors">
                    <td className="px-6 py-3">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/30 border border-emerald-900/50 text-emerald-500 text-[10px] font-medium">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        Success
                      </div>
                    </td>
                    <td className="px-6 py-3 font-mono text-zinc-400 group-hover:text-brand-500 transition-colors cursor-pointer">#run_8291a</td>
                    <td className="px-6 py-3 text-zinc-300">342</td>
                    <td className="px-6 py-3 text-zinc-300">
                      <span className="text-emerald-500">+12</span> / <span className="text-red-500">-4</span>
                    </td>
                    <td className="px-6 py-3 text-zinc-500 font-mono text-xs">4m 12s</td>
                    <td className="px-6 py-3 text-right text-zinc-500 text-xs">24m ago</td>
                  </tr>

                  {/* Row 2 */}
                  <tr className="border-b border-zinc-800/30 group hover:bg-zinc-900/30 transition-colors">
                    <td className="px-6 py-3">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/30 border border-emerald-900/50 text-emerald-500 text-[10px] font-medium">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        Success
                      </div>
                    </td>
                    <td className="px-6 py-3 font-mono text-zinc-400 group-hover:text-brand-500 transition-colors cursor-pointer">#run_8290b</td>
                    <td className="px-6 py-3 text-zinc-300">334</td>
                    <td className="px-6 py-3 text-zinc-300">
                      <span className="text-zinc-600">No changes</span>
                    </td>
                    <td className="px-6 py-3 text-zinc-500 font-mono text-xs">3m 58s</td>
                    <td className="px-6 py-3 text-right text-zinc-500 text-xs">2h ago</td>
                  </tr>

                  {/* Row 3 */}
                  <tr className="border-b border-zinc-800/30 group hover:bg-zinc-900/30 transition-colors">
                    <td className="px-6 py-3">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-950/30 border border-red-900/50 text-red-500 text-[10px] font-medium">
                        <XCircle className="w-2.5 h-2.5" />
                        Failed
                      </div>
                    </td>
                    <td className="px-6 py-3 font-mono text-zinc-400 group-hover:text-brand-500 transition-colors cursor-pointer">#run_8289c</td>
                    <td className="px-6 py-3 text-zinc-300">12</td>
                    <td className="px-6 py-3 text-zinc-300">-</td>
                    <td className="px-6 py-3 text-zinc-500 font-mono text-xs">45s</td>
                    <td className="px-6 py-3 text-right text-zinc-500 text-xs">6h ago</td>
                  </tr>

                  {/* Row 4 */}
                  <tr className="group hover:bg-zinc-900/30 transition-colors">
                    <td className="px-6 py-3">
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/30 border border-emerald-900/50 text-emerald-500 text-[10px] font-medium">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        Success
                      </div>
                    </td>
                    <td className="px-6 py-3 font-mono text-zinc-400 group-hover:text-brand-500 transition-colors cursor-pointer">#run_8288d</td>
                    <td className="px-6 py-3 text-zinc-300">334</td>
                    <td className="px-6 py-3 text-zinc-300">
                      <span className="text-emerald-500">+1</span>
                    </td>
                    <td className="px-6 py-3 text-zinc-500 font-mono text-xs">4m 05s</td>
                    <td className="px-6 py-3 text-right text-zinc-500 text-xs">12h ago</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Footer for Main Content */}
            <div className="pt-6 border-t border-zinc-800/40 flex justify-between items-center text-xs text-zinc-500">
              <span>Scraper Version v2.4.1</span>
              <span>ID: perry-homes-prod</span>
            </div>
          </div>
        ) : activeTab === 'configuration' ? (
          <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
            <div className="max-w-3xl space-y-10 pb-20">
              {/* General Settings Section */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-zinc-100">General Settings</h3>
                    <p className="text-xs text-zinc-500 mt-1">Basic details and target configuration.</p>
                  </div>
                </div>

                <div className="bg-zinc-900/20 border border-zinc-800 rounded-lg p-5 space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-400">Scraper Name</label>
                      <input
                        type="text"
                        defaultValue="Perry Homes"
                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md text-sm py-2 px-3 text-zinc-200 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 placeholder-zinc-600 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-zinc-400">Environment tag</label>
                      <select className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md text-sm py-2 px-3 text-zinc-200 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 appearance-none cursor-pointer">
                        <option>Production</option>
                        <option>Staging</option>
                        <option>Development</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">Start URL</label>
                    <div className="relative group">
                      <Link className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-600" />
                      <input
                        type="text"
                        defaultValue="https://www.perryhomes.com/search-homes"
                        className="w-full font-mono text-xs bg-zinc-900/50 border border-zinc-800 rounded-md py-2 pl-9 pr-10 text-zinc-300 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
                      />
                      <div className="absolute right-2 top-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1 text-zinc-500 hover:text-zinc-300">
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[10px] text-zinc-500">The crawler will start traversing from this entry point.</p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-400">Description</label>
                    <textarea
                      rows={3}
                      defaultValue="Scrapes inventory for Perry Homes, including pricing, square footage, and availability status across all regions."
                      className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md text-sm py-2 px-3 text-zinc-200 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 placeholder-zinc-600 resize-none"
                    />
                  </div>
                </div>
              </section>

              {/* Scheduling Section */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-zinc-100">Scheduling</h3>
                    <p className="text-xs text-zinc-500 mt-1">Manage run frequency and automation.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-400">Active</span>
                    <button className="relative w-9 h-5 bg-emerald-500/20 rounded-full transition-colors focus:outline-none border border-emerald-500/30">
                      <span className="absolute right-0.5 top-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full shadow-sm transition-transform"></span>
                    </button>
                  </div>
                </div>

                <div className="bg-zinc-900/20 border border-zinc-800 rounded-lg p-5">
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <button className="flex flex-col items-center gap-2 p-3 rounded border border-brand-500/30 bg-brand-500/10 text-brand-200 transition-all">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs font-medium">Daily</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 p-3 rounded border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-900 transition-all">
                      <CalendarDays className="w-4 h-4" />
                      <span className="text-xs font-medium">Weekly</span>
                    </button>
                    <button className="flex flex-col items-center gap-2 p-3 rounded border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-900 transition-all">
                      <Code2 className="w-4 h-4" />
                      <span className="text-xs font-medium">Custom</span>
                    </button>
                  </div>

                  <div className="flex gap-4 p-4 rounded-md bg-zinc-950 border border-zinc-800/50 border-dashed">
                    <div className="w-full space-y-1.5">
                      <label className="text-xs font-medium text-zinc-500">Cron Expression</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          defaultValue="0 14 * * *"
                          className="font-mono text-xs w-full bg-zinc-900 border border-zinc-800 rounded-md py-1.5 px-3 text-zinc-300 focus:outline-none focus:border-brand-500/50"
                        />
                        <div className="px-2 py-1.5 bg-zinc-900 border border-zinc-800 rounded text-[10px] text-zinc-400 whitespace-nowrap flex items-center">
                          UTC-5 (EST)
                        </div>
                      </div>
                      <div className="text-[10px] text-zinc-600 flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                        Next run: Today at 2:00 PM
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Network & Throttling */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-zinc-100">Network Strategy</h3>
                    <p className="text-xs text-zinc-500 mt-1">Concurrency, proxies, and delays.</p>
                  </div>
                </div>

                <div className="bg-zinc-900/20 border border-zinc-800 rounded-lg divide-y divide-zinc-800">
                  <div className="p-5">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-xs font-medium text-zinc-400 flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5" />
                        Concurrency Limit
                      </label>
                      <span className="text-xs font-mono text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/20">
                        4 tabs
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      defaultValue="4"
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between mt-2 text-[10px] text-zinc-600 font-mono">
                      <span>1</span>
                      <span>20</span>
                    </div>
                  </div>

                  <div className="p-5 flex items-center justify-between">
                    <div className="space-y-0.5">
                      <div className="text-xs font-medium text-zinc-300 flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Residential Proxy Rotation
                      </div>
                      <p className="text-[10px] text-zinc-500 max-w-sm">
                        Automatically rotates IP addresses to prevent blocking. Adds cost per GB.
                      </p>
                    </div>
                    <button className="relative w-9 h-5 bg-zinc-700 rounded-full transition-colors focus:outline-none">
                      <span className="absolute left-0.5 top-0.5 w-3.5 h-3.5 bg-zinc-300 rounded-full shadow-sm transition-transform"></span>
                    </button>
                  </div>

                  <div className="p-5">
                    <label className="text-xs font-medium text-zinc-400 flex items-center gap-2 mb-2">
                      <Monitor className="w-3.5 h-3.5" />
                      User Agent Strategy
                    </label>
                    <select className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md text-sm py-2 px-3 text-zinc-300 focus:outline-none focus:border-brand-500/50 appearance-none">
                      <option>Desktop (Latest Chrome/Firefox/Safari)</option>
                      <option>Mobile Only</option>
                      <option>Googlebot</option>
                      <option>Custom...</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Integrations */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-zinc-100">Data & Output</h3>
                    <p className="text-xs text-zinc-500 mt-1">Where the data goes after extraction.</p>
                  </div>
                </div>

                <div className="bg-zinc-900/20 border border-zinc-800 rounded-lg p-5 space-y-4">
                  <div className="flex items-center gap-3 p-3 border border-zinc-800 rounded-md bg-zinc-950/50">
                    <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center shrink-0">
                      <Webhook className="w-4 h-4 text-zinc-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="text-xs font-medium text-zinc-300 block mb-1">Webhook Notification</label>
                      <input
                        type="text"
                        defaultValue="https://api.internal.system/webhooks/scraper-events"
                        className="w-full bg-transparent border-none p-0 text-xs font-mono text-zinc-500 focus:ring-0 placeholder-zinc-700 truncate"
                      />
                    </div>
                    <button className="text-zinc-500 hover:text-zinc-300">
                      <Settings2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3 p-3 border border-zinc-800 rounded-md bg-zinc-950/50">
                    <div className="w-8 h-8 rounded bg-zinc-800 flex items-center justify-center shrink-0">
                      <Database className="w-4 h-4 text-zinc-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="text-xs font-medium text-zinc-300 block mb-1">Postgres Database</label>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span className="text-xs text-zinc-500">
                          Connected to <span className="font-mono text-zinc-400">prod-db-01</span>
                        </span>
                      </div>
                    </div>
                    <button className="text-zinc-500 hover:text-zinc-300">
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </section>

              {/* Danger Zone */}
              <section className="pt-8 border-t border-zinc-800/50">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-red-400">Danger Zone</h3>
                    <p className="text-xs text-zinc-500 mt-1">Irreversible actions for this scraper.</p>
                  </div>
                  <button className="px-3 py-1.5 text-xs font-medium text-red-400 border border-red-500/20 hover:bg-red-500/10 rounded transition-colors">
                    Delete Scraper
                  </button>
                </div>
              </section>
            </div>

            {/* Sticky Save Actions */}
            <div className="fixed bottom-0 right-0 left-[280px] border-t border-zinc-800 bg-zinc-950 p-4 flex items-center justify-end gap-3 z-20">
              <button className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-colors">
                Discard
              </button>
              <button className="px-4 py-2 text-xs font-medium bg-zinc-100 hover:bg-white text-zinc-900 rounded shadow-[0_0_10px_-2px_rgba(99,102,241,0.1)] transition-colors flex items-center gap-2">
                <Save className="w-3.5 h-3.5" />
                Save Changes
              </button>
            </div>
          </div>
        ) : activeTab === 'run-history' ? (
          <div className="flex-1 overflow-y-auto p-6">
            {/* Summary Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-4">
                <div className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">
                  Success Rate
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-semibold text-zinc-100 tracking-tight">98.2%</span>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                    <TrendingUp className="w-2.5 h-2.5" /> +0.4%
                  </span>
                </div>
              </div>
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-4">
                <div className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">Avg Duration</div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-semibold text-zinc-100 tracking-tight">40m</span>
                  <span className="text-xs text-zinc-500 mb-1">Last 30 days</span>
                </div>
              </div>
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-4">
                <div className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">Items Scraped</div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-semibold text-zinc-100 tracking-tight">42.5k</span>
                  <span className="text-xs text-zinc-500 mb-1">Total volume</span>
                </div>
              </div>
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-4">
                <div className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">Data Freshness</div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-semibold text-zinc-100 tracking-tight">12h</span>
                  <span className="text-xs text-zinc-500 mb-1">Target interval</span>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search by Run ID..."
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md text-sm py-1.5 pl-8 pr-3 text-zinc-200 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 placeholder-zinc-600"
                />
              </div>
              <div className="flex items-center gap-2">
                <select className="bg-zinc-900/50 border border-zinc-800 text-zinc-300 text-xs rounded-md py-1.5 pl-3 pr-8 focus:outline-none hover:bg-zinc-800 transition-colors cursor-pointer">
                  <option>Status: All</option>
                  <option>Success</option>
                  <option>Failed</option>
                  <option>Running</option>
                </select>
                <select className="bg-zinc-900/50 border border-zinc-800 text-zinc-300 text-xs rounded-md py-1.5 pl-3 pr-8 focus:outline-none hover:bg-zinc-800 transition-colors cursor-pointer">
                  <option>Last 30 Days</option>
                  <option>Last 7 Days</option>
                  <option>Last 24 Hours</option>
                </select>
                <button className="p-1.5 rounded-md border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors">
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Main Table */}
            <div className="border border-zinc-800 rounded-lg bg-zinc-900/20 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-zinc-950/50 text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
                  <tr>
                    <th className="px-5 py-3 border-b border-zinc-800 w-12"></th>
                    <th className="px-5 py-3 border-b border-zinc-800">Run ID</th>
                    <th className="px-5 py-3 border-b border-zinc-800">Trigger</th>
                    <th className="px-5 py-3 border-b border-zinc-800">Duration</th>
                    <th className="px-5 py-3 border-b border-zinc-800">Items</th>
                    <th className="px-5 py-3 border-b border-zinc-800">Finished</th>
                    <th className="px-5 py-3 border-b border-zinc-800 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50 text-sm">
                  {runHistoryData.map((run) => (
                    <tr
                      key={run.id}
                      className={`group hover:bg-zinc-900/30 transition-colors ${
                        run.status === 'running' ? 'bg-brand-500/[0.02]' : run.status === 'failed' ? 'bg-red-500/[0.02]' : ''
                      }`}
                    >
                      <td className="px-5 py-4">
                        {run.status === 'running' ? (
                          <span className="relative flex h-2.5 w-2.5 mx-auto">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500"></span>
                          </span>
                        ) : run.status === 'failed' ? (
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500 mx-auto"></div>
                        ) : (
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 mx-auto shadow-[0_0_8px_rgba(16,185,129,0.2)]"></div>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-zinc-200">{run.id}</span>
                          {run.status === 'running' && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-sm bg-brand-500/10 text-brand-400 border border-brand-500/20 font-medium uppercase tracking-wide">
                              Running
                            </span>
                          )}
                          {run.status === 'failed' && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-sm bg-red-500/10 text-red-400 border border-red-500/20 font-medium uppercase tracking-wide">
                              Failed
                            </span>
                          )}
                        </div>
                        <div className={`text-xs mt-0.5 font-mono ${run.error ? 'text-red-400/60 truncate max-w-[150px]' : 'text-zinc-500'}`}>
                          {run.error || run.version}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-zinc-300 text-xs">
                          {run.triggerIcon === 'webhook' && <Webhook className="w-3.5 h-3.5 text-zinc-500" />}
                          {run.triggerIcon === 'clock' && <Clock className="w-3.5 h-3.5 text-zinc-500" />}
                          {run.triggerIcon === 'user' && <User className="w-3.5 h-3.5 text-zinc-500" />}
                          {run.trigger}
                        </div>
                      </td>
                      <td className="px-5 py-4 font-mono text-zinc-400">{run.duration}</td>
                      <td className="px-5 py-4">
                        {run.itemsFound !== null ? (
                          <div className="flex items-center gap-2">
                            <span className="text-zinc-200">{run.itemsFound.toLocaleString()}</span>
                            {run.itemsChange && run.itemsChange !== '0' && (
                              <span
                                className={`text-[10px] px-1 rounded font-mono ${
                                  run.itemsChange.startsWith('+')
                                    ? 'text-emerald-400 bg-emerald-500/10'
                                    : run.itemsChange.startsWith('-')
                                    ? 'text-red-400 bg-red-500/10'
                                    : 'text-zinc-600 bg-zinc-800'
                                }`}
                              >
                                {run.itemsChange}
                              </span>
                            )}
                            {run.itemsChange === '0' && (
                              <span className="text-[10px] text-zinc-600 bg-zinc-800 px-1 rounded font-mono">0</span>
                            )}
                            {run.status === 'running' && <span className="text-xs text-zinc-600">so far</span>}
                          </div>
                        ) : (
                          <span className="text-zinc-500">-</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-zinc-400 text-xs">{run.finished}</td>
                      <td className="px-5 py-4 text-right">
                        {run.status === 'running' ? (
                          <button className="text-xs text-red-400 hover:text-red-300 font-medium px-2 py-1 rounded hover:bg-red-500/10 transition-colors">
                            Stop
                          </button>
                        ) : run.status === 'failed' ? (
                          <>
                            <button className="p-1.5 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded transition-colors">
                              <FileWarning className="w-3.5 h-3.5" />
                            </button>
                            <button className="p-1.5 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded transition-colors">
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button className="p-1.5 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded transition-colors">
                              <FileText className="w-3.5 h-3.5" />
                            </button>
                            <button className="p-1.5 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded transition-colors">
                              <Database className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer Pagination */}
            <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
              <div>Showing {runHistoryData.length} of 1,402 runs</div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded border border-zinc-800 hover:bg-zinc-900 hover:text-zinc-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <button className="px-3 py-1.5 rounded border border-zinc-800 hover:bg-zinc-900 hover:text-zinc-300 transition-colors">
                  Next
                </button>
              </div>
            </div>
          </div>
        ) : ['perry-homes', 'lennar', 'toll-brothers'].includes(scraperName) ? (
          <div className="flex-1 flex overflow-hidden">
            {/* Hierarchy Sidebar */}
            <HierarchyTree
              builderName={scraperName}
              scraperService={scraperService}
              isCollapsed={sidebarCollapsed}
              onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
              onSelectCommunity={handleSelectCommunity}
              onSyncState={handleSyncState}
              onSyncCity={handleSyncCity}
              onSyncAll={handleSyncAll}
            />

            {/* Right Panel Content */}
            <div className="flex-1 flex flex-col min-w-0 bg-[#050505]">
              {selectedCommunityData ? (
                <>
                  {/* Community Header */}
                  <CommunityHeader
                    name={selectedCommunityData.name}
                    city={selectedCommunityData.city}
                    state={selectedCommunityData.state}
                    address="Kyle, TX 78640"
                    url={selectedCommunityData.url}
                    status="Active"
                    nextScheduledRun="Today, 4:00 PM"
                    onRunScraper={handleSyncAll}
                  />

                  {/* Sub-Navigation Tabs */}
                  <CommunityTabs
                    activeTab={communityTab}
                    onTabChange={setCommunityTab}
                    floorPlansCount={12}
                    lotsCount={27}
                    changesCount={3}
                  />

                  {/* Tab Content */}
                  {communityTab === 'lots' && (
                    <LotsGrid
                      lots={mockLots}
                      onLotClick={(lot) => console.log('Clicked lot:', lot)}
                    />
                  )}

                  {communityTab === 'overview' && (
                    <div className="flex-1 overflow-y-auto p-6">
                      <div className="text-center py-12">
                        <Database className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                        <p className="text-zinc-400 mb-2">Overview tab coming soon</p>
                        <p className="text-xs text-zinc-600">
                          Will show community description, amenities, schools, and media
                        </p>
                      </div>
                    </div>
                  )}

                  {communityTab === 'floor-plans' && (
                    <div className="flex-1 overflow-y-auto p-6">
                      <div className="text-center py-12">
                        <Database className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                        <p className="text-zinc-400 mb-2">Floor Plans tab coming soon</p>
                        <p className="text-xs text-zinc-600">
                          Will show all available floor plans with filters by lot size
                        </p>
                      </div>
                    </div>
                  )}

                  {communityTab === 'changes' && (
                    <div className="flex-1 overflow-y-auto p-6">
                      <div className="text-center py-12">
                        <TrendingUp className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                        <p className="text-zinc-400 mb-2">Changes History tab coming soon</p>
                        <p className="text-xs text-zinc-600">
                          Will show all field changes detected during syncs
                        </p>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <Home className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-zinc-300 mb-2">
                      Select a Community
                    </h3>
                    <p className="text-sm text-zinc-500 max-w-sm">
                      Choose a community from the hierarchy tree on the left to view its details,
                      floor plans, lots, and sync history.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Sync Modal */}
            <SyncModal
              isOpen={syncModalOpen}
              onClose={() => setSyncModalOpen(false)}
              syncRunId={currentSyncRunId}
              syncType={syncType}
              syncTarget={syncTarget}
              scraperService={scraperService}
            />
          </div>
        ) : (
          <div className="flex-1 flex flex-col bg-black overflow-hidden">
            {/* Filter Bar */}
            <div className="px-6 py-4 border-b border-zinc-800/50 flex-shrink-0 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 max-w-2xl">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
                    <input
                      type="text"
                      placeholder="Search by address, community, or MLS..."
                      className="w-full pl-9 pr-3 py-2 bg-zinc-900/50 border border-zinc-800 rounded-md text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20"
                    />
                  </div>
                  <select className="px-3 py-2 rounded-md bg-zinc-900/50 border border-zinc-800 text-zinc-300 text-xs focus:outline-none focus:border-zinc-600 cursor-pointer">
                    <option>All Prices</option>
                    <option>Under $500k</option>
                    <option>$500k - $700k</option>
                    <option>$700k+</option>
                  </select>
                  <select className="px-3 py-2 rounded-md bg-zinc-900/50 border border-zinc-800 text-zinc-300 text-xs focus:outline-none focus:border-zinc-600 cursor-pointer">
                    <option>All Status</option>
                    <option>Available</option>
                    <option>Reserved</option>
                    <option>Move-In Ready</option>
                  </select>
                  <button className="flex items-center gap-1.5 px-3 py-2 rounded-md bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 text-xs transition-colors">
                    <Percent className="w-3.5 h-3.5" />
                    Incentives
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 p-1 rounded-md bg-zinc-900/50 border border-zinc-800">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded transition-colors ${
                        viewMode === 'grid'
                          ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-1.5 rounded transition-colors ${
                        viewMode === 'list'
                          ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {[
                  { id: 'all', label: 'All', count: stats.total },
                  { id: 'inventory', label: 'Quick Move-Ins', count: stats.inventory },
                  { id: 'plan', label: 'Floor Plans', count: stats.plans },
                  { id: 'lot', label: 'Lots', count: stats.lots },
                ].map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      activeFilter === filter.id
                        ? 'bg-zinc-800 text-zinc-100 border border-zinc-700'
                        : 'bg-zinc-900/50 border border-zinc-800 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900'
                    }`}
                  >
                    {filter.label}
                    <span className="ml-1.5 opacity-60">({filter.count})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Grid/List Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredInventory.map((item) => {
                    const isInventory = item.type === 'Inventory' && 'image' in item;

                    return (
                      <div
                        key={item.id}
                        className="group bg-zinc-900/40 border border-zinc-800 rounded-lg overflow-hidden hover:border-zinc-700 hover:bg-zinc-900/60 transition-all"
                      >
                        {/* Image Section */}
                        {isInventory && 'image' in item ? (
                          <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                            <img
                              src={item.image}
                              alt={item.address}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            {/* Status Badge */}
                            <div className="absolute top-3 left-3">
                              <span
                                className={`px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wide backdrop-blur-md ${
                                  item.status === 'Move-In Ready'
                                    ? 'bg-emerald-500/90 text-white border border-emerald-400/30'
                                    : item.status === 'Available'
                                    ? 'bg-blue-500/90 text-white border border-blue-400/30'
                                    : 'bg-zinc-800/90 text-zinc-300 border border-zinc-700/30'
                                }`}
                              >
                                {item.status}
                              </span>
                            </div>
                            {/* Price & MLS Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                              <div className="flex items-end justify-between">
                                <div className="text-2xl font-bold text-white tracking-tight">
                                  ${item.price?.toLocaleString()}
                                </div>
                                {'mls' in item && (
                                  <div className="text-xs text-zinc-300 font-mono">
                                    MLS# {item.mls}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                            <div className="text-center">
                              <Home className="w-12 h-12 text-zinc-700 mx-auto mb-2" />
                              <div className="text-xs text-zinc-600 font-medium">Floor Plan</div>
                            </div>
                            <div className="absolute top-3 left-3">
                              <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wide bg-blue-500/90 text-white border border-blue-400/30">
                                {item.status}
                              </span>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                              <div className="text-2xl font-bold text-white tracking-tight">
                                {'priceFrom' in item && item.priceFrom ? `From $${item.priceFrom.toLocaleString()}` : '-'}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Content Section */}
                        <div className="p-4 space-y-3">
                          {/* Address & Community */}
                          <div>
                            <h3 className="text-sm font-semibold text-zinc-100 mb-1">
                              {'address' in item ? item.address : item.name}
                            </h3>
                            {'community' in item && item.community && (
                              <p className="text-xs text-zinc-500">{item.community}</p>
                            )}
                          </div>

                          {/* Specs Grid */}
                          <div className="grid grid-cols-4 gap-2">
                            <div className="flex flex-col items-center justify-center p-2 rounded bg-zinc-800/50 border border-zinc-800">
                              <BedDouble className="w-3.5 h-3.5 text-zinc-400 mb-1" />
                              <span className="text-xs font-semibold text-zinc-200">{item.beds || '-'}</span>
                              <span className="text-[9px] text-zinc-600">Beds</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-2 rounded bg-zinc-800/50 border border-zinc-800">
                              <Bath className="w-3.5 h-3.5 text-zinc-400 mb-1" />
                              <span className="text-xs font-semibold text-zinc-200">{item.baths || '-'}</span>
                              <span className="text-[9px] text-zinc-600">Baths</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-2 rounded bg-zinc-800/50 border border-zinc-800">
                              <Ruler className="w-3.5 h-3.5 text-zinc-400 mb-1" />
                              <span className="text-xs font-semibold text-zinc-200">
                                {item.sqft ? (item.sqft / 1000).toFixed(1) + 'k' : '-'}
                              </span>
                              <span className="text-[9px] text-zinc-600">SqFt</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-2 rounded bg-zinc-800/50 border border-zinc-800">
                              <CarFront className="w-3.5 h-3.5 text-zinc-400 mb-1" />
                              <span className="text-xs font-semibold text-zinc-200">{item.garage || '-'}</span>
                              <span className="text-[9px] text-zinc-600">Garage</span>
                            </div>
                          </div>

                          {/* Incentives */}
                          {'incentives' in item && item.incentives && (
                            <div className="p-3 rounded-md bg-emerald-500/5 border border-emerald-500/20">
                              <div className="flex items-start gap-2">
                                <Percent className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                                <div>
                                  <div className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wide mb-1">
                                    Incentives Available
                                  </div>
                                  <p className="text-xs text-zinc-300 leading-relaxed">{item.incentives}</p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Notable Features */}
                          {'upgrades' in item && item.upgrades && item.upgrades.length > 0 && (
                            <div className="p-3 rounded-md bg-brand-500/5 border border-brand-500/20">
                              <div className="flex items-start gap-2">
                                <Gem className="w-3.5 h-3.5 text-brand-400 mt-0.5 shrink-0" />
                                <div className="flex-1">
                                  <div className="text-[10px] font-semibold text-brand-400 uppercase tracking-wide mb-1.5">
                                    Notable Features
                                  </div>
                                  <div className="flex flex-wrap gap-1.5">
                                    {item.upgrades.map((upgrade, idx) => (
                                      <span
                                        key={idx}
                                        className="px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 text-[10px] font-medium border border-brand-500/20"
                                      >
                                        {upgrade}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Footer Info */}
                          <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-3 text-zinc-500">
                              {'lot' in item && item.lot && (
                                <span className="flex items-center gap-1">
                                  <Tag className="w-3 h-3" />
                                  {item.lot}
                                </span>
                              )}
                              {'moveInDate' in item && item.moveInDate && (
                                <span className="flex items-center gap-1">
                                  <CalendarClock className="w-3 h-3" />
                                  Est: {item.moveInDate}
                                </span>
                              )}
                            </div>
                            <button className="text-xs text-brand-400 hover:text-brand-300 font-semibold transition-colors">
                              View Details →
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                })}
                </div>
              ) : (
                <div className="border border-zinc-800 rounded-lg bg-zinc-900/20 overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-zinc-950/50 text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
                      <tr>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">Type</th>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">Address / Name</th>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">Community</th>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">Beds</th>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">Baths</th>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">SqFt</th>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">Garage</th>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">Price</th>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">Status</th>
                        <th className="text-left px-5 py-3 border-b border-zinc-800">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/50 text-sm">
                      {filteredInventory.map((item) => (
                        <tr
                          key={item.id}
                          className="group hover:bg-zinc-900/30 transition-colors"
                        >
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${
                                item.type === 'Inventory'
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                  : item.type === 'Plan'
                                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                  : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                              }`}
                            >
                              {item.type}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="text-sm text-zinc-200 font-medium">
                              {'address' in item ? item.address : item.name}
                            </div>
                            {'moveInDate' in item && item.moveInDate && (
                              <div className="text-xs text-zinc-500 mt-0.5 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {item.moveInDate}
                              </div>
                            )}
                          </td>
                          <td className="px-5 py-4">
                            <div className="text-xs text-zinc-400">
                              {'community' in item && item.community ? item.community : '-'}
                            </div>
                            {'mls' in item && item.mls && (
                              <div className="text-xs text-zinc-600 font-mono mt-0.5">
                                MLS# {item.mls}
                              </div>
                            )}
                          </td>
                          <td className="px-5 py-4 text-zinc-300">{item.beds || '-'}</td>
                          <td className="px-5 py-4 text-zinc-300">{item.baths || '-'}</td>
                          <td className="px-5 py-4 text-zinc-300">
                            {item.sqft ? item.sqft.toLocaleString() : '-'}
                          </td>
                          <td className="px-5 py-4 text-zinc-300">{item.garage || '-'}</td>
                          <td className="px-5 py-4">
                            <div className="text-sm font-semibold text-zinc-100">
                              {'price' in item && item.price
                                ? `$${item.price.toLocaleString()}`
                                : 'priceFrom' in item && item.priceFrom
                                ? `From $${item.priceFrom.toLocaleString()}`
                                : '-'}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex px-2 py-0.5 rounded text-[10px] font-medium ${
                                item.status === 'Available'
                                  ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                  : item.status === 'Reserved'
                                  ? 'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
                                  : item.status === 'Move-In Ready'
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                  : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <button className="text-xs text-brand-400 hover:text-brand-300 font-medium">
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Pagination Footer */}
            <div className="px-6 py-4 border-t border-zinc-800/50 flex items-center justify-between flex-shrink-0">
              <div className="text-xs text-zinc-500">
                Showing <span className="text-zinc-300">{filteredInventory.length}</span> of{' '}
                <span className="text-zinc-300">{inventoryData.length}</span> homes
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-700 text-zinc-400 text-xs hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <div className="flex items-center gap-1">
                  <button className="px-2.5 py-1.5 rounded-md bg-brand-500 text-white text-xs font-semibold">
                    1
                  </button>
                  <button className="px-2.5 py-1.5 rounded-md text-zinc-400 text-xs hover:bg-zinc-900">
                    2
                  </button>
                  <button className="px-2.5 py-1.5 rounded-md text-zinc-400 text-xs hover:bg-zinc-900">
                    3
                  </button>
                </div>
                <button className="px-3 py-1.5 rounded-md bg-zinc-900 border border-zinc-700 text-zinc-400 text-xs hover:bg-zinc-800 transition-colors">
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
