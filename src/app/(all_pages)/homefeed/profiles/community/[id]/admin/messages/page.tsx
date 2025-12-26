'use client';

import { useCommunityData } from '../context/CommunityDataContext';
import { useState } from 'react';
import { Conversation } from '../context/CommunityDataContext';

export default function MessagesPage() {
  const {
    conversations,
    sendMessage,
    assignAdmin,
    updateConversationStatus,
    markMessagesAsRead
  } = useCommunityData();

  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'assigned' | 'unassigned' | 'open' | 'resolved'>('all');

  // Filter conversations based on selected status
  const filteredConversations = conversations.filter(conv => {
    if (filterStatus === 'all') return true;
    if (filterStatus === 'assigned') return conv.assignedAdmin !== undefined;
    if (filterStatus === 'unassigned') return conv.assignedAdmin === undefined;
    return conv.status === filterStatus;
  });

  // Sort by last message time
  const sortedConversations = [...filteredConversations].sort((a, b) =>
    new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime()
  );

  const handleSelectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    // Mark messages as read when opening a conversation
    if (conversation.unreadCount > 0) {
      markMessagesAsRead(conversation.id);
    }
  };

  const handleSendMessage = () => {
    if (!selectedConversation || !messageInput.trim()) return;

    sendMessage(
      selectedConversation.id,
      messageInput,
      'Community Admin',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    );

    setMessageInput('');

    // Update selected conversation to reflect new message
    const updatedConv = conversations.find(c => c.id === selectedConversation.id);
    if (updatedConv) {
      setSelectedConversation(updatedConv);
    }
  };

  const handleAssignToMe = () => {
    if (!selectedConversation) return;

    assignAdmin(
      selectedConversation.id,
      'Community Admin',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    );

    // Update selected conversation
    const updatedConv = conversations.find(c => c.id === selectedConversation.id);
    if (updatedConv) {
      setSelectedConversation(updatedConv);
    }
  };

  const handleStatusChange = (status: Conversation['status']) => {
    if (!selectedConversation) return;

    updateConversationStatus(selectedConversation.id, status);

    // Update selected conversation
    const updatedConv = conversations.find(c => c.id === selectedConversation.id);
    if (updatedConv) {
      setSelectedConversation(updatedConv);
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (diffInHours < 168) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const formatMessageTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  // Stats
  const unassignedCount = conversations.filter(c => !c.assignedAdmin).length;
  const totalUnread = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Messages & Announcements</h1>
        <p className="text-sm text-gray-500 mt-1 font-light">Send announcements and messages to community members</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-500 font-light">Total Conversations</div>
          <div className="text-2xl font-semibold text-slate-900 mt-1">{conversations.length}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-500 font-light">Unassigned</div>
          <div className="text-2xl font-semibold text-orange-600 mt-1">{unassignedCount}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-500 font-light">Unread Messages</div>
          <div className="text-2xl font-semibold text-indigo-600 mt-1">{totalUnread}</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-5 h-[600px]">
          {/* Conversation List */}
          <div className="col-span-2 border-r border-gray-200 overflow-y-auto">
            {/* Filter Tabs */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4">
              <div className="flex gap-2 flex-wrap">
                {(['all', 'unassigned', 'assigned', 'open', 'resolved'] as const).map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                      filterStatus === status
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation Items */}
            <div className="divide-y divide-gray-200">
              {sortedConversations.length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-sm">
                  No conversations found
                </div>
              ) : (
                sortedConversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    onClick={() => handleSelectConversation(conversation)}
                    className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                      selectedConversation?.id === conversation.id ? 'bg-indigo-50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        {conversation.member.avatar && conversation.member.avatar.startsWith('http') ? (
                          <img
                            src={conversation.member.avatar}
                            alt={conversation.member.name}
                            className="w-10 h-10 rounded-full"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-medium text-sm">
                            {conversation.member.avatar || conversation.member.name.substring(0, 2)}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div className="font-medium text-sm text-slate-900 truncate">
                            {conversation.member.name}
                          </div>
                          <div className="text-xs text-gray-500 flex-shrink-0">
                            {formatTimestamp(conversation.lastMessageAt)}
                          </div>
                        </div>
                        <div className="text-xs text-gray-600 truncate mb-2">
                          {conversation.subject}
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          {conversation.assignedAdmin ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                              </svg>
                              {conversation.assignedAdmin.name}
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-orange-100 text-orange-700">
                              Unassigned
                            </span>
                          )}
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            conversation.status === 'open'
                              ? 'bg-blue-100 text-blue-700'
                              : conversation.status === 'resolved'
                              ? 'bg-gray-100 text-gray-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {conversation.status.charAt(0).toUpperCase() + conversation.status.slice(1)}
                          </span>
                          {conversation.unreadCount > 0 && (
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600 text-white text-xs font-medium">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Message Thread */}
          <div className="col-span-3 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Thread Header */}
                <div className="border-b border-gray-200 p-4 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {selectedConversation.member.avatar && selectedConversation.member.avatar.startsWith('http') ? (
                        <img
                          src={selectedConversation.member.avatar}
                          alt={selectedConversation.member.name}
                          className="w-10 h-10 rounded-full"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-medium">
                          {selectedConversation.member.avatar || selectedConversation.member.name.substring(0, 2)}
                        </div>
                      )}
                      <div>
                        <div className="font-medium text-slate-900">{selectedConversation.member.name}</div>
                        <div className="text-xs text-gray-500">{selectedConversation.subject}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {!selectedConversation.assignedAdmin && (
                        <button
                          onClick={handleAssignToMe}
                          className="px-3 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-md hover:bg-indigo-100 transition-colors"
                        >
                          Assign to Me
                        </button>
                      )}
                      <select
                        value={selectedConversation.status}
                        onChange={(e) => handleStatusChange(e.target.value as Conversation['status'])}
                        className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded-md bg-white text-gray-700 hover:border-gray-400 transition-colors"
                      >
                        <option value="open">Open</option>
                        <option value="pending">Pending</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {selectedConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.sender.isAdmin ? 'justify-end' : 'justify-start'}`}
                    >
                      {!message.sender.isAdmin && (
                        <div className="flex-shrink-0">
                          {message.sender.avatar && message.sender.avatar.startsWith('http') ? (
                            <img
                              src={message.sender.avatar}
                              alt={message.sender.name}
                              className="w-8 h-8 rounded-full"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium text-xs">
                              {message.sender.avatar || message.sender.name.substring(0, 2)}
                            </div>
                          )}
                        </div>
                      )}
                      <div className={`flex-1 max-w-[70%] ${message.sender.isAdmin ? 'text-right' : 'text-left'}`}>
                        <div className="text-xs text-gray-500 mb-1">
                          {message.sender.name} · {formatMessageTime(message.timestamp)}
                        </div>
                        <div
                          className={`inline-block px-4 py-2 rounded-lg ${
                            message.sender.isAdmin
                              ? 'bg-indigo-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          {message.content}
                        </div>
                      </div>
                      {message.sender.isAdmin && (
                        <div className="flex-shrink-0">
                          {message.sender.avatar && message.sender.avatar.startsWith('http') ? (
                            <img
                              src={message.sender.avatar}
                              alt={message.sender.name}
                              className="w-8 h-8 rounded-full"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-600 font-medium text-xs">
                              {message.sender.avatar || message.sender.name.substring(0, 2)}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="border-t border-gray-200 p-4 bg-gray-50">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!messageInput.trim()}
                      className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                    >
                      Send
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <p className="text-sm">Select a conversation to view messages</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
