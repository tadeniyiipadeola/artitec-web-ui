'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import ArtitecHeader from '@/components/ArtitecHeader';
import ArtitecSideNav from '@/components/ArtitecSideNav';
import {
  Settings,
  Plus,
  Briefcase,
  MapPin,
  Clock,
  Users,
  Image as ImageIcon,
  Video,
  Calendar,
  MoreHorizontal,
  Heart,
  MessageSquare,
  Share2,
  Send,
} from 'lucide-react';

/**
 * ADMIN PROFILE COMPONENT
 *
 * Profile page for community admin users
 * Features: Cover image, profile picture, intro, recent messages, community photos, and timeline
 */

interface AdminProfileProps {
  profileId: string;
  isOwner: boolean;
  data: any;
}

type Tab = 'timeline' | 'about' | 'photos' | 'events';

export default function AdminProfile({ profileId, isOwner, data }: AdminProfileProps) {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const [selectedTab, setSelectedTab] = useState<Tab>('timeline');
  const [newPost, setNewPost] = useState('');
  const [newComment, setNewComment] = useState('');

  // Read tab from URL parameter
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['timeline', 'about', 'photos', 'events'].includes(tabParam)) {
      setSelectedTab(tabParam as Tab);
    }
  }, [searchParams]);

  // Mock data - replace with actual data from props
  const profile = {
    name: data?.name || 'Alex Sterling',
    title: data?.title || 'Head of Community Operations',
    coverImage: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2000&auto=format&fit=crop',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop',
    bio: data?.bio || 'Passionate about building sustainable neighborhoods. Managing development phases and community outreach for The Highlands since 2019.',
    community: data?.community || 'The Highlands',
    location: data?.location || 'Portland, Oregon',
    tenure: data?.tenure || '4 Years at The Highlands',
    followers: data?.followers || 1240,
  };

  const messages = [
    {
      id: '1',
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
      message: 'Question about the pool schedule for...',
      time: '2h ago',
    },
    {
      id: '2',
      name: 'Mike Ross',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
      message: 'Thanks for the update on the gate co...',
      time: '5h ago',
    },
    {
      id: '3',
      name: 'John Doe',
      initials: 'JD',
      message: 'Is the clubhouse available this we...',
      time: '1d ago',
    },
  ];

  const photos = [
    'https://images.unsplash.com/photo-1600596542815-27838d51e47d?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=200&auto=format&fit=crop',
  ];

  const posts = [
    {
      id: '1',
      type: 'announcement',
      title: 'Winter Maintenance Schedule',
      content: 'Please be advised that road salting and snow plow services will begin next week. Ensure all vehicles are removed from street parking during scheduled maintenance hours (8 AM - 12 PM).',
      date: 'Oct 24, 2023',
      seenBy: 42,
    },
    {
      id: '2',
      type: 'post',
      content: 'Phase 3 landscaping is nearly complete! The new park area looks fantastic and will be open to residents starting this Saturday. Big thanks to the GreenThumb team for their hard work. 🌳🌿',
      image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=1000&auto=format&fit=crop',
      likes: 48,
      comments: 12,
      timestamp: 'Yesterday at 2:30 PM',
    },
    {
      id: '3',
      type: 'post',
      content: 'Just a reminder that the HOA board meeting is happening this Thursday at 7 PM in the Community Center. We will be discussing the new security gate proposals. Hope to see you there!',
      timestamp: '3 days ago',
      commentPreview: {
        author: 'Emily Watson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop',
        content: 'Will there be a Zoom link for those who can\'t attend in person?',
        time: '2d ago',
      },
    },
  ];

  // Create currentCommunity from profile data for admin dashboard link
  // Try to get community ID from: 1) logged-in user, 2) profile data, 3) temporary hardcoded fallback
  const communityId = user?.community_id || user?.communityId || data?.community_id || data?.communityId || 'CMY-1763002158-W1Y12N';

  const currentCommunity = {
    id: communityId,
    name: profile.community || 'The Highlands',
  };

  // Debug logging
  console.log('AdminProfile - currentCommunity:', currentCommunity);
  console.log('AdminProfile - logged-in user:', user);
  console.log('AdminProfile - profile data:', data);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Side Navigation */}
      <ArtitecSideNav user={user} profileActive={true} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <ArtitecHeader />

        {/* Profile Content - Scrollable */}
        <main className="flex-1 overflow-y-auto bg-[#F8FAFC]">
          <div className="max-w-5xl mx-auto px-4 md:px-8 pb-12">
        {/* Cover Image */}
        <div className="relative h-48 md:h-64 w-full rounded-b-2xl overflow-hidden group">
          <Image
            src={profile.coverImage}
            alt="Community Cover"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          {isOwner && (
            <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm border border-white/20 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-900 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
              Change Cover
            </button>
          )}
        </div>

        {/* Profile Header */}
        <div className="relative px-2 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 -mt-10 md:-mt-12 mb-6">
            <div className="flex items-end gap-5">
              <div className="relative">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-[4px] border-white bg-white shadow-sm overflow-hidden">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-1 right-1 w-6 h-6 bg-emerald-500 border-[3px] border-white rounded-full" title="Online"></div>
              </div>
              <div className="mb-2 md:mb-4">
                <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">{profile.name}</h1>
                <p className="text-sm text-slate-500 font-medium">{profile.title}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-2 md:mb-4 w-full md:w-auto">
              {isOwner ? (
                <>
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-all">
                    <Settings size={14} />
                    Edit Profile
                  </button>
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg shadow-sm hover:bg-slate-800 transition-colors">
                    <Plus size={14} />
                    New Post
                  </button>
                </>
              ) : (
                <button className="flex-1 md:flex-none px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg shadow-sm hover:bg-slate-800 transition-colors">
                  Follow
                </button>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-8 border-b border-gray-200 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setSelectedTab('timeline')}
              className={`pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                selectedTab === 'timeline'
                  ? 'text-slate-900 border-slate-900'
                  : 'text-slate-500 border-transparent hover:text-slate-700'
              }`}
            >
              Timeline
            </button>
            <button
              onClick={() => setSelectedTab('about')}
              className={`pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                selectedTab === 'about'
                  ? 'text-slate-900 border-slate-900'
                  : 'text-slate-500 border-transparent hover:text-slate-700'
              }`}
            >
              About
            </button>
            <button
              onClick={() => setSelectedTab('photos')}
              className={`pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                selectedTab === 'photos'
                  ? 'text-slate-900 border-slate-900'
                  : 'text-slate-500 border-transparent hover:text-slate-700'
              }`}
            >
              Photos
            </button>
            <button
              onClick={() => setSelectedTab('events')}
              className={`pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                selectedTab === 'events'
                  ? 'text-slate-900 border-slate-900'
                  : 'text-slate-500 border-transparent hover:text-slate-700'
              }`}
            >
              Community Events
            </button>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar (Left) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Intro Card */}
            <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm p-6">
              <h2 className="text-base font-semibold text-slate-900 mb-4">Intro</h2>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                {profile.bio}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Briefcase size={18} className="text-slate-400" />
                  <span>Admin at <strong className="text-slate-900 font-medium">{profile.community}</strong></span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <MapPin size={18} className="text-slate-400" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Clock size={18} className="text-slate-400" />
                  <span>{profile.tenure}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Users size={18} className="text-slate-400" />
                  <span>{profile.followers.toLocaleString()} Followers</span>
                </div>
              </div>
            </div>

            {/* Recent Messages Widget */}
            <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-slate-900">Recent Messages</h2>
                <a href="#" className="text-xs font-medium text-slate-500 hover:text-slate-900">View all</a>
              </div>
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className="flex gap-3 items-start group cursor-pointer">
                    {msg.avatar ? (
                      <Image
                        src={msg.avatar}
                        alt={msg.name}
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600">
                        {msg.initials}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{msg.name}</h3>
                        <span className="text-[10px] text-slate-400">{msg.time}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photos Preview */}
            <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-slate-900">Community Photos</h2>
                <a href="#" className="text-xs font-medium text-slate-500 hover:text-slate-900">See all</a>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {photos.map((photo, idx) => (
                  <div key={idx} className="aspect-square rounded-lg overflow-hidden hover:opacity-90 transition-opacity cursor-pointer relative">
                    <Image
                      src={photo}
                      alt={`Community photo ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
                <div className="aspect-square rounded-lg bg-gray-50 flex items-center justify-center text-xs font-medium text-slate-500 cursor-pointer hover:bg-gray-100 transition-colors">
                  +12
                </div>
              </div>
            </div>
          </div>

          {/* Main Feed (Right) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Create Post Widget */}
            {isOwner && (
              <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm p-4">
                <div className="flex gap-4">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder={`What's happening in ${profile.community}?`}
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      className="w-full h-10 bg-slate-50 hover:bg-slate-100 focus:bg-white border-0 rounded-lg px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-1 focus:ring-gray-200 transition-all outline-none"
                    />
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex gap-2">
                        <button className="flex items-center gap-1.5 px-2 py-1.5 rounded-md hover:bg-slate-50 transition-colors text-xs font-medium text-slate-500">
                          <ImageIcon size={16} className="text-emerald-500" />
                          Photo
                        </button>
                        <button className="flex items-center gap-1.5 px-2 py-1.5 rounded-md hover:bg-slate-50 transition-colors text-xs font-medium text-slate-500">
                          <Video size={16} className="text-blue-500" />
                          Video
                        </button>
                        <button className="flex items-center gap-1.5 px-2 py-1.5 rounded-md hover:bg-slate-50 transition-colors text-xs font-medium text-slate-500">
                          <Calendar size={16} className="text-orange-500" />
                          Event
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Posts */}
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden">
                {post.type === 'announcement' ? (
                  <div className="p-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-slate-900"></div>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 uppercase tracking-wide">
                          Announcement
                        </span>
                        <span className="text-xs text-slate-400">{post.date}</span>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600">
                        <MoreHorizontal size={16} />
                      </button>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-2">{post.title}</h3>
                    <p className="text-sm text-slate-600 mb-4">{post.content}</p>
                    <div className="flex items-center gap-4 border-t border-gray-100 pt-4">
                      <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px]">JD</div>
                        <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-300 flex items-center justify-center text-[8px]">AS</div>
                        <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[8px] text-slate-500">+4</div>
                      </div>
                      <span className="text-xs text-slate-500 font-medium">Seen by {post.seenBy} residents</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Image
                          src={profile.avatar}
                          alt={profile.name}
                          width={40}
                          height={40}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">{profile.name}</h3>
                          <p className="text-xs text-slate-500">{post.timestamp}</p>
                        </div>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>

                    <div className="px-4 pb-3">
                      <p className="text-sm text-slate-800 leading-relaxed">{post.content}</p>
                    </div>

                    {post.image && (
                      <div className="w-full h-64 md:h-80 bg-gray-100 relative">
                        <Image
                          src={post.image}
                          alt="Post image"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    {post.likes !== undefined && (
                      <div className="p-4 border-t border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <Heart size={14} className="text-red-500 fill-red-500" />
                            <span className="font-medium text-slate-900">{post.likes}</span>
                            <span>Likes</span>
                          </div>
                          <div className="text-xs text-slate-500">
                            <span className="font-medium text-slate-900">{post.comments}</span> Comments
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-xs font-medium text-slate-600">
                            <Heart size={16} />
                            Like
                          </button>
                          <button className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-xs font-medium text-slate-600">
                            <MessageSquare size={16} />
                            Comment
                          </button>
                          <button className="flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors text-xs font-medium text-slate-600">
                            <Share2 size={16} />
                            Share
                          </button>
                        </div>
                      </div>
                    )}

                    {post.commentPreview && (
                      <>
                        <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                          <div className="flex gap-3 text-sm">
                            <Image
                              src={post.commentPreview.avatar}
                              alt={post.commentPreview.author}
                              width={32}
                              height={32}
                              className="w-8 h-8 rounded-full object-cover mt-1"
                            />
                            <div className="bg-white border border-gray-200 rounded-lg rounded-tl-none p-3 flex-1 shadow-sm">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-semibold text-slate-900 text-xs">{post.commentPreview.author}</span>
                                <span className="text-[10px] text-slate-400">{post.commentPreview.time}</span>
                              </div>
                              <p className="text-slate-600 text-xs">{post.commentPreview.content}</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 border-t border-gray-100 flex items-center gap-3">
                          <Image
                            src={profile.avatar}
                            alt={profile.name}
                            width={32}
                            height={32}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div className="flex-1 relative">
                            <input
                              type="text"
                              placeholder="Write a comment..."
                              value={newComment}
                              onChange={(e) => setNewComment(e.target.value)}
                              className="w-full py-2 pl-3 pr-10 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-slate-300 transition-colors"
                            />
                            <button className="absolute right-2 top-1.5 text-slate-400 hover:text-blue-600">
                              <Send size={14} />
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
          </div>
        </main>
      </div>
    </div>
  );
}
