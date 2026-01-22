'use client';

import { CommunityData, CommunityMedia, Builder, Guideline } from '@/types/communityProfile';
import { CommunityInfoSidebar, ActiveBuildersSection, CommunityGuidelines } from '@/components/customer/community';
import { Image as ImageIcon, ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface AboutTabProps {
  community: CommunityData;
  media: CommunityMedia[];
  builders: Builder[];
  guidelines: Guideline[];
  setActiveTab: (tab: any) => void;
}

export default function AboutTab({
  community,
  media,
  builders,
  guidelines,
  setActiveTab,
}: AboutTabProps) {
  return (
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
            {media
              .filter(mediaItem => mediaItem.type === 'photo')
              .slice(0, 8)
              .map((mediaItem) => (
                <div
                  key={mediaItem.id}
                  className="relative aspect-square rounded-lg overflow-hidden cursor-pointer bg-gray-100 border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  <Image
                    src={mediaItem.url}
                    alt={mediaItem.title}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
          </div>
        </div>

        {/* Empty State */}
        {media.filter(mediaItem => mediaItem.type === 'photo').length === 0 && (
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
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-700">Riverdale Elementary</p>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">9/10</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-700">Madison Middle School</p>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">8/10</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-700">Lincoln High School</p>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">7/10</span>
                      </div>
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
                      <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">Pool</span>
                      <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">Fitness Center</span>
                      <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">Playground</span>
                      <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">Tennis Courts</span>
                      <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">Clubhouse</span>
                      <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">Walking Trails</span>
                      <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">Dog Park</span>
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
      <ActiveBuildersSection builders={builders} />

      {/* Guidelines Section */}
      <CommunityGuidelines guidelines={guidelines} />
    </>
  );
}
