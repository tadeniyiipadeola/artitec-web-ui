'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/customer/AuthContext';
import { useTheme } from '@/contexts/customer/ThemeContext';
import Image from 'next/image';
import {
  MapPin,
  Briefcase,
  Mail,
  Phone,
  Calendar,
  Award,
  Building2,
  LinkedinIcon,
  Share2,
  MessageCircle,
  CheckCircle,
  Edit2,
  Save,
  X,
  Plus,
  Trash2,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { TabLink } from '@/components/customer/profile';
import UserProfileSideNav from '@/components/UserProfileSideNav';
import MobileBottomNav from '@/components/MobileBottomNav';
import { usersService } from '@/services/api/users.service';
import { buildersService } from '@/services/api/builders.service';
import { corporateProfileService } from '@/services/api/corporate-profile.service';

// Type definitions
interface CorporateProfile {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  department: string;
  yearsWithCompany: number;
  bio: string;
  avatar: string;
  coverImages: string[];
  expertise: string[];
  education: Array<{
    degree: string;
    school: string;
    year: string;
  }>;
  achievements: string[];
  linkedin?: string;
  joinedDate: string;
  isVerified: boolean;
}

// Mock data fallback (for development/demo)
const mockProfileData: CorporateProfile = {
  id: 'USR-KELLE-GANDY',
  name: 'Kelle Gandy',
  title: 'Corporate Management',
  company: 'Perry Homes',
  avatar: '/artitec-logo.png',
  coverImages: [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=400&fit=crop',
    'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=400&fit=crop',
  ],
  email: 'kelle.gandy@perryhomes.com',
  phone: '(281) 555-0123',
  location: 'Houston, TX',
  department: 'Corporate Operations',
  yearsWithCompany: 12,
  bio: 'Experienced corporate management professional with over 12 years at Perry Homes, specializing in operational excellence, strategic planning, and team development.',
  expertise: [
    'Strategic Planning',
    'Operations Management',
    'Team Leadership',
    'Process Optimization',
    'Stakeholder Relations',
    'Project Management'
  ],
  education: [
    {
      degree: 'MBA in Business Administration',
      school: 'University of Houston',
      year: '2011'
    },
    {
      degree: 'Bachelor of Science in Management',
      school: 'Texas A&M University',
      year: '2007'
    }
  ],
  achievements: [
    'Led operational transformation initiative resulting in 30% efficiency improvement',
    'Recipient of Perry Homes Leadership Excellence Award (2020)',
    'Established company-wide best practices framework',
    'Mentored over 50 team members across departments'
  ],
  linkedin: 'https://linkedin.com/in/kelle-gandy',
  joinedDate: 'October 2012',
  isVerified: true,
};

// Transform API data to component format
const transformProfileData = (userData: any, corporateProfile: any): CorporateProfile => {
  return {
    id: userData.user_id || userData.public_id || userData.id,
    name: userData.name || `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || 'User',
    title: corporateProfile?.title || 'Corporate Management',
    company: corporateProfile?.company || '',
    email: userData.email || '',
    phone: userData.phone_e164 || userData.phone || '',
    location: userData.location || corporateProfile?.company || '',
    department: corporateProfile?.department || '',
    yearsWithCompany: corporateProfile?.years_with_company || 0,
    bio: corporateProfile?.bio || '',
    avatar: userData.avatar || '/artitec-logo.png',
    coverImages: corporateProfile?.cover_images || [],
    expertise: corporateProfile?.expertise?.map((e: any) => e.skill) || [],
    education: corporateProfile?.education?.map((e: any) => ({
      degree: e.degree,
      school: e.school,
      year: e.year
    })) || [],
    achievements: corporateProfile?.achievements?.map((a: any) => a.achievement) || [],
    linkedin: corporateProfile?.linkedin_url,
    joinedDate: userData.created_at ? new Date(userData.created_at).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    }) : 'Recently',
    isVerified: userData.is_email_verified || false,
  };
};

export default function CorporateManagementProfilePage() {
  const params = useParams();
  const profileId = params.id as string;
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('about');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // Theme classes
  const themeClasses = {
    mainBg: theme === 'light' ? 'bg-white' : 'bg-black',
    containerBg: theme === 'light' ? 'bg-gray-50' : 'bg-zinc-950',
    coverGradient: theme === 'light'
      ? 'bg-gradient-to-t from-gray-50/40 via-gray-50/10 to-transparent'
      : 'bg-gradient-to-t from-zinc-950/40 via-zinc-950/10 to-transparent',
    avatarRing: theme === 'light' ? 'bg-white' : 'bg-zinc-950',
    avatarBg: theme === 'light' ? 'bg-gray-900' : 'bg-zinc-800',
    headingText: theme === 'light' ? 'text-gray-900' : 'text-white',
    bodyText: theme === 'light' ? 'text-gray-600' : 'text-zinc-400',
    metaText: theme === 'light' ? 'text-gray-500' : 'text-zinc-500',
    cardBg: theme === 'light' ? 'bg-white border-gray-200' : 'bg-zinc-900/50 border-zinc-800',
    tabBorder: theme === 'light' ? 'border-gray-200' : 'border-zinc-800',
    tabBg: theme === 'light' ? 'bg-white/95' : 'bg-zinc-950/95',
    buttonPrimary: theme === 'light'
      ? 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700'
      : 'bg-zinc-800 hover:bg-zinc-700 border-zinc-700 text-zinc-200',
    inputBg: theme === 'light' ? 'bg-white' : 'bg-zinc-900',
    inputBorder: theme === 'light' ? 'border-gray-200' : 'border-zinc-700',
    inputText: theme === 'light' ? 'text-gray-900' : 'text-zinc-100',
  };

  // Edit mode states
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [editedBio, setEditedBio] = useState('');
  const [isEditingExpertise, setIsEditingExpertise] = useState(false);
  const [editedExpertise, setEditedExpertise] = useState<string[]>([]);
  const [newExpertise, setNewExpertise] = useState('');
  const [isEditingAchievements, setIsEditingAchievements] = useState(false);
  const [editedAchievements, setEditedAchievements] = useState<string[]>([]);
  const [newAchievement, setNewAchievement] = useState('');
  const [isEditingEducation, setIsEditingEducation] = useState(false);
  const [editedEducation, setEditedEducation] = useState<Array<{degree: string; school: string; year: string}>>([]);
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [editedContact, setEditedContact] = useState({
    email: '',
    phone: '',
    location: '',
    department: '',
    linkedin: ''
  });

  // Fetch corporate profile data (includes user data)
  const {
    data: corporateUser,
    isLoading,
    error
  } = useQuery({
    queryKey: ['corporate-profile', profileId],
    queryFn: async () => {
      try {
        return await corporateProfileService.getCorporateProfile(profileId);
      } catch (err: any) {
        console.error('Failed to fetch corporate profile:', err);
        throw err;
      }
    },
  });

  // Transform API data to component format
  const profile = useMemo(() => {
    return corporateUser ? transformProfileData(corporateUser, corporateUser.corporate_profile) : null;
  }, [corporateUser]);

  // Check if viewing own profile (Edit Mode vs View Mode)
  const isOwnProfile = user && profile && (user.id === profile.id || user.public_id === profile.id);

  // Fetch builders data (for corporate management users)
  const { data: buildersData = [] } = useQuery({
    queryKey: ['builders'],
    queryFn: async () => {
      try {
        const response = await buildersService.getBuilders(1, 100);
        return response.builders || [];
      } catch (err) {
        console.warn('Could not fetch builders:', err);
        return [];
      }
    },
    enabled: user?.role === 'corporate_management',
    placeholderData: [],
  });

  // Mutations for updating corporate profile
  const updateProfileMutation = useMutation({
    mutationFn: (data: any) => corporateProfileService.updateCorporateProfile(profileId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['corporate-profile', profileId] });
    },
  });

  const updateExpertiseMutation = useMutation({
    mutationFn: (expertise: string[]) =>
      corporateProfileService.updateExpertise(profileId, {
        expertise: expertise.map((skill, index) => ({ skill, display_order: index }))
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['corporate-profile', profileId] });
    },
  });

  const updateEducationMutation = useMutation({
    mutationFn: (education: Array<{degree: string; school: string; year: string}>) =>
      corporateProfileService.updateEducation(profileId, {
        education: education.map((edu, index) => ({
          ...edu,
          display_order: index
        }))
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['corporate-profile', profileId] });
    },
  });

  const updateAchievementsMutation = useMutation({
    mutationFn: (achievements: string[]) =>
      corporateProfileService.updateAchievements(profileId, {
        achievements: achievements.map((achievement, index) => ({
          achievement,
          display_order: index
        }))
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['corporate-profile', profileId] });
    },
  });

  // Transform builders data to BuilderLocation format for sidebar
  const builderLocations = buildersData?.map(builder => ({
    id: builder.id,
    name: builder.companyName || builder.displayName || 'Builder',
    location: builder.displayName || builder.companyName || 'Location',
    avatar: builder.logo || builder.profileImage,
  })) || undefined;

  // Initialize edited fields when profile loads
  useEffect(() => {
    if (profile) {
      setEditedBio(profile.bio || '');
      setEditedExpertise(profile.expertise || []);
      setEditedAchievements(profile.achievements || []);
      setEditedEducation(profile.education || []);
      setEditedContact({
        email: profile.email || '',
        phone: profile.phone || '',
        location: profile.location || '',
        department: profile.department || '',
        linkedin: profile.linkedin || ''
      });
    }
  }, [profile]);

  // Auto-rotate cover images - ALL HOOKS MUST BE AT THE TOP before any early returns
  useEffect(() => {
    if (profile && profile.coverImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) =>
          prev === profile.coverImages.length - 1 ? 0 : prev + 1
        );
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [profile]);

  // Save bio function
  const handleSaveBio = async () => {
    try {
      await updateProfileMutation.mutateAsync({ bio: editedBio });
      setIsEditingBio(false);
    } catch (error) {
      console.error('Error saving bio:', error);
      alert('Failed to save bio. Please try again.');
    }
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setEditedBio(profile?.bio || '');
    setIsEditingBio(false);
  };

  // Expertise handlers
  const handleAddExpertise = () => {
    if (newExpertise.trim()) {
      setEditedExpertise([...editedExpertise, newExpertise.trim()]);
      setNewExpertise('');
    }
  };

  const handleRemoveExpertise = (index: number) => {
    setEditedExpertise(editedExpertise.filter((_, i) => i !== index));
  };

  const handleSaveExpertise = async () => {
    try {
      await updateExpertiseMutation.mutateAsync(editedExpertise);
      setIsEditingExpertise(false);
    } catch (error) {
      console.error('Error saving expertise:', error);
      alert('Failed to save expertise. Please try again.');
    }
  };

  // Achievements handlers
  const handleAddAchievement = () => {
    if (newAchievement.trim()) {
      setEditedAchievements([...editedAchievements, newAchievement.trim()]);
      setNewAchievement('');
    }
  };

  const handleRemoveAchievement = (index: number) => {
    setEditedAchievements(editedAchievements.filter((_, i) => i !== index));
  };

  const handleSaveAchievements = async () => {
    try {
      await updateAchievementsMutation.mutateAsync(editedAchievements);
      setIsEditingAchievements(false);
    } catch (error) {
      console.error('Error saving achievements:', error);
      alert('Failed to save achievements. Please try again.');
    }
  };

  // Education handlers
  const handleAddEducation = () => {
    setEditedEducation([...editedEducation, { degree: '', school: '', year: '' }]);
  };

  const handleUpdateEducation = (index: number, field: string, value: string) => {
    const updated = [...editedEducation];
    updated[index] = { ...updated[index], [field]: value };
    setEditedEducation(updated);
  };

  const handleRemoveEducation = (index: number) => {
    setEditedEducation(editedEducation.filter((_, i) => i !== index));
  };

  const handleSaveEducation = async () => {
    try {
      await updateEducationMutation.mutateAsync(editedEducation);
      setIsEditingEducation(false);
    } catch (error) {
      console.error('Error saving education:', error);
      alert('Failed to save education. Please try again.');
    }
  };

  // Contact handlers
  const handleSaveContact = async () => {
    try {
      await updateProfileMutation.mutateAsync({
        department: editedContact.department,
        linkedin_url: editedContact.linkedin,
      });
      setIsEditingContact(false);
    } catch (error) {
      console.error('Error saving contact:', error);
      alert('Failed to save contact information. Please try again.');
    }
  };

  // NOW we can have early returns - all hooks are above this point

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Profile</h1>
          <p className="text-gray-600">Unable to load profile data. Please try again later.</p>
        </div>
      </div>
    );
  }

  // Not found state
  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Profile Not Found</h1>
          <p className="text-gray-600">The requested profile could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      {/* Sidebar Navigation */}
      <UserProfileSideNav
        user={user || {
          id: profile.id,
          name: profile.name,
          email: profile.email,
          avatar: profile.avatar,
          role: 'corporate_management',
        }}
        currentProfile={{
          id: profile.id,
          name: profile.name,
          title: profile.title,
          avatar: profile.avatar,
          email: profile.email,
        }}
        profileActive={true}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        builderLocations={builderLocations}
      />

      {/* Main Content */}
      <div className={`flex-1 flex flex-col min-w-0 ${themeClasses.containerBg}`}>
        <main className={`flex-1 flex flex-col h-full overflow-hidden ${themeClasses.mainBg} relative`}>
          <div className="flex-1 overflow-y-auto">
          {/* Cover Section */}
          <div className="relative h-96 bg-gradient-to-r from-slate-900 via-[#1e293b] to-slate-800 border-b-2 border-brand-400 overflow-hidden group">
            {/* Cover Image Carousel */}
            {profile.coverImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  index === currentImageIndex ? 'opacity-60' : 'opacity-0'
                }`}
              >
                <Image
                  src={image}
                  alt={`${profile.name} cover ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            ))}

            {/* Carousel Navigation Arrows */}
            {profile.coverImages && profile.coverImages.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImageIndex((prev) =>
                    prev === 0 ? profile.coverImages.length - 1 : prev - 1
                  )}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white p-3 rounded-full border border-white/20 transition-all opacity-0 group-hover:opacity-100 z-20 pointer-events-auto"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={() => setCurrentImageIndex((prev) =>
                    prev === profile.coverImages.length - 1 ? 0 : prev + 1
                  )}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white p-3 rounded-full border border-white/20 transition-all opacity-0 group-hover:opacity-100 z-20 pointer-events-auto"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            {/* Carousel Dots Indicator */}
            {profile.coverImages && profile.coverImages.length > 1 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {profile.coverImages.map((_: any, index: number) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`transition-all rounded-full pointer-events-auto ${
                      index === currentImageIndex
                        ? 'w-8 h-2 bg-white'
                        : 'w-2 h-2 bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Notification and Settings Icons - Top Right */}
            <div className="absolute top-4 right-4 flex gap-2 z-30 pointer-events-auto">
              {/* Notification Icon */}
              <button
                onClick={() => router.push('/activity')}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors relative"
                title="Notifications"
              >
                <Bell size={16} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-black/40" />
              </button>

              {/* Corporate Management Icon */}
              {user?.id && (
                <button
                  onClick={() => router.push(`/profile/builder/${user.id}`)}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
                  title="Builder Profile"
                >
                  <Briefcase size={16} />
                </button>
              )}

              {/* Settings Icon */}
              <button
                onClick={() => setShowSettingsModal(true)}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
                title="Settings"
              >
                <Settings size={16} />
              </button>
            </div>

            {/* Gradient Overlay */}
            <div className={`absolute inset-0 ${themeClasses.coverGradient} pointer-events-none`} />
          </div>

          {/* Profile Header */}
          <div className="max-w-6xl mx-auto px-6 pb-6">
            <div className="relative -mt-16 lg:-mt-6 mb-6 flex flex-col items-center lg:flex-row lg:items-end gap-6">
              {/* Avatar */}
              <div className="relative group z-20">
                <div className={`relative w-28 h-28 lg:w-36 lg:h-36 rounded-full ${themeClasses.avatarRing} ring-4 ${theme === 'light' ? 'ring-white' : 'ring-zinc-950'} p-1 shadow-xl shadow-slate-200/50`}>
                  <div className="w-full h-full rounded-full overflow-hidden bg-gray-100 relative">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                {profile.isVerified && (
                  <div
                    className="absolute bottom-2 right-1 w-6 h-6 lg:w-10 lg:h-10 flex items-center justify-center"
                    title="Verified"
                  >
                    <svg className="w-full h-full text-green-600 drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-1 pb-1">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="text-center lg:text-left">
                    <h1 className={`text-2xl lg:text-3xl font-bold ${themeClasses.headingText} tracking-tight mb-2`}>
                      {profile.name}
                    </h1>
                    <div className="flex flex-col gap-1.5 items-center lg:items-start">
                      <div className={`flex flex-wrap items-center gap-3 text-sm font-medium ${themeClasses.metaText}`}>
                        <div className="flex items-center gap-1.5">
                          <Briefcase size={14} />
                          <span>{profile.title}</span>
                        </div>
                        <div className="w-1 h-1 bg-slate-300 rounded-full" />
                        <div className="flex items-center gap-1.5">
                          <Building2 size={14} />
                          <span>{profile.company}</span>
                        </div>
                        <div className="w-1 h-1 bg-slate-300 rounded-full" />
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} />
                          <span>{profile.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-center lg:justify-start gap-3">
                    {isOwnProfile ? (
                      <>
                        <button className="px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 rounded-md text-gray-700 font-medium text-sm flex items-center gap-2 transition-colors">
                          <Share2 size={16} />
                          Share Profile
                        </button>
                        <button
                          onClick={() => setActiveTab('about')}
                          className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-md font-medium text-sm flex items-center gap-2 transition-colors"
                        >
                          <Edit2 size={16} />
                          Edit Profile
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 rounded-md text-gray-700 font-medium text-sm flex items-center gap-2 transition-colors">
                          <Share2 size={16} />
                          Share
                        </button>
                        <button className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-md font-medium text-sm flex items-center gap-2 transition-colors">
                          <MessageCircle size={16} />
                          Message
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className={`border-b ${themeClasses.tabBorder} mb-8 sticky top-0 ${themeClasses.tabBg} backdrop-blur z-20 max-w-6xl mx-auto px-6`}>
            <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
              <TabLink active={activeTab === 'about'} onClick={() => setActiveTab('about')} theme={theme}>
                About
              </TabLink>
              <TabLink active={activeTab === 'experience'} onClick={() => setActiveTab('experience')} theme={theme}>
                Experience
              </TabLink>
              <TabLink active={activeTab === 'contact'} onClick={() => setActiveTab('contact')} theme={theme}>
                Contact
              </TabLink>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'about' && (
            <div className="max-w-6xl mx-auto px-6 pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Bio */}
                  <div className={`rounded-2xl border p-6 shadow-sm ${themeClasses.cardBg}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className={`text-lg font-bold ${themeClasses.headingText}`}>About</h2>
                      {isOwnProfile && !isEditingBio && (
                        <button
                          onClick={() => setIsEditingBio(true)}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-brand-600 hover:bg-gray-50 rounded-md transition-colors"
                        >
                          <Edit2 size={16} />
                          Edit
                        </button>
                      )}
                    </div>

                    {isEditingBio ? (
                      <div className="space-y-3">
                        <textarea
                          value={editedBio}
                          onChange={(e) => setEditedBio(e.target.value)}
                          className="w-full min-h-[150px] p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-400 focus:border-transparent resize-none text-gray-700"
                          placeholder="Tell us about yourself..."
                        />
                        <div className="flex items-center gap-2">
                          <button
                            onClick={handleSaveBio}
                            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md text-sm font-medium transition-colors"
                          >
                            <Save size={16} />
                            Save
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium transition-colors"
                          >
                            <X size={16} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
                    )}
                  </div>

                  {/* Achievements */}
                  <div className={`rounded-2xl border p-6 shadow-sm ${themeClasses.cardBg}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className={`text-lg font-bold ${themeClasses.headingText} flex items-center gap-2`}>
                        <Award size={20} className="text-yellow-500" />
                        Key Achievements
                      </h2>
                      {isOwnProfile && !isEditingAchievements && (
                        <button
                          onClick={() => setIsEditingAchievements(true)}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-brand-600 hover:bg-gray-50 rounded-md transition-colors"
                        >
                          <Edit2 size={16} />
                          Edit
                        </button>
                      )}
                    </div>

                    {isEditingAchievements ? (
                      <div className="space-y-3">
                        <ul className="space-y-2 mb-3">
                          {editedAchievements.map((achievement, index) => (
                            <li key={index} className="flex items-start gap-2 p-2 bg-gray-50 rounded-md">
                              <span className="flex-1 text-gray-700 text-sm">{achievement}</span>
                              <button
                                onClick={() => handleRemoveAchievement(index)}
                                className="text-gray-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </li>
                          ))}
                        </ul>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={newAchievement}
                            onChange={(e) => setNewAchievement(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleAddAchievement()}
                            placeholder="Add new achievement..."
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent text-sm"
                          />
                          <button
                            onClick={handleAddAchievement}
                            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm font-medium"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            onClick={handleSaveAchievements}
                            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md text-sm font-medium"
                          >
                            <Save size={16} />
                            Save
                          </button>
                          <button
                            onClick={() => {
                              setEditedAchievements(profile.achievements);
                              setIsEditingAchievements(false);
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium"
                          >
                            <X size={16} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <ul className="space-y-3">
                        {profile.achievements.map((achievement, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Education */}
                  <div className={`rounded-2xl border p-6 shadow-sm ${themeClasses.cardBg}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className={`text-lg font-bold ${themeClasses.headingText}`}>Education</h2>
                      {isOwnProfile && !isEditingEducation && (
                        <button
                          onClick={() => setIsEditingEducation(true)}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-brand-600 hover:bg-gray-50 rounded-md transition-colors"
                        >
                          <Edit2 size={16} />
                          Edit
                        </button>
                      )}
                    </div>

                    {isEditingEducation ? (
                      <div className="space-y-4">
                        {editedEducation.map((edu, index) => (
                          <div key={index} className="p-4 bg-gray-50 rounded-lg space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-700">Entry {index + 1}</span>
                              <button
                                onClick={() => handleRemoveEducation(index)}
                                className="text-gray-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <input
                              type="text"
                              value={edu.degree}
                              onChange={(e) => handleUpdateEducation(index, 'degree', e.target.value)}
                              placeholder="Degree"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent text-sm"
                            />
                            <input
                              type="text"
                              value={edu.school}
                              onChange={(e) => handleUpdateEducation(index, 'school', e.target.value)}
                              placeholder="School"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent text-sm"
                            />
                            <input
                              type="text"
                              value={edu.year}
                              onChange={(e) => handleUpdateEducation(index, 'year', e.target.value)}
                              placeholder="Year"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent text-sm"
                            />
                          </div>
                        ))}
                        <button
                          onClick={handleAddEducation}
                          className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-brand-400 hover:text-brand-600 transition-colors flex items-center justify-center gap-2"
                        >
                          <Plus size={16} />
                          Add Education
                        </button>
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            onClick={handleSaveEducation}
                            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md text-sm font-medium"
                          >
                            <Save size={16} />
                            Save
                          </button>
                          <button
                            onClick={() => {
                              setEditedEducation(profile.education);
                              setIsEditingEducation(false);
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium"
                          >
                            <X size={16} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {profile.education.map((edu, index) => (
                          <div key={index} className="border-l-2 border-brand-400 pl-4">
                            <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                            <p className="text-sm text-gray-600">{edu.school}</p>
                            <p className="text-xs text-gray-500 mt-1">{edu.year}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Expertise */}
                  <div className={`rounded-2xl border p-6 shadow-sm ${themeClasses.cardBg}`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`font-bold ${themeClasses.headingText}`}>Areas of Expertise</h3>
                      {isOwnProfile && !isEditingExpertise && (
                        <button
                          onClick={() => setIsEditingExpertise(true)}
                          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-brand-600 hover:bg-gray-50 rounded-md transition-colors"
                        >
                          <Edit2 size={16} />
                          Edit
                        </button>
                      )}
                    </div>

                    {isEditingExpertise ? (
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {editedExpertise.map((skill, index) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium flex items-center gap-2"
                            >
                              {skill}
                              <button
                                onClick={() => handleRemoveExpertise(index)}
                                className="hover:text-red-600"
                              >
                                <X size={14} />
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={newExpertise}
                            onChange={(e) => setNewExpertise(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleAddExpertise()}
                            placeholder="Add new skill..."
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent text-sm"
                          />
                          <button
                            onClick={handleAddExpertise}
                            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm font-medium"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            onClick={handleSaveExpertise}
                            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md text-sm font-medium"
                          >
                            <Save size={16} />
                            Save
                          </button>
                          <button
                            onClick={() => {
                              setEditedExpertise(profile.expertise);
                              setIsEditingExpertise(false);
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium"
                          >
                            <X size={16} />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {profile.expertise.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Quick Info */}
                  <div className={`rounded-2xl border p-6 shadow-sm ${themeClasses.cardBg}`}>
                    <h3 className={`font-bold ${themeClasses.headingText} mb-4`}>Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Building2 size={16} className="text-gray-400 mt-0.5" />
                        <div className="text-sm">
                          <p className="text-gray-500">Department</p>
                          <p className="text-gray-900 font-medium">{profile.department}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Calendar size={16} className="text-gray-400 mt-0.5" />
                        <div className="text-sm">
                          <p className="text-gray-500">Joined</p>
                          <p className="text-gray-900 font-medium">{profile.joinedDate}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Award size={16} className="text-gray-400 mt-0.5" />
                        <div className="text-sm">
                          <p className="text-gray-500">Tenure</p>
                          <p className="text-gray-900 font-medium">{profile.yearsWithCompany} years</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Social Links */}
                  {profile.linkedin && (
                    <div className={`rounded-2xl border p-6 shadow-sm ${themeClasses.cardBg}`}>
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0077B5] hover:bg-[#006399] text-white rounded-md text-sm font-medium transition-colors"
                      >
                        <LinkedinIcon size={16} />
                        View LinkedIn Profile
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="max-w-6xl mx-auto px-6 pb-12">
              <div className={`rounded-2xl border p-8 shadow-sm ${themeClasses.cardBg}`}>
                <h2 className={`text-2xl font-bold ${themeClasses.headingText} mb-6`}>Professional Experience</h2>

                <div className="space-y-8">
                  <div className="border-l-4 border-brand-400 pl-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className={`text-lg font-bold ${themeClasses.headingText}`}>{profile.title}</h3>
                        <p className={`${themeClasses.bodyText} font-medium`}>{profile.company}</p>
                      </div>
                      <span className={`text-sm ${themeClasses.metaText}`}>{profile.joinedDate} - Present</span>
                    </div>
                    <p className={`${themeClasses.bodyText} mt-3 leading-relaxed`}>
                      Leading corporate operations and strategic initiatives for one of Texas's premier home builders.
                      Responsible for operational excellence, team development, and cross-functional collaboration across
                      multiple departments and communities.
                    </p>
                    <div className="mt-4">
                      <h4 className={`font-semibold ${themeClasses.headingText} mb-2`}>Key Responsibilities:</h4>
                      <ul className="space-y-2">
                        <li className={`flex items-start gap-2 ${themeClasses.bodyText}`}>
                          <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Strategic planning and execution of corporate initiatives</span>
                        </li>
                        <li className={`flex items-start gap-2 ${themeClasses.bodyText}`}>
                          <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Operations management across multiple business units</span>
                        </li>
                        <li className={`flex items-start gap-2 ${themeClasses.bodyText}`}>
                          <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Team leadership and professional development</span>
                        </li>
                        <li className={`flex items-start gap-2 ${themeClasses.bodyText}`}>
                          <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                          <span>Process optimization and efficiency improvements</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="max-w-6xl mx-auto px-6 pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Contact Information */}
                <div className={`rounded-2xl border p-8 shadow-sm ${themeClasses.cardBg}`}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className={`text-2xl font-bold ${themeClasses.headingText}`}>Contact Information</h2>
                    {isOwnProfile && !isEditingContact && (
                      <button
                        onClick={() => setIsEditingContact(true)}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-brand-600 hover:bg-gray-50 rounded-md transition-colors"
                      >
                        <Edit2 size={16} />
                        Edit
                      </button>
                    )}
                  </div>

                  {isEditingContact ? (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          value={editedContact.email}
                          onChange={(e) => setEditedContact({ ...editedContact, email: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <input
                          type="tel"
                          value={editedContact.phone}
                          onChange={(e) => setEditedContact({ ...editedContact, phone: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                        <input
                          type="text"
                          value={editedContact.location}
                          onChange={(e) => setEditedContact({ ...editedContact, location: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                        <input
                          type="text"
                          value={editedContact.department}
                          onChange={(e) => setEditedContact({ ...editedContact, department: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn URL</label>
                        <input
                          type="url"
                          value={editedContact.linkedin}
                          onChange={(e) => setEditedContact({ ...editedContact, linkedin: e.target.value })}
                          placeholder="https://linkedin.com/in/..."
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-400 focus:border-transparent"
                        />
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <button
                          onClick={handleSaveContact}
                          className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md text-sm font-medium"
                        >
                          <Save size={16} />
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setEditedContact({
                              email: profile.email,
                              phone: profile.phone,
                              location: profile.location,
                              department: profile.department,
                              linkedin: profile.linkedin || ''
                            });
                            setIsEditingContact(false);
                          }}
                          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium"
                        >
                          <X size={16} />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <Mail size={20} className="text-gray-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Email</p>
                          <a
                            href={`mailto:${profile.email}`}
                            className="text-gray-900 font-medium hover:text-brand-500 transition-colors"
                          >
                            {profile.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <Phone size={20} className="text-gray-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Phone</p>
                          <a
                            href={`tel:${profile.phone.replace(/[^0-9]/g, '')}`}
                            className="text-gray-900 font-medium hover:text-brand-500 transition-colors"
                          >
                            {profile.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <MapPin size={20} className="text-gray-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Location</p>
                          <p className="text-gray-900 font-medium">{profile.location}</p>
                        </div>
                      </div>

                      {profile.linkedin && (
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                            <LinkedinIcon size={20} className="text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">LinkedIn</p>
                            <a
                              href={profile.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-900 font-medium hover:text-brand-500 transition-colors"
                            >
                              View Profile
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Contact Form */}
                <div className={`rounded-2xl border p-8 shadow-sm ${themeClasses.cardBg}`}>
                  <h2 className={`text-2xl font-bold ${themeClasses.headingText} mb-6`}>Send a Message</h2>

                  <form className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
                        placeholder="Your message..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-md font-medium transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation - Shows only on mobile */}
      <MobileBottomNav user={user} />
    </div>
  );
}
