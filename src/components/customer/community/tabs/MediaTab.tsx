'use client';

import { CommunityMedia } from '@/types/communityProfile';
import { FilterButton, MediaCard } from '@/components/customer/community';
import { Image as ImageIcon } from 'lucide-react';

interface MediaTabProps {
  media: CommunityMedia[];
  mediaFilter: string;
  setMediaFilter: (filter: string) => void;
}

export default function MediaTab({
  media,
  mediaFilter,
  setMediaFilter,
}: MediaTabProps) {
  const filteredMedia = media
    .filter(mediaItem => {
      // Filter by type/category
      if (mediaFilter === 'photos' && mediaItem.type !== 'photo') return false;
      if (mediaFilter === 'videos' && mediaItem.type !== 'video') return false;
      if (mediaFilter === 'events' && mediaItem.category !== 'Events') return false;
      if (mediaFilter === 'amenities' && mediaItem.category !== 'Amenities') return false;
      if (mediaFilter === 'construction' && mediaItem.category !== 'Construction') return false;

      return true;
    })
    .sort((a, b) => b.uploadedDate.getTime() - a.uploadedDate.getTime());

  return (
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
        {filteredMedia.map((mediaItem) => (
          <MediaCard key={mediaItem.id} media={mediaItem} />
        ))}
      </div>

      {/* No Results */}
      {filteredMedia.length === 0 && (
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
  );
}
