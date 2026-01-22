'use client';

/**
 * REUSABLE PROFILE LAYOUT COMPONENT
 * Captures the Community Profile page design structure
 * - Cover image/video carousel with gradient overlay
 * - Profile header with avatar, name, metadata
 * - Tab navigation with sticky positioning
 * - Consistent padding and spacing (max-w-6xl, px-6, pb-12)
 * - Theme support (light/dark)
 */

import { ReactNode, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Camera,
  Upload,
  Film,
  X,
  ImageIcon,
  ChevronLeft,
  ChevronRight,
  Play,
  Share2,
  CheckCircle,
  MoreHorizontal,
  Globe,
} from 'lucide-react';

// Theme configuration type
export type ProfileTheme = 'light' | 'dark';

// Theme classes
export const getThemeClasses = (theme: ProfileTheme = 'light') => ({
  mainBg: theme === 'light' ? 'bg-white' : 'bg-black',
  containerBg: theme === 'light' ? 'bg-gray-50' : 'bg-zinc-950',
  coverGradient: theme === 'light'
    ? 'bg-gradient-to-t from-gray-50/40 via-gray-50/10 to-transparent'
    : 'bg-gradient-to-t from-zinc-950/40 via-zinc-950/10 to-transparent',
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
});

// Profile Header Props
export interface ProfileHeaderProps {
  name: string;
  tagline?: string;
  metadata?: Array<{ icon?: ReactNode; text: string }>;
  avatar: string;
  coverImages?: string[];
  coverVideo?: string;
  coverType?: 'images' | 'video';
  isVerified?: boolean;
  canEdit?: boolean;
  onProfileImageChange?: (file: File) => void;
  onCoverImagesChange?: (files: FileList) => void;
  onCoverVideoChange?: (file: File) => void;
  actions?: ReactNode;
  theme?: ProfileTheme;
}

// Profile Layout Props
export interface ProfileLayoutProps {
  header: ProfileHeaderProps;
  tabs: ReactNode;
  children: ReactNode;
  sideNav?: ReactNode;
  theme?: ProfileTheme;
}

export function ProfileLayout({ header, tabs, children, sideNav, theme = 'light' }: ProfileLayoutProps) {
  const themeClasses = getThemeClasses(theme);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      {sideNav && sideNav}

      {/* Main Content */}
      <div className={`flex-1 flex flex-col min-w-0 ${themeClasses.containerBg}`}>
        <main className={`flex-1 flex flex-col h-full overflow-hidden ${themeClasses.mainBg} relative`}>
          <div className="flex-1 overflow-y-auto">
            {/* Profile Header */}
            <ProfileHeader {...header} theme={theme} />

            {/* Tabs */}
            <div className="max-w-6xl mx-auto px-6 pb-12">
              <div className={`border-b ${themeClasses.tabBorder} mb-8 sticky top-0 ${themeClasses.tabBg} backdrop-blur z-20`}>
                <div className="flex items-center gap-8 overflow-x-auto no-scrollbar">
                  {tabs}
                </div>
              </div>

              {/* Tab Content */}
              {children}
            </div>

            {/* Footer Spacer */}
            <div className="h-12" />
          </div>
        </main>
      </div>
    </div>
  );
}

function ProfileHeader({
  name,
  tagline,
  metadata,
  avatar,
  coverImages = [],
  coverVideo,
  coverType = 'images',
  isVerified = false,
  canEdit = false,
  onProfileImageChange,
  onCoverImagesChange,
  onCoverVideoChange,
  actions,
  theme = 'light',
}: ProfileHeaderProps) {
  const themeClasses = getThemeClasses(theme);
  const [coverSlideIndex, setCoverSlideIndex] = useState(0);
  const [showCarousel, setShowCarousel] = useState(coverType === 'images');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [coverImagesState, setCoverImagesState] = useState<string[]>(coverImages);
  const [selectedCoverFiles, setSelectedCoverFiles] = useState<File[]>([]);
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);

  const profileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
        onProfileImageChange?.(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setSelectedCoverFiles(Array.from(files));
      const newImages: string[] = [];
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          if (newImages.length === files.length) {
            setCoverImagesState(newImages);
            setShowCarousel(true);
          }
        };
        reader.readAsDataURL(file);
      });
      onCoverImagesChange?.(files);
    }
  };

  const handleCoverVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedVideoFile(file);
      onCoverVideoChange?.(file);
    }
  };

  const clearCoverSelections = () => {
    setSelectedCoverFiles([]);
    setSelectedVideoFile(null);
  };

  return (
    <>
      {/* Cover Section */}
      <div className="h-96 w-full bg-gradient-to-r from-slate-900 via-[#1e293b] to-slate-800 relative overflow-hidden group border-b-2 border-brand-400">
        {/* Image Carousel */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${
          showCarousel ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          {coverImagesState.map((image: string, index: number) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
                index === coverSlideIndex ? 'opacity-60' : 'opacity-0'
              }`}
              style={{ backgroundImage: `url('${image}')` }}
            />
          ))}

          {/* Carousel Navigation Arrows */}
          {coverImagesState.length > 1 && (
            <>
              <button
                onClick={() => setCoverSlideIndex((prev) =>
                  prev === 0 ? coverImagesState.length - 1 : prev - 1
                )}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white p-3 rounded-full border border-white/20 transition-all opacity-0 group-hover:opacity-100 z-20 pointer-events-auto"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => setCoverSlideIndex((prev) =>
                  prev === coverImagesState.length - 1 ? 0 : prev + 1
                )}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 backdrop-blur-md hover:bg-black/50 text-white p-3 rounded-full border border-white/20 transition-all opacity-0 group-hover:opacity-100 z-20 pointer-events-auto"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Carousel Dots Indicator */}
          {coverImagesState.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {coverImagesState.map((_: any, index: number) => (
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

        {/* Gradient Overlay */}
        <div className={`absolute inset-0 ${themeClasses.coverGradient} pointer-events-none`} />

        {/* Edit Buttons */}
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
                <Image
                  src={profileImage || avatar}
                  alt={name}
                  fill
                  className="object-cover"
                />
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
            {isVerified && (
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
                  {name}
                </h1>
                {(tagline || metadata) && (
                  <p className={`${themeClasses.metaText} font-medium text-sm flex items-center gap-2 flex-wrap`}>
                    {tagline && (
                      <>
                        <Globe size={14} />
                        {tagline}
                      </>
                    )}
                    {metadata?.map((item, index) => (
                      <span key={index} className="flex items-center gap-2">
                        {(tagline || index > 0) && <span className="w-1 h-1 bg-slate-300 rounded-full" />}
                        {item.icon}
                        <span>{item.text}</span>
                      </span>
                    ))}
                  </p>
                )}
              </div>
              {actions && actions}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
