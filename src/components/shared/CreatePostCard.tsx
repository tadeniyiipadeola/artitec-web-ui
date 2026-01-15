'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import {
  X,
  MessageCircle,
  Home,
  Sparkles,
  ImageIcon,
  MapPin,
  Send,
  PlusCircle,
} from 'lucide-react';

export interface CreatePostCardProps {
  profileAvatar?: string;
  profileName: string;
  onSubmit: (data: {
    type: 'update' | 'listing' | 'promotion';
    content: string;
    images: File[];
  }) => void | Promise<void>;
  postTypes?: Array<'update' | 'listing' | 'promotion'>;
  compact?: boolean;
}

export function CreatePostCard({
  profileAvatar,
  profileName,
  onSubmit,
  postTypes = ['update', 'listing', 'promotion'],
  compact = false,
}: CreatePostCardProps) {
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postType, setPostType] = useState<'update' | 'listing' | 'promotion'>('update');
  const [postContent, setPostContent] = useState('');
  const [postImages, setPostImages] = useState<File[]>([]);
  const postImageInputRef = useRef<HTMLInputElement>(null);

  const handlePostImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setPostImages((prev) => [...prev, ...newFiles]);
    }
  };

  const removePostImage = (index: number) => {
    setPostImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCreatePost = async () => {
    if (!postContent.trim()) return;

    try {
      await onSubmit({
        type: postType,
        content: postContent,
        images: postImages,
      });

      // Reset form
      setShowCreatePost(false);
      setPostContent('');
      setPostImages([]);
      setPostType('update');
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  };

  const getPlaceholder = () => {
    switch (postType) {
      case 'listing':
        return 'Describe the new listing, highlight key features...';
      case 'promotion':
        return 'Announce your special offer or promotion...';
      default:
        return 'Share company news, milestones, or market updates...';
    }
  };

  if (compact && !showCreatePost) {
    return (
      <button
        onClick={() => setShowCreatePost(true)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-lg text-sm font-medium transition-all duration-200"
      >
        <PlusCircle size={16} />
        New Post
      </button>
    );
  }

  if (!showCreatePost) {
    return (
      <button
        onClick={() => setShowCreatePost(true)}
        className="w-full group"
      >
        <div className="bg-white rounded-xl border border-gray-200 hover:border-brand-400 transition-all duration-200 p-4 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gray-50 group-hover:bg-brand-50 transition-colors">
            <PlusCircle size={20} className="text-gray-400 group-hover:text-brand-500 transition-colors" />
          </div>
          <span className="text-sm font-medium text-gray-500 group-hover:text-gray-900 transition-colors">
            Create a new post...
          </span>
        </div>
      </button>
    );
  }

  return (
    <div className="mb-6">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg shadow-gray-200/50 overflow-hidden">
        {/* Create Post Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-brand-100 flex-shrink-0">
                {profileAvatar ? (
                  <Image
                    src={profileAvatar}
                    alt={profileName}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-400 to-brand-600 text-white font-bold text-lg">
                    {profileName.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900">Create New Post</h3>
                <p className="text-sm text-gray-600">Posting as {profileName}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setShowCreatePost(false);
                setPostContent('');
                setPostImages([]);
              }}
              className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Post Type Selector */}
        <div className="px-6 py-3 bg-gray-50/50 border-b border-gray-200">
          <div className="flex items-center gap-6">
            <span className="text-sm font-medium text-gray-700">Post Type:</span>
            <div className="flex gap-6">
              {postTypes.includes('update') && (
                <button
                  onClick={() => setPostType('update')}
                  className={`py-2 border-b-2 text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                    postType === 'update'
                      ? 'border-brand-400 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <MessageCircle size={16} className={postType === 'update' ? '' : 'text-brand-400'} />
                  Update
                </button>
              )}
              {postTypes.includes('listing') && (
                <button
                  onClick={() => setPostType('listing')}
                  className={`py-2 border-b-2 text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                    postType === 'listing'
                      ? 'border-brand-400 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Home size={16} className={postType === 'listing' ? '' : 'text-blue-500'} />
                  Listing
                </button>
              )}
              {postTypes.includes('promotion') && (
                <button
                  onClick={() => setPostType('promotion')}
                  className={`py-2 border-b-2 text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                    postType === 'promotion'
                      ? 'border-brand-400 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Sparkles size={16} className={postType === 'promotion' ? '' : 'text-green-500'} />
                  Promotion
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Post Content */}
        <div className="p-6">
          <textarea
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            placeholder={getPlaceholder()}
            className="w-full min-h-[140px] resize-none text-gray-900 placeholder-gray-400 focus:outline-none text-base leading-relaxed"
          />

          {/* Image Previews */}
          {postImages.length > 0 && (
            <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
              {postImages.map((file, index) => (
                <div key={index} className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 group border border-gray-200">
                  <Image
                    src={URL.createObjectURL(file)}
                    alt={`Preview ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  <button
                    onClick={() => removePostImage(index)}
                    className="absolute top-2 right-2 p-2 bg-white/90 hover:bg-white rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg"
                  >
                    <X size={16} className="text-red-600" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Post Actions */}
        <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <input
              ref={postImageInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePostImageSelect}
              className="hidden"
            />
            <button
              onClick={() => postImageInputRef.current?.click()}
              className="px-4 py-2.5 rounded-xl hover:bg-white border border-transparent hover:border-gray-200 transition-all group flex items-center gap-2"
              title="Add photos"
            >
              <ImageIcon size={18} className="text-gray-600 group-hover:text-brand-500 transition-colors" />
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">Photos</span>
            </button>
            <button
              className="px-4 py-2.5 rounded-xl hover:bg-white border border-transparent hover:border-gray-200 transition-all group flex items-center gap-2"
              title="Add listing details"
            >
              <MapPin size={18} className="text-gray-600 group-hover:text-brand-500 transition-colors" />
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">Location</span>
            </button>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setShowCreatePost(false);
                setPostContent('');
                setPostImages([]);
              }}
              className="px-5 py-2.5 text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCreatePost}
              disabled={!postContent.trim()}
              className="px-6 py-2.5 bg-gray-900 hover:bg-black disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 flex items-center gap-2 disabled:shadow-none"
            >
              <Send size={18} />
              Publish Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
