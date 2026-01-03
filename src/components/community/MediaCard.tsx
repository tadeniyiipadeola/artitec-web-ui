'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, Eye, Download, Tag, Film, Image as ImageIcon, X } from 'lucide-react';
import { CommunityMedia } from '@/types/communityProfile';

interface MediaCardProps {
  media: CommunityMedia;
}

export default function MediaCard({ media }: MediaCardProps) {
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
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-brand-400 to-brand-500 p-[2px] flex-shrink-0">
              <Image
                src={media.uploadedBy.avatar}
                alt={media.uploadedBy.name}
                width={24}
                height={24}
                className="w-full h-full rounded-full object-cover border border-white"
              />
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
