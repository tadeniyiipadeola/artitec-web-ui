'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Send } from 'lucide-react';

interface PhaseEngagementProps {
  phaseId: string;
  phaseName: string;
}

export default function PhaseEngagement({ phaseId, phaseName }: PhaseEngagementProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(24);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([
    {
      id: '1',
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      },
      text: 'The site plans for this phase look amazing! Can\'t wait to see more homes completed.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
      id: '2',
      user: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      },
      text: 'Love the variety of builders! When do you expect the next lot release?',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    },
  ]);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now().toString(),
        user: {
          name: 'Current User',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        },
        text: newComment,
        timestamp: new Date(),
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="border-t border-gray-100 bg-gray-50/30">
      {/* Engagement Actions */}
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          {/* Like Button */}
          <button
            onClick={handleLike}
            className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors group"
          >
            <Heart
              size={20}
              className={`transition-all ${liked ? 'fill-red-500 text-red-500 scale-110' : 'group-hover:scale-110'}`}
            />
            <span className={`text-sm font-medium ${liked ? 'text-red-500' : ''}`}>
              {likeCount}
            </span>
          </button>

          {/* Comments Button */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors group"
          >
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">{comments.length}</span>
          </button>
        </div>

        <button className="text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors">
          Share Phase
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="px-6 pb-6 space-y-4 border-t border-gray-100 pt-4">
          {/* Add Comment Input */}
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
              CU
            </div>
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 placeholder:text-gray-400"
              />
              <button
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Send size={16} />
              </button>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Image
                  src={comment.user.avatar}
                  alt={comment.user.name}
                  width={32}
                  height={32}
                  className="rounded-full flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="bg-white rounded-lg px-4 py-2.5 border border-gray-200">
                    <p className="text-sm font-semibold text-gray-900">{comment.user.name}</p>
                    <p className="text-sm text-gray-700 mt-0.5">{comment.text}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-1 px-2">
                    <span className="text-xs text-gray-500">{formatTimestamp(comment.timestamp)}</span>
                    <button className="text-xs font-medium text-gray-500 hover:text-gray-900">
                      Like
                    </button>
                    <button className="text-xs font-medium text-gray-500 hover:text-gray-900">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {comments.length > 2 && (
            <button className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              View all {comments.length} comments
            </button>
          )}
        </div>
      )}
    </div>
  );
}
