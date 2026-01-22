'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/customer/AuthContext';
import SalesRepSideNav from './components/SalesRepSideNav';
import {
  MapPin,
  Calendar,
  Users,
  Link as LinkIcon,
  UserPlus,
  MessageCircle,
  MoreHorizontal,
  Trophy,
  BadgeCheck,
  Zap,
  LayoutGrid,
  List,
  Heart,
  BedDouble,
  Bath,
  Maximize,
  ArrowRight,
  Clock,
  Plus,
  ChevronDown,
  ArrowLeft,
  Search,
  Bell,
  TrendingUp,
  DollarSign,
  Home,
  CheckCircle,
  XCircle,
  AlertCircle,
  Phone,
  Mail,
  Building2,
  MapPinned,
  BarChart3,
  Target,
  Award,
  Star,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface SalesRepProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  company: string;
  title: string;
  location: string;
  joinedDate: string;
  followers: number;
  profileUrl: string;
  profileImage?: string;
  coverImage?: string;
  badges: string[];
}

interface Property {
  id: string;
  title: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  status: 'active' | 'pending' | 'sold';
  image: string;
  listedDate: string;
}

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive' | 'potential';
  avatar?: string;
  joinedDate: string;
  budget: string;
  preferences: string;
}

interface Appointment {
  id: string;
  client: string;
  property: string;
  date: string;
  time: string;
  type: 'showing' | 'consultation' | 'closing';
  status: 'scheduled' | 'completed' | 'cancelled';
}

interface Message {
  id: string;
  from: string;
  subject: string;
  preview: string;
  timestamp: string;
  read: boolean;
  avatar?: string;
}

type Tab = 'dashboard' | 'clients' | 'listings' | 'appointments' | 'messages' | 'performance';

export default function SalesRepProfilePage() {
  const { user } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const [profile] = useState<SalesRepProfile>({
    id: 'SALESREP-1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@perryhomes.com',
    phone: '(555) 123-4567',
    bio: 'Specializing in modern architectural homes and sustainable living spaces in the greater Bay Area. Passionate about connecting clients with properties that inspire creativity and comfort.',
    company: 'Perry Homes',
    title: 'Sales Representative',
    location: 'Houston, TX',
    joinedDate: 'Jan 2024',
    followers: 248,
    profileUrl: 'artitec.com/sarah-johnson',
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face',
    coverImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1920&h=400&fit=crop',
    badges: ['top-performer', 'verified', 'fast-responder'],
  });

  const [properties] = useState<Property[]>([
    {
      id: '1',
      title: 'Modern Highland Villa',
      address: '9421 Sunset Blvd, Beverly Hills, CA 90210',
      price: 2450000,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 3200,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop',
      listedDate: '2 days ago',
    },
    {
      id: '2',
      title: 'Glass House Retreat',
      address: '2204 Cliffside Dr, Malibu, CA 90265',
      price: 1850000,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2100,
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop',
      listedDate: 'yesterday',
    },
  ]);

  const [clients] = useState<Client[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '(555) 234-5678',
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      joinedDate: '2024-01-15',
      budget: '$500k - $750k',
      preferences: '3-4 bed, modern style, near schools',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@email.com',
      phone: '(555) 345-6789',
      status: 'potential',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      joinedDate: '2024-01-20',
      budget: '$1M - $1.5M',
      preferences: 'Waterfront, luxury amenities',
    },
  ]);

  const [appointments] = useState<Appointment[]>([
    {
      id: '1',
      client: 'John Doe',
      property: 'Modern Highland Villa',
      date: '2024-01-25',
      time: '2:00 PM',
      type: 'showing',
      status: 'scheduled',
    },
    {
      id: '2',
      client: 'Jane Smith',
      property: 'Glass House Retreat',
      date: '2024-01-26',
      time: '10:00 AM',
      type: 'consultation',
      status: 'scheduled',
    },
  ]);

  const [messages] = useState<Message[]>([
    {
      id: '1',
      from: 'John Doe',
      subject: 'Question about Modern Highland Villa',
      preview: 'Hi Sarah, I was wondering if we could schedule a showing for...',
      timestamp: '2 hours ago',
      read: false,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    },
    {
      id: '2',
      from: 'Jane Smith',
      subject: 'Follow-up on property search',
      preview: 'Thanks for the recommendations! I would love to see more options...',
      timestamp: '5 hours ago',
      read: true,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    },
  ]);

  const currentSalesRep = {
    id: profile.id,
    firstName: profile.firstName,
    lastName: profile.lastName,
    email: profile.email,
    company: profile.company,
    profileImage: profile.profileImage,
  };

  const themeClasses = {
    mainBg: theme === 'light' ? 'bg-white' : 'bg-black',
    coverGradient: theme === 'light'
      ? 'bg-gradient-to-t from-white via-white/40 to-gray-900/30'
      : 'bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-black/30',
    avatarRing: theme === 'light' ? 'bg-zinc-100 ring-white' : 'bg-zinc-800 ring-zinc-950',
    badgeRing: theme === 'light' ? 'ring-white' : 'ring-zinc-950',
    headingText: theme === 'light' ? 'text-gray-900' : 'text-white',
    bodyText: theme === 'light' ? 'text-gray-600' : 'text-zinc-400',
    metaText: theme === 'light' ? 'text-gray-600' : 'text-zinc-400',
    iconColor: theme === 'light' ? 'text-gray-500' : 'text-zinc-500',
    emphasisText: theme === 'light' ? 'text-gray-900' : 'text-zinc-200',
    cardBg: theme === 'light' ? 'bg-white border-gray-200' : 'bg-zinc-900/50 border-zinc-800',
    tabBorder: theme === 'light' ? 'border-gray-200' : 'border-zinc-800',
    tabBg: theme === 'light' ? 'bg-white/80' : 'bg-zinc-950/80',
    tabInactive: theme === 'light' ? 'text-gray-500 hover:text-gray-900' : 'text-zinc-500 hover:text-zinc-300',
    tabBadge: theme === 'light' ? 'bg-gray-100 text-gray-600' : 'bg-zinc-800 text-zinc-400',
    buttonPrimary: theme === 'light'
      ? 'bg-white hover:bg-gray-50 text-gray-900 border-gray-300 hover:border-gray-400'
      : 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700 hover:border-zinc-600',
    buttonSecondary: theme === 'light'
      ? 'bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-900 border-gray-300'
      : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border-zinc-800',
    propertyCard: theme === 'light'
      ? 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-xl'
      : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 hover:shadow-2xl hover:shadow-black/50',
    propertyImageGradient: theme === 'light'
      ? 'bg-gradient-to-t from-black/30 via-transparent to-transparent'
      : 'bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-60',
    propertyTitle: theme === 'light' ? 'text-gray-900' : 'text-white',
    propertyMeta: theme === 'light' ? 'text-gray-600' : 'text-zinc-500',
    propertyDetails: theme === 'light' ? 'text-gray-700' : 'text-zinc-300',
    propertyDivider: theme === 'light' ? 'bg-gray-200' : 'bg-zinc-800',
    propertyBorder: theme === 'light' ? 'border-gray-200' : 'border-zinc-800/50',
    viewToggleActive: theme === 'light' ? 'bg-gray-100 text-gray-900' : 'bg-zinc-800 text-white',
    viewToggleInactive: theme === 'light' ? 'text-gray-500 hover:text-gray-900' : 'text-zinc-500 hover:text-white',
    placeholderBorder: theme === 'light' ? 'border-gray-300 hover:border-gray-400' : 'border-zinc-800 hover:border-zinc-700',
    placeholderBg: theme === 'light' ? 'hover:bg-gray-50' : 'hover:bg-zinc-900/30',
    placeholderIcon: theme === 'light'
      ? 'bg-gray-50 border-gray-200 text-gray-400 group-hover:text-gray-900 group-hover:border-gray-300'
      : 'bg-zinc-900 border-zinc-800 text-zinc-500 group-hover:text-white group-hover:border-zinc-600',
    placeholderText: theme === 'light' ? 'text-gray-600' : 'text-zinc-500',
    loadButton: theme === 'light'
      ? 'bg-white border-gray-200 text-gray-700 hover:text-gray-900 shadow-sm hover:shadow'
      : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white',
    achievementBg: theme === 'light' ? 'bg-gray-50 border-gray-200' : 'bg-zinc-800 border-zinc-700',
    statCardBg: theme === 'light' ? 'bg-gradient-to-br from-white to-gray-50' : 'bg-gradient-to-br from-zinc-900 to-zinc-950',
  };

  return (
    <div className={`flex h-screen overflow-hidden ${themeClasses.mainBg}`}>
      {/* Sidebar */}
      <SalesRepSideNav
        user={user}
        activePage="dashboard"
        currentSalesRep={currentSalesRep}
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
            <span className="text-sm text-white/80 font-medium drop-shadow-md">Sales Dashboard</span>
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
                placeholder="Search..."
                className="bg-black/40 backdrop-blur-md border border-white/10 text-sm text-white rounded-full pl-9 pr-4 py-2 w-64 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/50 transition-all placeholder:text-zinc-400"
              />
            </div>
            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors">
              <Bell size={16} />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto scroll-smooth">
          {/* Cover Image */}
          <div className="h-80 w-full relative">
            <Image
              src={profile.coverImage || ''}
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
                      {profile.firstName.charAt(0)}
                      {profile.lastName.charAt(0)}
                    </div>
                  )}
                </div>
                <div className={`absolute bottom-3 right-2 w-8 h-8 bg-brand-400 rounded-full flex items-center justify-center ring-4 ${themeClasses.badgeRing} shadow-lg`}>
                  <BadgeCheck size={16} className="text-brand-950" strokeWidth={3} />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 pb-2">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className={`text-4xl font-semibold ${themeClasses.headingText} tracking-tight`}>
                    {profile.firstName} {profile.lastName}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-400/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider">
                    Top Performer
                  </span>
                </div>
                <p className={`text-lg ${themeClasses.bodyText} font-medium`}>
                  {profile.title} at {profile.company}
                </p>

                <div className={`flex items-center gap-6 mt-4 text-sm font-medium ${themeClasses.metaText}`}>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className={themeClasses.iconColor} />
                    <span>{profile.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className={themeClasses.iconColor} />
                    <span>Joined {profile.joinedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className={themeClasses.iconColor} />
                    <span className={themeClasses.emphasisText}>{profile.followers}</span> Followers
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pb-4">
                <button className={`h-10 px-5 text-sm font-medium rounded-lg flex items-center justify-center gap-2 transition-all border shadow-sm ${themeClasses.buttonPrimary}`}>
                  <UserPlus size={16} />
                  Follow
                </button>
                <button className="h-10 px-5 bg-brand-400 hover:bg-brand-500 text-brand-950 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(245,196,48,0.2)]">
                  <MessageCircle size={16} />
                  Message
                </button>
                <button className={`h-10 w-10 rounded-lg flex items-center justify-center transition-all border shadow-sm ${themeClasses.buttonSecondary}`}>
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className={`border-b ${themeClasses.tabBorder} mb-8 sticky top-0 ${themeClasses.tabBg} backdrop-blur-xl z-20 pt-2 -mx-8 px-8`}>
              <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === 'dashboard'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('clients')}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === 'clients'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  My Clients
                  <span className="ml-2 text-[10px] bg-brand-400/10 text-brand-400 px-1.5 py-0.5 rounded-full">
                    {clients.length}
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('listings')}
                  className={`pb-3 text-sm font-medium transition-colors relative ${
                    activeTab === 'listings'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  Listings
                  <span className="ml-2 text-[10px] bg-brand-400/10 text-brand-400 px-1.5 py-0.5 rounded-full">
                    {properties.length}
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('appointments')}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === 'appointments'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  Appointments
                  <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded-full ${themeClasses.tabBadge}`}>
                    {appointments.length}
                  </span>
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
                  {messages.filter(m => !m.read).length > 0 && (
                    <span className="ml-2 text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-full">
                      {messages.filter(m => !m.read).length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('performance')}
                  className={`pb-3 text-sm font-medium transition-colors ${
                    activeTab === 'performance'
                      ? 'text-brand-400 border-b-2 border-brand-400'
                      : themeClasses.tabInactive
                  }`}
                >
                  Performance
                </button>
              </div>
            </div>

            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className={`border rounded-xl p-6 shadow-sm ${themeClasses.statCardBg} ${themeClasses.cardBg}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center`}>
                        <Users size={24} className="text-blue-500" />
                      </div>
                      <TrendingUp size={16} className="text-green-500" />
                    </div>
                    <p className={`text-sm font-medium ${themeClasses.metaText}`}>Total Clients</p>
                    <p className={`text-3xl font-bold ${themeClasses.headingText} mt-1`}>24</p>
                    <p className="text-xs text-green-500 mt-2">+12% from last month</p>
                  </div>

                  <div className={`border rounded-xl p-6 shadow-sm ${themeClasses.statCardBg} ${themeClasses.cardBg}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg bg-brand-500/10 flex items-center justify-center`}>
                        <Home size={24} className="text-brand-500" />
                      </div>
                      <TrendingUp size={16} className="text-green-500" />
                    </div>
                    <p className={`text-sm font-medium ${themeClasses.metaText}`}>Active Listings</p>
                    <p className={`text-3xl font-bold ${themeClasses.headingText} mt-1`}>{properties.length}</p>
                    <p className="text-xs text-green-500 mt-2">+2 new this week</p>
                  </div>

                  <div className={`border rounded-xl p-6 shadow-sm ${themeClasses.statCardBg} ${themeClasses.cardBg}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center`}>
                        <DollarSign size={24} className="text-green-500" />
                      </div>
                      <TrendingUp size={16} className="text-green-500" />
                    </div>
                    <p className={`text-sm font-medium ${themeClasses.metaText}`}>Monthly Revenue</p>
                    <p className={`text-3xl font-bold ${themeClasses.headingText} mt-1`}>$45.2K</p>
                    <p className="text-xs text-green-500 mt-2">+18% from last month</p>
                  </div>

                  <div className={`border rounded-xl p-6 shadow-sm ${themeClasses.statCardBg} ${themeClasses.cardBg}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center`}>
                        <Target size={24} className="text-purple-500" />
                      </div>
                      <TrendingUp size={16} className="text-green-500" />
                    </div>
                    <p className={`text-sm font-medium ${themeClasses.metaText}`}>Closed Deals</p>
                    <p className={`text-3xl font-bold ${themeClasses.headingText} mt-1`}>8</p>
                    <p className="text-xs text-green-500 mt-2">+3 this month</p>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className={`border rounded-xl p-6 shadow-sm ${themeClasses.cardBg}`}>
                  <h3 className={`text-lg font-semibold mb-4 ${themeClasses.headingText}`}>Recent Activity</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${themeClasses.headingText}`}>New client added: John Doe</p>
                        <p className={`text-xs ${themeClasses.metaText}`}>2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${themeClasses.headingText}`}>Appointment scheduled with Jane Smith</p>
                        <p className={`text-xs ${themeClasses.metaText}`}>5 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-brand-500 mt-2"></div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${themeClasses.headingText}`}>New listing published: Modern Highland Villa</p>
                        <p className={`text-xs ${themeClasses.metaText}`}>Yesterday</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Clients Tab */}
            {activeTab === 'clients' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className={`text-lg font-semibold tracking-tight ${themeClasses.headingText}`}>My Clients</h2>
                  <button className="px-4 py-2 bg-brand-400 hover:bg-brand-500 text-brand-950 text-sm font-bold rounded-lg flex items-center gap-2 transition-all">
                    <Plus size={16} />
                    Add Client
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {clients.map((client) => (
                    <div key={client.id} className={`border rounded-xl p-6 shadow-sm ${themeClasses.cardBg}`}>
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                          {client.avatar ? (
                            <Image src={client.avatar} alt={client.name} width={64} height={64} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-tr from-brand-400 to-brand-500 flex items-center justify-center text-white font-bold text-xl">
                              {client.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={`text-lg font-semibold ${themeClasses.headingText}`}>{client.name}</h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              client.status === 'active' ? 'bg-green-500/10 text-green-500' :
                              client.status === 'potential' ? 'bg-brand-500/10 text-brand-500' :
                              'bg-gray-500/10 text-gray-500'
                            }`}>
                              {client.status}
                            </span>
                          </div>
                          <p className={`text-sm ${themeClasses.metaText} mb-2`}>{client.email}</p>
                          <p className={`text-sm ${themeClasses.metaText} mb-2`}>{client.phone}</p>
                          <div className={`mt-3 pt-3 border-t ${themeClasses.propertyBorder}`}>
                            <p className={`text-xs ${themeClasses.metaText} mb-1`}>Budget: <span className={themeClasses.emphasisText}>{client.budget}</span></p>
                            <p className={`text-xs ${themeClasses.metaText}`}>Preferences: {client.preferences}</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <button className="flex-1 px-3 py-2 bg-brand-400 hover:bg-brand-500 text-brand-950 text-xs font-bold rounded-lg transition-all">
                          Contact
                        </button>
                        <button className={`px-3 py-2 border rounded-lg text-xs font-medium transition-all ${themeClasses.buttonPrimary}`}>
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Listings Tab */}
            {activeTab === 'listings' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className={`text-lg font-semibold tracking-tight ${themeClasses.headingText}`}>Active Listings</h2>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg transition-colors ${
                        viewMode === 'grid' ? themeClasses.viewToggleActive : themeClasses.viewToggleInactive
                      }`}
                    >
                      <LayoutGrid size={16} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg transition-colors ${
                        viewMode === 'list' ? themeClasses.viewToggleActive : themeClasses.viewToggleInactive
                      }`}
                    >
                      <List size={16} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {properties.map((property, index) => (
                    <div
                      key={property.id}
                      className={`group border rounded-2xl overflow-hidden transition-all duration-300 flex flex-col ${themeClasses.propertyCard}`}
                    >
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={property.image}
                          alt={property.title}
                          width={600}
                          height={400}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className={`absolute inset-0 ${themeClasses.propertyImageGradient}`}></div>

                        <div className="absolute top-4 left-4 bg-zinc-950/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg">
                          <span className="text-sm font-semibold text-white tracking-tight">
                            ${property.price.toLocaleString()}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4 flex gap-2">
                          <button className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-400 hover:text-black transition-colors border border-white/10">
                            <Heart size={16} />
                          </button>
                        </div>
                        <div className="absolute bottom-4 left-4">
                          {property.status === 'active' ? (
                            <div className="px-2.5 py-1 rounded bg-green-500/90 border border-green-400/20 backdrop-blur-md shadow-lg">
                              <span className="text-[10px] font-bold text-black uppercase tracking-wide flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse"></span>
                                Active Listing
                              </span>
                            </div>
                          ) : (
                            <div className="px-2.5 py-1 rounded bg-brand-400/90 border border-brand-300/20 backdrop-blur-md shadow-lg">
                              <span className="text-[10px] font-bold text-brand-950 uppercase tracking-wide flex items-center gap-1.5">
                                <Clock size={12} />
                                Offer Pending
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="mb-4">
                          <h3 className={`text-xl font-semibold mb-1 group-hover:text-brand-400 transition-colors ${themeClasses.propertyTitle}`}>
                            {property.title}
                          </h3>
                          <p className={`text-sm ${themeClasses.propertyMeta}`}>{property.address}</p>
                        </div>

                        <div className={`flex items-center gap-6 py-4 border-y mb-4 ${themeClasses.propertyBorder}`}>
                          <div className="flex items-center gap-2">
                            <BedDouble size={16} className={themeClasses.iconColor} />
                            <span className={`text-sm font-medium ${themeClasses.propertyDetails}`}>{property.bedrooms} Beds</span>
                          </div>
                          <div className={`w-px h-8 ${themeClasses.propertyDivider}`}></div>
                          <div className="flex items-center gap-2">
                            <Bath size={16} className={themeClasses.iconColor} />
                            <span className={`text-sm font-medium ${themeClasses.propertyDetails}`}>{property.bathrooms} Baths</span>
                          </div>
                          <div className={`w-px h-8 ${themeClasses.propertyDivider}`}></div>
                          <div className="flex items-center gap-2">
                            <Maximize size={16} className={themeClasses.iconColor} />
                            <span className={`text-sm font-medium ${themeClasses.propertyDetails}`}>
                              {property.sqft.toLocaleString()} sqft
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-auto">
                          <span className={`text-xs font-medium ${themeClasses.propertyMeta}`}>Listed {property.listedDate}</span>
                          <button className={`text-sm font-medium hover:text-brand-400 flex items-center gap-1 transition-colors group/btn ${themeClasses.propertyTitle}`}>
                            View Details
                            <ArrowRight
                              size={16}
                              className="transition-transform group-hover/btn:translate-x-1"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Appointments Tab */}
            {activeTab === 'appointments' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className={`text-lg font-semibold tracking-tight ${themeClasses.headingText}`}>Upcoming Appointments</h2>
                  <button className="px-4 py-2 bg-brand-400 hover:bg-brand-500 text-brand-950 text-sm font-bold rounded-lg flex items-center gap-2 transition-all">
                    <Plus size={16} />
                    Schedule
                  </button>
                </div>

                <div className="space-y-4">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className={`border rounded-xl p-6 shadow-sm ${themeClasses.cardBg}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className={`text-lg font-semibold ${themeClasses.headingText}`}>{appointment.property}</h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              appointment.type === 'showing' ? 'bg-blue-500/10 text-blue-500' :
                              appointment.type === 'consultation' ? 'bg-purple-500/10 text-purple-500' :
                              'bg-green-500/10 text-green-500'
                            }`}>
                              {appointment.type}
                            </span>
                          </div>
                          <p className={`text-sm ${themeClasses.metaText} mb-2`}>Client: {appointment.client}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-2">
                              <Calendar size={16} className={themeClasses.iconColor} />
                              <span className={themeClasses.metaText}>{appointment.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock size={16} className={themeClasses.iconColor} />
                              <span className={themeClasses.metaText}>{appointment.time}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-3 py-2 bg-brand-400 hover:bg-brand-500 text-brand-950 text-xs font-bold rounded-lg transition-all">
                            Reschedule
                          </button>
                          <button className={`px-3 py-2 border rounded-lg text-xs font-medium transition-all ${themeClasses.buttonPrimary}`}>
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Messages Tab */}
            {activeTab === 'messages' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className={`text-lg font-semibold tracking-tight ${themeClasses.headingText}`}>Messages</h2>
                  <button className="px-4 py-2 bg-brand-400 hover:bg-brand-500 text-brand-950 text-sm font-bold rounded-lg flex items-center gap-2 transition-all">
                    <Plus size={16} />
                    Compose
                  </button>
                </div>

                <div className="space-y-3">
                  {messages.map((message) => (
                    <div key={message.id} className={`border rounded-xl p-5 shadow-sm transition-all cursor-pointer ${themeClasses.cardBg} ${!message.read ? 'bg-brand-50/5' : ''}`}>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                          {message.avatar ? (
                            <Image src={message.avatar} alt={message.from} width={48} height={48} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-tr from-brand-400 to-brand-500 flex items-center justify-center text-white font-bold">
                              {message.from.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <div>
                              <h3 className={`text-sm font-semibold ${themeClasses.headingText}`}>{message.from}</h3>
                              <p className={`text-sm ${!message.read ? 'font-semibold' : ''} ${themeClasses.headingText}`}>{message.subject}</p>
                            </div>
                            <span className={`text-xs ${themeClasses.metaText}`}>{message.timestamp}</span>
                          </div>
                          <p className={`text-sm ${themeClasses.metaText} line-clamp-2`}>{message.preview}</p>
                        </div>
                        {!message.read && (
                          <div className="w-2 h-2 rounded-full bg-brand-400 flex-shrink-0 mt-2"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Performance Tab */}
            {activeTab === 'performance' && (
              <div className="space-y-8">
                {/* Performance Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className={`border rounded-xl p-6 shadow-sm ${themeClasses.cardBg}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                        <TrendingUp size={24} className="text-green-500" />
                      </div>
                      <h3 className={`text-sm font-semibold ${themeClasses.headingText}`}>Sales This Month</h3>
                    </div>
                    <p className={`text-3xl font-bold ${themeClasses.headingText}`}>$2.4M</p>
                    <p className="text-sm text-green-500 mt-2">+25% from last month</p>
                  </div>

                  <div className={`border rounded-xl p-6 shadow-sm ${themeClasses.cardBg}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <BarChart3 size={24} className="text-blue-500" />
                      </div>
                      <h3 className={`text-sm font-semibold ${themeClasses.headingText}`}>Avg. Deal Size</h3>
                    </div>
                    <p className={`text-3xl font-bold ${themeClasses.headingText}`}>$625K</p>
                    <p className="text-sm text-blue-500 mt-2">Industry avg: $425K</p>
                  </div>

                  <div className={`border rounded-xl p-6 shadow-sm ${themeClasses.cardBg}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-brand-500/10 flex items-center justify-center">
                        <Award size={24} className="text-brand-500" />
                      </div>
                      <h3 className={`text-sm font-semibold ${themeClasses.headingText}`}>Success Rate</h3>
                    </div>
                    <p className={`text-3xl font-bold ${themeClasses.headingText}`}>87%</p>
                    <p className="text-sm text-brand-500 mt-2">Top 10% performer</p>
                  </div>
                </div>

                {/* Achievements */}
                <div className={`border rounded-xl p-6 shadow-sm ${themeClasses.cardBg}`}>
                  <h3 className={`text-lg font-semibold mb-6 ${themeClasses.headingText}`}>Achievements & Awards</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                        <Trophy size={28} className="text-brand-500" />
                      </div>
                      <div>
                        <h4 className={`text-sm font-semibold ${themeClasses.headingText}`}>Top Seller 2023</h4>
                        <p className={`text-xs ${themeClasses.metaText} mt-1`}>Ranked #1 in sales volume for 2023</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                        <Star size={28} className="text-blue-500" />
                      </div>
                      <div>
                        <h4 className={`text-sm font-semibold ${themeClasses.headingText}`}>5-Star Rating</h4>
                        <p className={`text-xs ${themeClasses.metaText} mt-1`}>Perfect client satisfaction score</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                        <Zap size={28} className="text-green-500" />
                      </div>
                      <div>
                        <h4 className={`text-sm font-semibold ${themeClasses.headingText}`}>Fast Responder</h4>
                        <p className={`text-xs ${themeClasses.metaText} mt-1`}>Average response time under 2 hours</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                        <BadgeCheck size={28} className="text-purple-500" />
                      </div>
                      <div>
                        <h4 className={`text-sm font-semibold ${themeClasses.headingText}`}>Verified Professional</h4>
                        <p className={`text-xs ${themeClasses.metaText} mt-1`}>Licensed and certified real estate agent</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
