'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as phaseApi from '@/services/customer/phaseApi';
import {
  transformPhaseToFrontend,
  transformPhaseToBackendCreate,
  transformLotToBackendCreate,
  transformLotToBackendUpdate,
  calculateLotStats
} from '@/services/shared/phaseTransformers';

export interface Reply {
  id: number;
  author: string;
  authorAvatar?: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface Thread {
  id: number;
  title: string;
  content: string;
  author: string;
  authorAvatar?: string;
  category: 'general' | 'maintenance' | 'events' | 'complaints' | 'suggestions';
  status: 'open' | 'closed' | 'pinned';
  replies: Reply[];
  views: number;
  createdAt: string;
  updatedAt: string;
  isPinned?: boolean;
}

export interface AdminActivity {
  id: number;
  adminName: string;
  adminAvatar?: string;
  action: 'thread_created' | 'thread_updated' | 'thread_pinned' | 'thread_unpinned' | 'thread_closed' | 'thread_opened' | 'reply_added' | 'report_dismissed' | 'report_reviewed' | 'comment_deleted' | 'user_warned' | 'user_banned';
  targetType: 'thread' | 'reply' | 'report';
  targetId: number;
  targetTitle?: string;
  details?: string;
  timestamp: string;
}

export interface ReportedComment {
  id: number;
  commentId: string;
  threadId: number;
  replyId: number;
  commentContent: string;
  commentAuthor: {
    id: string;
    name: string;
    avatar?: string;
  };
  postTitle: string;
  postType: 'thread' | 'event' | 'announcement' | 'post';
  reporter: {
    id: string;
    name: string;
    avatar?: string;
  };
  reportReason: 'spam' | 'harassment' | 'hate_speech' | 'inappropriate' | 'misinformation' | 'other';
  reportDetails?: string;
  reportedAt: string;
  status: 'pending' | 'reviewed' | 'dismissed' | 'action_taken';
  adminNotes?: string;
  actionTaken?: 'deleted' | 'warned' | 'banned' | 'none';
}

export interface Message {
  id: number;
  conversationId: number;
  sender: {
    id: string;
    name: string;
    avatar?: string;
    isAdmin: boolean;
  };
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: number;
  member: {
    id: string;
    name: string;
    avatar?: string;
  };
  assignedAdmin?: {
    id: string;
    name: string;
    avatar?: string;
  };
  subject: string;
  messages: Message[];
  status: 'open' | 'resolved' | 'pending';
  lastMessageAt: string;
  unreadCount: number;
}

export interface Lot {
  id: string;
  number: string;
  status: 'available' | 'reserved' | 'sold' | 'hold';
  position: { x: number; y: number };
  details?: {
    price?: string;
    sqft?: string;
    bedrooms?: string;
    bathrooms?: string;
  };
}

export interface Phase {
  id: string;
  name: string;
  description: string;
  mapImage: string | null;
  lots: Lot[];
  stats: {
    total: number;
    available: number;
    reserved: number;
    sold: number;
  };
}

interface CommunityDataContextType {
  threads: Thread[];
  reports: ReportedComment[];
  activities: AdminActivity[];
  conversations: Conversation[];
  phases: Phase[];
  phasesLoading: boolean;
  phasesError: string | null;
  addThread: (thread: Thread, adminName: string) => void;
  updateThread: (id: number, updates: Partial<Thread>, adminName: string, action?: string) => void;
  addReply: (threadId: number, reply: Reply, adminName: string) => void;
  reportComment: (report: Omit<ReportedComment, 'id' | 'reportedAt' | 'status'>) => void;
  updateReport: (id: number, updates: Partial<ReportedComment>, adminName: string) => void;
  getThreadById: (id: number) => Thread | undefined;
  logActivity: (activity: Omit<AdminActivity, 'id' | 'timestamp'>) => void;
  sendMessage: (conversationId: number, content: string, adminName: string, adminAvatar?: string) => void;
  assignAdmin: (conversationId: number, adminName: string, adminAvatar?: string) => void;
  updateConversationStatus: (conversationId: number, status: Conversation['status']) => void;
  markMessagesAsRead: (conversationId: number) => void;
  createPhase: (phase: Omit<Phase, 'id' | 'lots' | 'stats'>) => Promise<void>;
  updatePhaseMap: (phaseId: string, mapImage: string) => Promise<void>;
  addLot: (phaseId: string, lot: Lot) => Promise<void>;
  updateLot: (phaseId: string, lotId: string, updates: Partial<Lot>) => Promise<void>;
  refreshPhases: () => Promise<void>;
}

const CommunityDataContext = createContext<CommunityDataContextType | undefined>(undefined);

const initialThreads: Thread[] = [
  {
    id: 1,
    title: 'Pool Hours Extended for Summer',
    content: 'I wanted to suggest extending pool hours during the summer months. Many residents work late and would appreciate evening access.',
    author: 'Sarah Johnson',
    authorAvatar: 'SJ',
    category: 'suggestions',
    status: 'open',
    views: 124,
    createdAt: '2024-01-15T10:30:00',
    updatedAt: '2024-01-16T14:20:00',
    isPinned: true,
    replies: [
      {
        id: 1,
        author: 'Mike Chen',
        authorAvatar: 'MC',
        content: 'Great idea! I would definitely use the pool more if it was open later.',
        createdAt: '2024-01-15T15:45:00',
        likes: 8
      },
      {
        id: 2,
        author: 'Community Admin',
        authorAvatar: 'CA',
        content: 'Thank you for the suggestion. We\'ll discuss this at the next board meeting.',
        createdAt: '2024-01-16T09:15:00',
        likes: 12
      }
    ]
  },
  {
    id: 2,
    title: 'Parking Lot Light Out - Section B',
    content: 'There\'s a street light out in parking section B near building 7. It\'s been dark for about a week now. Can maintenance look into this?',
    author: 'David Martinez',
    authorAvatar: 'DM',
    category: 'maintenance',
    status: 'open',
    views: 67,
    createdAt: '2024-01-18T08:20:00',
    updatedAt: '2024-01-18T16:30:00',
    replies: [
      {
        id: 3,
        author: 'Maintenance Team',
        authorAvatar: 'MT',
        content: 'Thanks for reporting! We\'ve scheduled this for repair tomorrow morning.',
        createdAt: '2024-01-18T16:30:00',
        likes: 5
      }
    ]
  },
  {
    id: 3,
    title: 'Spring Festival Planning',
    content: 'Who\'s excited for the Spring Festival next month? Let\'s discuss ideas for activities and food vendors!',
    author: 'Emily Rodriguez',
    authorAvatar: 'ER',
    category: 'events',
    status: 'closed',
    views: 203,
    createdAt: '2024-01-10T12:00:00',
    updatedAt: '2024-01-14T18:45:00',
    replies: [
      {
        id: 4,
        author: 'John Smith',
        authorAvatar: 'JS',
        content: 'We should definitely have a food truck section! Maybe some local bands too?',
        createdAt: '2024-01-11T10:20:00',
        likes: 15
      },
      {
        id: 5,
        author: 'Emily Rodriguez',
        authorAvatar: 'ER',
        content: 'Love the band idea! I\'ll reach out to some local groups.',
        createdAt: '2024-01-11T14:30:00',
        likes: 8
      }
    ]
  }
];

const initialReports: ReportedComment[] = [
  {
    id: 1,
    commentId: 'c123',
    threadId: 1,
    replyId: 1,
    commentContent: 'This is completely unacceptable! The management here is terrible and you should all be ashamed. I\'m going to report this to the authorities!',
    commentAuthor: {
      id: 'u456',
      name: 'John Doe',
      avatar: 'JD'
    },
    postTitle: 'Pool Hours Extended for Summer',
    postType: 'thread',
    reporter: {
      id: 'u789',
      name: 'Sarah Johnson',
      avatar: 'SJ'
    },
    reportReason: 'harassment',
    reportDetails: 'This comment is aggressive and contains threats. Not constructive.',
    reportedAt: '2024-01-20T14:30:00',
    status: 'pending'
  }
];

const initialActivities: AdminActivity[] = [
  {
    id: 1,
    adminName: 'Community Admin',
    adminAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    action: 'thread_pinned',
    targetType: 'thread',
    targetId: 1,
    targetTitle: 'Pool Hours Extended for Summer',
    details: 'Marked thread as pinned for high visibility on the community feed',
    timestamp: '2024-01-16T14:34:00'
  }
];

const initialConversations: Conversation[] = [
  {
    id: 1,
    member: {
      id: 'm1',
      name: 'Sarah Johnson',
      avatar: 'SJ'
    },
    assignedAdmin: {
      id: 'a1',
      name: 'Community Admin',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    subject: 'Question about pool maintenance schedule',
    status: 'open',
    lastMessageAt: '2024-01-22T10:30:00',
    unreadCount: 1,
    messages: [
      {
        id: 1,
        conversationId: 1,
        sender: {
          id: 'm1',
          name: 'Sarah Johnson',
          avatar: 'SJ',
          isAdmin: false
        },
        content: 'Hi! I wanted to ask about the pool maintenance schedule. When will the pool be closed for cleaning next month?',
        timestamp: '2024-01-22T09:15:00',
        read: true
      },
      {
        id: 2,
        conversationId: 1,
        sender: {
          id: 'a1',
          name: 'Community Admin',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
          isAdmin: true
        },
        content: 'Hello Sarah! The pool is scheduled for maintenance on the first Monday of each month, from 8 AM to 12 PM. Next month it will be on February 5th.',
        timestamp: '2024-01-22T09:45:00',
        read: true
      },
      {
        id: 3,
        conversationId: 1,
        sender: {
          id: 'm1',
          name: 'Sarah Johnson',
          avatar: 'SJ',
          isAdmin: false
        },
        content: 'Thank you! One more question - will there be any notice posted before the maintenance?',
        timestamp: '2024-01-22T10:30:00',
        read: false
      }
    ]
  },
  {
    id: 2,
    member: {
      id: 'm2',
      name: 'Michael Chen',
      avatar: 'MC'
    },
    subject: 'Parking permit renewal',
    status: 'pending',
    lastMessageAt: '2024-01-21T16:20:00',
    unreadCount: 2,
    messages: [
      {
        id: 4,
        conversationId: 2,
        sender: {
          id: 'm2',
          name: 'Michael Chen',
          avatar: 'MC',
          isAdmin: false
        },
        content: 'I need to renew my parking permit but the online portal seems to be down. Can you help?',
        timestamp: '2024-01-21T16:20:00',
        read: false
      }
    ]
  },
  {
    id: 3,
    member: {
      id: 'm3',
      name: 'Emily Rodriguez',
      avatar: 'ER'
    },
    assignedAdmin: {
      id: 'a1',
      name: 'Community Admin',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    subject: 'Noise complaint',
    status: 'resolved',
    lastMessageAt: '2024-01-20T14:00:00',
    unreadCount: 0,
    messages: [
      {
        id: 5,
        conversationId: 3,
        sender: {
          id: 'm3',
          name: 'Emily Rodriguez',
          avatar: 'ER',
          isAdmin: false
        },
        content: 'There has been loud construction noise from unit 305 every morning at 7 AM. Can this be addressed?',
        timestamp: '2024-01-20T11:30:00',
        read: true
      },
      {
        id: 6,
        conversationId: 3,
        sender: {
          id: 'a1',
          name: 'Community Admin',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
          isAdmin: true
        },
        content: 'Thank you for bringing this to our attention. I\'ve contacted the resident in unit 305 and they\'ve agreed to limit construction work to after 9 AM on weekdays.',
        timestamp: '2024-01-20T14:00:00',
        read: true
      }
    ]
  }
];

const initialPhases: Phase[] = [
  {
    id: '1',
    name: 'Phase 1',
    description: 'Highland Development - North Section',
    mapImage: null,
    lots: [
      { id: 'A-01', number: 'Lot A-01', status: 'sold', position: { x: 200, y: 150 } },
      { id: 'A-02', number: 'Lot A-02', status: 'reserved', position: { x: 350, y: 180 } },
      { id: 'A-03', number: 'Lot A-03', status: 'reserved', position: { x: 500, y: 160 } },
      { id: 'A-04', number: 'Lot A-04', status: 'sold', position: { x: 280, y: 300 } },
    ],
    stats: { total: 4, available: 0, reserved: 2, sold: 2 }
  },
  {
    id: '2',
    name: 'Phase 2',
    description: 'Highland Development - South Section',
    mapImage: null,
    lots: [
      { id: 'B-01', number: 'Lot B-01', status: 'available', position: { x: 250, y: 200 } },
      { id: 'B-02', number: 'Lot B-02', status: 'available', position: { x: 400, y: 220 } },
      { id: 'B-03', number: 'Lot B-03', status: 'reserved', position: { x: 320, y: 350 } },
    ],
    stats: { total: 3, available: 2, reserved: 1, sold: 0 }
  },
  {
    id: '3',
    name: 'Phase 3',
    description: 'Highland Development - East Section',
    mapImage: null,
    lots: [
      { id: 'C-01', number: 'Lot C-01', status: 'sold', position: { x: 300, y: 180 } },
      { id: 'C-02', number: 'Lot C-02', status: 'sold', position: { x: 450, y: 250 } },
    ],
    stats: { total: 2, available: 0, reserved: 0, sold: 2 }
  }
];

export function CommunityDataProvider({ children, communityId }: { children: ReactNode; communityId: string }) {
  const [threads, setThreads] = useState<Thread[]>(initialThreads);
  const [reports, setReports] = useState<ReportedComment[]>(initialReports);
  const [activities, setActivities] = useState<AdminActivity[]>(initialActivities);
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [phases, setPhases] = useState<Phase[]>([]);
  const [phasesLoading, setPhasesLoading] = useState<boolean>(true);
  const [phasesError, setPhasesError] = useState<string | null>(null);

  // Fetch phases from API
  const refreshPhases = async () => {
    try {
      setPhasesLoading(true);
      setPhasesError(null);
      const backendPhases = await phaseApi.getPhases(communityId);

      // Transform backend phases to frontend format
      const transformedPhases = backendPhases.map(transformPhaseToFrontend);
      setPhases(transformedPhases);
    } catch (error) {
      console.error('Failed to fetch phases:', error);
      setPhasesError(error instanceof Error ? error.message : 'Failed to fetch phases');
      // Keep existing phases on error
    } finally {
      setPhasesLoading(false);
    }
  };

  // Load phases on mount
  useEffect(() => {
    refreshPhases();
  }, [communityId]);

  const logActivity = (activity: Omit<AdminActivity, 'id' | 'timestamp'>) => {
    const newActivity: AdminActivity = {
      ...activity,
      id: activities.length + 1,
      timestamp: new Date().toISOString()
    };
    setActivities(prev => [newActivity, ...prev]);
  };

  const addThread = (thread: Thread, adminName: string = 'Admin') => {
    setThreads(prev => [thread, ...prev]);
    logActivity({
      adminName,
      action: 'thread_created',
      targetType: 'thread',
      targetId: thread.id,
      targetTitle: thread.title,
      details: `Created new thread in ${thread.category} category`
    });
  };

  const updateThread = (id: number, updates: Partial<Thread>, adminName: string = 'Admin', action?: string) => {
    const thread = threads.find(t => t.id === id);
    setThreads(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));

    if (thread) {
      let activityAction: AdminActivity['action'] = 'thread_updated';
      let details = 'Thread updated';

      if (updates.isPinned === true) {
        activityAction = 'thread_pinned';
        details = 'Thread pinned to top';
      } else if (updates.isPinned === false) {
        activityAction = 'thread_unpinned';
        details = 'Thread unpinned';
      } else if (updates.status === 'closed') {
        activityAction = 'thread_closed';
        details = 'Thread closed for replies';
      } else if (updates.status === 'open') {
        activityAction = 'thread_opened';
        details = 'Thread reopened for replies';
      }

      logActivity({
        adminName,
        action: activityAction,
        targetType: 'thread',
        targetId: id,
        targetTitle: thread.title,
        details
      });
    }
  };

  const addReply = (threadId: number, reply: Reply, adminName: string = 'Admin') => {
    const thread = threads.find(t => t.id === threadId);
    setThreads(prev => prev.map(t =>
      t.id === threadId
        ? { ...t, replies: [...t.replies, reply], updatedAt: new Date().toISOString() }
        : t
    ));

    if (thread) {
      logActivity({
        adminName,
        action: 'reply_added',
        targetType: 'thread',
        targetId: threadId,
        targetTitle: thread.title,
        details: `Added reply to thread`
      });
    }
  };

  const reportComment = (report: Omit<ReportedComment, 'id' | 'reportedAt' | 'status'>) => {
    const newReport: ReportedComment = {
      ...report,
      id: reports.length + 1,
      reportedAt: new Date().toISOString(),
      status: 'pending'
    };
    setReports(prev => [newReport, ...prev]);
  };

  const updateReport = (id: number, updates: Partial<ReportedComment>, adminName: string = 'Admin') => {
    const report = reports.find(r => r.id === id);
    setReports(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));

    if (report) {
      let activityAction: AdminActivity['action'] = 'report_reviewed';
      let details = 'Report reviewed';

      if (updates.status === 'dismissed') {
        activityAction = 'report_dismissed';
        details = 'Report dismissed as not actionable';
      } else if (updates.actionTaken === 'deleted') {
        activityAction = 'comment_deleted';
        details = 'Comment deleted due to report';
      } else if (updates.actionTaken === 'warned') {
        activityAction = 'user_warned';
        details = 'User warned for inappropriate content';
      } else if (updates.actionTaken === 'banned') {
        activityAction = 'user_banned';
        details = 'User banned from community';
      }

      logActivity({
        adminName,
        action: activityAction,
        targetType: 'report',
        targetId: id,
        targetTitle: report.postTitle,
        details
      });
    }
  };

  const getThreadById = (id: number) => {
    return threads.find(t => t.id === id);
  };

  const sendMessage = (conversationId: number, content: string, adminName: string, adminAvatar?: string) => {
    const conversation = conversations.find(c => c.id === conversationId);
    if (!conversation) return;

    const newMessage: Message = {
      id: Math.max(...conversation.messages.map(m => m.id), 0) + 1,
      conversationId,
      sender: {
        id: 'current-admin',
        name: adminName,
        avatar: adminAvatar,
        isAdmin: true
      },
      content,
      timestamp: new Date().toISOString(),
      read: true
    };

    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          messages: [...conv.messages, newMessage],
          lastMessageAt: newMessage.timestamp,
          // Assign admin if not already assigned
          assignedAdmin: conv.assignedAdmin || {
            id: 'current-admin',
            name: adminName,
            avatar: adminAvatar
          }
        };
      }
      return conv;
    }));
  };

  const assignAdmin = (conversationId: number, adminName: string, adminAvatar?: string) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          assignedAdmin: {
            id: 'admin-' + Date.now(),
            name: adminName,
            avatar: adminAvatar
          }
        };
      }
      return conv;
    }));
  };

  const updateConversationStatus = (conversationId: number, status: Conversation['status']) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return { ...conv, status };
      }
      return conv;
    }));
  };

  const markMessagesAsRead = (conversationId: number) => {
    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          messages: conv.messages.map(msg => ({ ...msg, read: true })),
          unreadCount: 0
        };
      }
      return conv;
    }));
  };

  // Create a new phase via API
  const createPhase = async (phase: Omit<Phase, 'id' | 'lots' | 'stats'>) => {
    try {
      const backendPhaseData = transformPhaseToBackendCreate(phase);
      const createdPhase = await phaseApi.createPhase(communityId, backendPhaseData);

      // Transform and add to local state
      const frontendPhase = transformPhaseToFrontend(createdPhase);
      setPhases(prev => [...prev, frontendPhase]);
    } catch (error) {
      console.error('Failed to create phase:', error);
      throw error;
    }
  };

  // Upload phase map image via API
  const updatePhaseMap = async (phaseId: string, mapImageDataUrl: string) => {
    try {
      // Convert data URL to File
      const response = await fetch(mapImageDataUrl);
      const blob = await response.blob();
      const file = new File([blob], `phase-${phaseId}-map.png`, { type: 'image/png' });

      // Upload to backend
      const uploadResponse = await phaseApi.uploadPhaseMap(communityId, parseInt(phaseId), file);

      // Update local state with the backend URL
      setPhases(prev => prev.map(phase =>
        phase.id === phaseId ? { ...phase, mapImage: uploadResponse.site_plan_image_url } : phase
      ));
    } catch (error) {
      console.error('Failed to upload phase map:', error);
      throw error;
    }
  };

  // Add a lot via API
  const addLot = async (phaseId: string, lot: Lot) => {
    try {
      const backendLotData = transformLotToBackendCreate(lot, parseInt(phaseId), communityId);
      const createdLot = await phaseApi.createLot(communityId, parseInt(phaseId), backendLotData);

      // Refresh phases to get updated data
      await refreshPhases();
    } catch (error) {
      console.error('Failed to add lot:', error);
      throw error;
    }
  };

  // Update a lot via API
  const updateLot = async (phaseId: string, lotId: string, updates: Partial<Lot>) => {
    try {
      const backendUpdates = transformLotToBackendUpdate(updates);
      await phaseApi.updateLot(communityId, parseInt(phaseId), parseInt(lotId), backendUpdates);

      // Refresh phases to get updated data
      await refreshPhases();
    } catch (error) {
      console.error('Failed to update lot:', error);
      throw error;
    }
  };

  return (
    <CommunityDataContext.Provider
      value={{
        threads,
        reports,
        activities,
        conversations,
        phases,
        phasesLoading,
        phasesError,
        addThread,
        updateThread,
        addReply,
        reportComment,
        updateReport,
        getThreadById,
        logActivity,
        sendMessage,
        assignAdmin,
        updateConversationStatus,
        markMessagesAsRead,
        createPhase,
        updatePhaseMap,
        addLot,
        updateLot,
        refreshPhases
      }}
    >
      {children}
    </CommunityDataContext.Provider>
  );
}

export function useCommunityData() {
  const context = useContext(CommunityDataContext);
  if (context === undefined) {
    throw new Error('useCommunityData must be used within a CommunityDataProvider');
  }
  return context;
}
