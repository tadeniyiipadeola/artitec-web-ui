/**
 * ProfileLayout - Generic profile page layout
 * Supports Community, Builder, and Buyer account types
 */

'use client';

import { useState } from 'react';
import { ProfileLayoutProps } from '@/types/profile';
import ProfileCover from './ProfileCover';
import ProfileHeader from './ProfileHeader';
import ProfileTabs from './ProfileTabs';
import ArtitecSideNav from '@/components/ArtitecSideNav';

export default function ProfileLayout({
  profile,
  metadata,
  actions,
  tabs,
  sidebar,
  canEdit,
  onProfileUpdate,
  features = {},
  loading = false,
  breadcrumbs,
}: ProfileLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || '');

  const handleAvatarChange = async (file: File) => {
    if (onProfileUpdate) {
      // In a real implementation, upload the file and get the URL
      // For now, just trigger the update callback
      await onProfileUpdate({ avatar: URL.createObjectURL(file) });
    }
  };

  const handleCoverImagesChange = async (files: File[]) => {
    if (onProfileUpdate) {
      // In a real implementation, upload the files and get the URLs
      const imageUrls = files.map(file => URL.createObjectURL(file));
      await onProfileUpdate({
        coverMedia: {
          ...profile.coverMedia,
          images: imageUrls,
        },
      });
    }
  };

  const handleCoverVideoChange = async (file: File) => {
    if (onProfileUpdate) {
      // In a real implementation, upload the file and get the URL
      await onProfileUpdate({
        coverMedia: {
          ...profile.coverMedia,
          video: URL.createObjectURL(file),
          videoType: 'file',
        },
      });
    }
  };

  const currentTab = tabs.find(tab => tab.id === activeTab);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar Navigation */}
      <ArtitecSideNav
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-72'}`}>
        {/* Breadcrumbs Header (if provided) */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="bg-white border-b border-slate-200 px-8 py-4">
            <div className="flex items-center gap-2 text-sm">
              {breadcrumbs.map((crumb, index) => (
                <div key={index} className="flex items-center gap-2">
                  {index > 0 && <span className="text-slate-400">/</span>}
                  {crumb.href ? (
                    <a href={crumb.href} className="text-slate-600 hover:text-brand-500 transition-colors">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="text-slate-900 font-medium">{crumb.label}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cover Section */}
        <ProfileCover
          coverMedia={profile.coverMedia}
          canEdit={canEdit}
          onImagesChange={handleCoverImagesChange}
          onVideoChange={handleCoverVideoChange}
        />

        {/* Profile Header */}
        <ProfileHeader
          avatar={profile.avatar}
          name={profile.name}
          tagline={profile.tagline}
          metadata={metadata}
          actions={actions}
          canEdit={canEdit}
          onAvatarChange={handleAvatarChange}
        />

        {/* Tab Navigation */}
        <ProfileTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Tab Content */}
        <div className="p-8">
          {sidebar ? (
            <div className="flex gap-8">
              {/* Main Content */}
              <div className="flex-1 min-w-0">
                {currentTab?.content}
              </div>

              {/* Sidebar */}
              <div className="w-80 flex-shrink-0">
                {sidebar}
              </div>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto">
              {currentTab?.content}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
