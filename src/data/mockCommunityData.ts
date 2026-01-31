/**
 * Mock Data for Community Profile
 * Extracted from community profile page for reusability
 */

import {
  FeedPost,
  CommunityMember,
  CommunityEvent,
  CommunityMedia,
  DevelopmentPhase,
} from '@/types/communityProfile';

// Mock community data function
export const getCommunityData = (id: string, userId?: string) => {
  const communities: Record<string, any> = {
    'CMY-1769127339-KYCXMZ': {
      id: 'CMY-1769127339-KYCXMZ',
      name: 'The Highlands',
      location: 'Porter, TX',
      category: 'Residential Development',
      website: 'artitec.io/highlands',
      tagline: 'public community',
      created: 'Oct 2023',
      description: `The Highlands is a vibrant, welcoming community nestled among rolling hills and scenic green spaces. Residents enjoy access to award-winning amenities including a resort-style pool, modern clubhouse, playgrounds, and miles of walking trails.

Founded in late 2023, our mission is to provide a safe, high-quality environment for critique, collaboration, and learning. With a strong sense of neighborly spirit, The Highlands offers year-round events, top-tier builders, and an active community dedicated to enhancing quality of life for all.

We host weekly challenges, monthly meetups, and an annual showcase of our members' best work. Join us to push the boundaries of what is possible in community living.`,
      stats: {
        members: '1.2k',
        dailyPosts: '142',
        support: '24/7',
        followers: '874',
      },
      memberCount: 1248,
      coverType: 'video', // 'images' | 'video' | 'both'
      coverImages: [
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564',
        'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2564',
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2564',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2564',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2564',
      ],
      coverVideo: 'https://www.youtube.com/embed/V43L3yn_uUo?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&enablejsapi=1&hd=1&vq=hd1080&quality=highres',
      coverVideoType: 'youtube', // 'youtube' | 'file'
      coverImage:
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564',
      avatar: '/artitec-logo.png', // Temporary - replace with /images/highlands-logo.jpg when ready
      isActive: true,
      ownerId: userId,
    },
    'CMY-2': {
      id: 'CMY-2',
      name: 'Oak Valley',
      location: 'Spring, TX',
      category: 'Residential Development',
      website: 'artitec.io/oakvalley',
      tagline: 'public community',
      created: 'Jan 2024',
      description: `Oak Valley is a modern residential community featuring contemporary homes, pristine landscaping, and family-friendly amenities. Our residents enjoy access to state-of-the-art facilities including fitness centers, sports courts, community gardens, and nature trails.

Established in early 2024, Oak Valley is committed to fostering a welcoming environment where neighbors become friends. Our community hosts regular social events, educational workshops, and recreational activities for all ages.

Join us in building a community that values quality, sustainability, and connection. Oak Valley is where modern living meets timeless community values.`,
      stats: {
        members: '856',
        dailyPosts: '98',
        support: '24/7',
        followers: '523',
      },
      memberCount: 856,
      coverType: 'images',
      coverImages: [
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2564',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2564',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2564',
      ],
      coverVideo: null,
      coverImage:
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2564',
      avatar:
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2670',
      isActive: true,
      ownerId: userId,
    },
  };

  return communities[id] || communities['CMY-1769127339-KYCXMZ'];
};

// Mock community posts
export const communityPosts: FeedPost[] = [
  {
    id: '1',
    user: {
      id: '1',
      name: 'Sarah Johnson',
      username: 'sarahj',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      verified: true
    },
    imageURL: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    gallery: [],
    caption: 'Just moved into our new home in The Highlands! The community amenities are amazing. Can\'t wait to meet our neighbors! 🏡✨',
    liked: false,
    likeCount: 45,
    saved: false,
    timestamp: new Date('2024-01-15T10:30:00'),
    commentCount: 12,
    community: 'The Highlands'
  },
  {
    id: '2',
    user: {
      id: '2',
      name: 'Mike Chen',
      username: 'mikechen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      verified: false
    },
    imageURL: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    gallery: [],
    caption: 'Pool day at The Highlands clubhouse! This community is unbeatable. 🏊‍♂️☀️',
    liked: true,
    likeCount: 89,
    saved: true,
    timestamp: new Date('2024-01-14T15:45:00'),
    commentCount: 23,
    community: 'The Highlands'
  },
  {
    id: '3',
    user: {
      id: '3',
      name: 'Emily Rodriguez',
      username: 'emilyrod',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      verified: true
    },
    imageURL: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    gallery: [],
    caption: 'Community event tonight! Join us at the clubhouse for movie night. Bring the whole family! 🎬🍿',
    liked: false,
    likeCount: 67,
    saved: false,
    timestamp: new Date('2024-01-13T18:20:00'),
    commentCount: 31,
    community: 'The Highlands'
  },
  {
    id: '4',
    user: {
      id: '4',
      name: 'James Wilson',
      username: 'jameswilson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      verified: true
    },
    imageURL: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    gallery: [],
    caption: 'Beautiful morning walk around the neighborhood. The landscaping team does an incredible job!',
    liked: true,
    likeCount: 52,
    saved: false,
    timestamp: new Date('2024-01-12T08:15:00'),
    commentCount: 18,
    community: 'The Highlands'
  },
  {
    id: '5',
    user: {
      id: '5',
      name: 'Jessica Taylor',
      username: 'jessicataylor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      verified: false
    },
    imageURL: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800',
    gallery: [],
    caption: 'Hosting a BBQ this weekend! All neighbors welcome. Let\'s build this amazing community together!',
    liked: false,
    likeCount: 73,
    saved: true,
    timestamp: new Date('2024-01-11T16:30:00'),
    commentCount: 29,
    community: 'The Highlands'
  },
  {
    id: '6',
    user: {
      id: '6',
      name: 'Robert Anderson',
      username: 'robertanderson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      verified: true
    },
    imageURL: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    gallery: [],
    caption: 'Our new home office setup with a view of the community park. Working from home never looked so good!',
    liked: true,
    likeCount: 95,
    saved: false,
    timestamp: new Date('2024-01-10T14:00:00'),
    commentCount: 15,
    community: 'The Highlands'
  },
  {
    id: '7',
    user: {
      id: '7',
      name: 'Amanda Lee',
      username: 'amandalee',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
      verified: false
    },
    imageURL: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    gallery: [],
    caption: 'Kids playground is amazing! My children absolutely love it here. Best decision we ever made.',
    liked: false,
    likeCount: 61,
    saved: false,
    timestamp: new Date('2024-01-09T11:45:00'),
    commentCount: 22,
    community: 'The Highlands'
  },
  {
    id: '8',
    user: {
      id: '8',
      name: 'Kevin Martinez',
      username: 'kevinmartinez',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
      verified: true
    },
    imageURL: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800',
    gallery: [],
    caption: 'Sunset views from the walking trail. The Highlands really is the perfect place to call home.',
    liked: true,
    likeCount: 108,
    saved: true,
    timestamp: new Date('2024-01-08T19:30:00'),
    commentCount: 35,
    community: 'The Highlands'
  },
  {
    id: '9',
    user: {
      id: '9',
      name: 'Lauren Brown',
      username: 'laurenbrown',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
      verified: false
    },
    imageURL: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800',
    gallery: [],
    caption: 'Community garden harvest! Fresh vegetables for everyone. Thank you to all the volunteers!',
    liked: false,
    likeCount: 78,
    saved: false,
    timestamp: new Date('2024-01-07T10:00:00'),
    commentCount: 27,
    community: 'The Highlands'
  },
  {
    id: '10',
    user: {
      id: '10',
      name: 'Daniel Garcia',
      username: 'danielgarcia',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop',
      verified: true
    },
    imageURL: 'https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800',
    gallery: [],
    caption: 'Tennis courts are top-notch! Anyone up for a match this weekend?',
    liked: true,
    likeCount: 44,
    saved: false,
    timestamp: new Date('2024-01-06T13:15:00'),
    commentCount: 19,
    community: 'The Highlands'
  },
  {
    id: '11',
    user: {
      id: '11',
      name: 'Sophia Davis',
      username: 'sophiadavis',
      avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=100&h=100&fit=crop',
      verified: false
    },
    imageURL: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?w=800',
    gallery: [],
    caption: 'Holiday decorations contest! Our street is looking festive. Love this community spirit!',
    liked: false,
    likeCount: 92,
    saved: true,
    timestamp: new Date('2024-01-05T17:45:00'),
    commentCount: 41,
    community: 'The Highlands'
  },
  {
    id: '12',
    user: {
      id: '12',
      name: 'Christopher Moore',
      username: 'chrismoore',
      avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop',
      verified: true
    },
    imageURL: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
    gallery: [],
    caption: 'Morning yoga session at the community center. Join us every Saturday at 8 AM!',
    liked: true,
    likeCount: 56,
    saved: false,
    timestamp: new Date('2024-01-04T09:00:00'),
    commentCount: 14,
    community: 'The Highlands'
  }
];

// Mock community members
export const communityMembers: CommunityMember[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    username: 'sarahj',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    role: 'Resident',
    joinedDate: new Date('2024-01-10'),
    verified: true,
    postCount: 24,
    address: '123 Highland Dr'
  },
  {
    id: '2',
    name: 'Mike Chen',
    username: 'mikechen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    role: 'HOA Board',
    joinedDate: new Date('2023-10-15'),
    verified: true,
    postCount: 156,
    address: '456 Valley View Ln'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    username: 'emilyrod',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    role: 'Resident',
    joinedDate: new Date('2023-11-20'),
    verified: true,
    postCount: 87,
    address: '789 Oak Ridge Ct'
  },
  {
    id: '4',
    name: 'David Martinez',
    username: 'davidm',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    role: 'Builder',
    joinedDate: new Date('2023-10-01'),
    verified: true,
    postCount: 203,
    address: 'Highland Homes LLC'
  },
  {
    id: '5',
    name: 'Jessica Williams',
    username: 'jessicaw',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    role: 'Property Manager',
    joinedDate: new Date('2023-09-25'),
    verified: true,
    postCount: 412,
    address: 'Management Office'
  },
  {
    id: '6',
    name: 'Robert Taylor',
    username: 'robertt',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    role: 'HOA Board',
    joinedDate: new Date('2023-10-05'),
    verified: true,
    postCount: 178,
    address: '321 Pine Hill Way'
  },
  {
    id: '7',
    name: 'Amanda Lee',
    username: 'amandalee',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    role: 'Resident',
    joinedDate: new Date('2023-12-01'),
    verified: false,
    postCount: 45,
    address: '654 Maple Grove Dr'
  },
  {
    id: '8',
    name: 'James Wilson',
    username: 'jameswilson',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    role: 'Resident',
    joinedDate: new Date('2024-01-05'),
    verified: false,
    postCount: 12,
    address: '987 Cedar Point Ln'
  },
  {
    id: '9',
    name: 'Maria Garcia',
    username: 'mariag',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
    role: 'Admin',
    joinedDate: new Date('2023-09-20'),
    verified: true,
    postCount: 531,
    address: 'Community Admin'
  },
  {
    id: '10',
    name: 'Christopher Brown',
    username: 'chrisbrown',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop',
    role: 'Resident',
    joinedDate: new Date('2023-11-10'),
    verified: false,
    postCount: 63,
    address: '147 Birch Wood Ct'
  },
  {
    id: '11',
    name: 'Lisa Anderson',
    username: 'lisaa',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
    role: 'HOA Board',
    joinedDate: new Date('2023-10-12'),
    verified: true,
    postCount: 194,
    address: '258 Willow Creek Dr'
  },
  {
    id: '12',
    name: 'Thomas Moore',
    username: 'thomasm',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop',
    role: 'Resident',
    joinedDate: new Date('2023-12-15'),
    verified: false,
    postCount: 31,
    address: '369 Elm Street'
  }
];

// Mock community events
export const communityEvents: CommunityEvent[] = [
  {
    id: '1',
    title: 'Summer Pool Party',
    description: 'Join us for our annual summer pool party! BBQ, music, games for kids, and great company. Bring your swim gear and sunscreen!',
    date: new Date('2025-01-15'),
    time: '2:00 PM - 6:00 PM',
    location: 'Community Pool & Clubhouse',
    imageURL: 'https://images.unsplash.com/photo-1530542666989-b38c85ab21b5?w=800',
    category: 'Social',
    attendeeCount: 45,
    maxAttendees: 100,
    isRSVPd: true,
    organizer: {
      name: 'Jessica Williams',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
    }
  },
  {
    id: '2',
    title: 'HOA Board Meeting',
    description: 'Monthly HOA board meeting to discuss community updates, budget review, and upcoming maintenance projects. All residents welcome.',
    date: new Date('2025-01-08'),
    time: '7:00 PM - 9:00 PM',
    location: 'Clubhouse Meeting Room',
    category: 'Meeting',
    attendeeCount: 23,
    isRSVPd: false,
    organizer: {
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    }
  },
  {
    id: '3',
    title: 'Community Garage Sale',
    description: 'Annual neighborhood garage sale! Clear out your clutter and find great deals. Set up your booth in your driveway or the common area.',
    date: new Date('2025-01-22'),
    time: '8:00 AM - 2:00 PM',
    location: 'Throughout Community',
    imageURL: 'https://images.unsplash.com/photo-1607083681126-c615a2b8c6f7?w=800',
    category: 'Social',
    attendeeCount: 67,
    isRSVPd: true,
    organizer: {
      name: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    }
  },
  {
    id: '4',
    title: 'Landscape Maintenance Day',
    description: 'Community-wide landscape maintenance and beautification project. Volunteers needed! We provide tools, gloves, and refreshments.',
    date: new Date('2025-01-12'),
    time: '9:00 AM - 1:00 PM',
    location: 'Main Entrance & Common Areas',
    category: 'Maintenance',
    attendeeCount: 28,
    maxAttendees: 50,
    isRSVPd: false,
    organizer: {
      name: 'David Martinez',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    }
  },
  {
    id: '5',
    title: 'Tennis Tournament',
    description: 'Annual community tennis tournament! Singles and doubles categories. Prizes for winners. All skill levels welcome.',
    date: new Date('2025-01-28'),
    time: '10:00 AM - 4:00 PM',
    location: 'Community Tennis Courts',
    imageURL: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800',
    category: 'Sports',
    attendeeCount: 32,
    maxAttendees: 40,
    isRSVPd: true,
    organizer: {
      name: 'Robert Taylor',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
    }
  },
  {
    id: '6',
    title: 'Holiday Lights Contest',
    description: 'Annual holiday lights decorating contest! Judges will tour the neighborhood. Prizes for best display in multiple categories.',
    date: new Date('2024-12-20'),
    time: '6:00 PM - 8:00 PM',
    location: 'Throughout Community',
    imageURL: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800',
    category: 'Holiday',
    attendeeCount: 89,
    isRSVPd: true,
    organizer: {
      name: 'Amanda Lee',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
    }
  },
  {
    id: '7',
    title: 'Movie Night Under the Stars',
    description: 'Family-friendly outdoor movie night! Bring blankets and lawn chairs. Popcorn and drinks provided. This month: Classic family adventure film.',
    date: new Date('2025-02-05'),
    time: '7:30 PM - 10:00 PM',
    location: 'Community Green Space',
    imageURL: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800',
    category: 'Social',
    attendeeCount: 12,
    maxAttendees: 150,
    isRSVPd: false,
    organizer: {
      name: 'Jessica Williams',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
    }
  },
  {
    id: '8',
    title: 'Thanksgiving Potluck',
    description: 'Community Thanksgiving potluck dinner! Bring your favorite dish to share. Turkey and beverages provided by HOA.',
    date: new Date('2024-11-28'),
    time: '4:00 PM - 8:00 PM',
    location: 'Clubhouse Main Hall',
    imageURL: 'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=800',
    category: 'Holiday',
    attendeeCount: 124,
    isRSVPd: true,
    organizer: {
      name: 'Maria Garcia',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop'
    }
  }
];

// Mock community media
export const communityMedia: CommunityMedia[] = [
  {
    id: '1',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    title: 'New Construction Progress - Phase 3',
    uploadedBy: {
      name: 'David Martinez',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-12-20'),
    views: 342,
    category: 'Construction',
    tags: [
      {
        id: '1-1',
        label: 'Phase 3',
        addedBy: { name: 'David Martinez', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
        addedDate: new Date('2024-12-20')
      },
      {
        id: '1-2',
        label: 'Progress Update',
        addedBy: { name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
        addedDate: new Date('2024-12-21')
      }
    ]
  },
  {
    id: '2',
    type: 'video',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    title: 'Community Pool Grand Opening',
    uploadedBy: {
      name: 'Jessica Williams',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-12-15'),
    views: 1248,
    category: 'Events',
    tags: [
      {
        id: '2-1',
        label: 'Pool',
        addedBy: { name: 'Jessica Williams', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
        addedDate: new Date('2024-12-15')
      }
    ]
  },
  {
    id: '3',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    title: 'Clubhouse Interior Design',
    uploadedBy: {
      name: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-12-18'),
    views: 567,
    category: 'Amenities',
    tags: []
  },
  {
    id: '4',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1530542666989-b38c85ab21b5?w=800',
    title: 'Summer BBQ Event 2024',
    uploadedBy: {
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-12-10'),
    views: 823,
    category: 'Events',
    tags: []
  },
  {
    id: '5',
    type: 'video',
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    title: 'Landscape Transformation Timelapse',
    uploadedBy: {
      name: 'David Martinez',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-12-05'),
    views: 2134,
    category: 'Landscape',
    tags: []
  },
  {
    id: '6',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    title: 'Model Home Showcase',
    uploadedBy: {
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-11-28'),
    views: 1456,
    category: 'Construction',
    tags: []
  },
  {
    id: '7',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1607083681126-c615a2b8c6f7?w=800',
    title: 'Community Garage Sale',
    uploadedBy: {
      name: 'Amanda Lee',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-11-22'),
    views: 645,
    category: 'Community',
    tags: []
  },
  {
    id: '8',
    type: 'video',
    url: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800',
    title: 'Tennis Tournament Highlights',
    uploadedBy: {
      name: 'Robert Taylor',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-11-18'),
    views: 987,
    category: 'Events',
    tags: []
  },
  {
    id: '9',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1585128792020-803d29415281?w=800',
    title: 'Walking Trails & Green Spaces',
    uploadedBy: {
      name: 'Lisa Anderson',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-11-15'),
    views: 734,
    category: 'Landscape',
    tags: []
  },
  {
    id: '10',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800',
    title: 'Holiday Lights Display',
    uploadedBy: {
      name: 'Christopher Brown',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-11-10'),
    views: 1892,
    category: 'Community',
    tags: []
  },
  {
    id: '11',
    type: 'video',
    url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
    thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
    title: 'Amenities Tour Video',
    uploadedBy: {
      name: 'Jessica Williams',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-11-05'),
    views: 3421,
    category: 'Amenities',
    tags: []
  },
  {
    id: '12',
    type: 'photo',
    url: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800',
    title: 'Movie Night Setup',
    uploadedBy: {
      name: 'Maria Garcia',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop'
    },
    uploadedDate: new Date('2024-10-28'),
    views: 456,
    category: 'Events',
    tags: []
  }
];

// Mock active builders data
export const activeBuilders = [
  {
    name: 'Sarah Jenks',
    project: 'Phase 3',
    tags: ['Builder', 'Active'],
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
  },
  {
    name: 'Alex Morrison',
    project: 'Phase 2',
    tags: ['Builder', 'HOA'],
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop',
  },
  {
    name: 'Michelle Wu',
    project: 'Phase 1',
    tags: ['Developer', 'Active'],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
  },
  {
    name: 'Davide Rossi',
    project: 'Phase 4',
    tags: ['Builder', 'New'],
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
  },
];

// Mock community guidelines
export const guidelines = [
  {
    title: 'Be Respectful & Constructive',
    description: 'Critique the work, not the person. Keep feedback actionable and kind.',
  },
  {
    title: 'Community First',
    description: 'We embrace collaboration and transparency. Please participate in community events.',
  },
  {
    title: 'No Spam',
    description: 'Limit promotion to the designated channels only.',
  },
  {
    title: 'Safe for Work',
    description: 'This is a family-friendly community. No explicit content allowed.',
  },
];

// Mock leadership team
export const leadershipTeam = [
  {
    name: 'Marcus Chen',
    role: 'Founder & Creative Lead',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    verified: true,
  },
  {
    name: 'Elara Vance',
    role: 'Head of Community',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    verified: false,
  },
];

// Development Phases Data
export const developmentPhases: DevelopmentPhase[] = [
  {
    id: 'phase-1',
    name: 'Phase 1 - The Meadows',
    status: 'completed',
    description: 'Our inaugural phase featuring 85 premium homesites along scenic meadow views. Fully sold out with 100% construction completion.',
    timeline: {
      start: new Date('2022-03-01'),
      end: new Date('2023-11-30'),
      completionPercentage: 100,
    },
    stats: {
      totalLots: 85,
      soldLots: 85,
      availableLots: 0,
      reservedLots: 0,
    },
    siteplan: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop',
    builders: [
      {
        name: 'Highland Custom Homes',
        logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
        lotsBuilding: 45,
        specialties: ['Luxury Estates', 'Custom Design', 'Smart Home Integration'],
      },
      {
        name: 'Porter Valley Builders',
        logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
        lotsBuilding: 40,
        specialties: ['Family Homes', 'Energy Efficient', 'Traditional Style'],
      },
    ],
    floorPlans: [
      {
        id: 'fp-1',
        name: 'The Aspen',
        image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&h=400&fit=crop',
        sqft: '3,245',
        beds: 4,
        baths: 3.5,
        startingPrice: '$425,000',
        builder: 'Highland Custom Homes',
      },
      {
        id: 'fp-2',
        name: 'The Oakmont',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500&h=400&fit=crop',
        sqft: '2,890',
        beds: 3,
        baths: 2.5,
        startingPrice: '$385,000',
        builder: 'Porter Valley Builders',
      },
    ],
    amenities: ['Community Pool', 'Walking Trails', 'Playground', 'Dog Park'],
    highlights: [
      'First phase - completely sold out',
      'Award-winning builders',
      'Scenic meadow and pond views',
      'Mature landscaping throughout',
    ],
  },
  {
    id: 'phase-2',
    name: 'Phase 2 - Highland Ridge',
    status: 'current',
    description: 'Currently under active development with 120 homesites. Featuring elevated lots with panoramic views and premium amenities. 68% sold with homes in various stages of construction.',
    timeline: {
      start: new Date('2023-06-01'),
      end: null,
      completionPercentage: 68,
    },
    stats: {
      totalLots: 120,
      soldLots: 82,
      availableLots: 28,
      reservedLots: 10,
    },
    siteplan: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&h=600&fit=crop',
    builders: [
      {
        name: 'Highland Custom Homes',
        logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
        lotsBuilding: 52,
        specialties: ['Luxury Estates', 'Custom Design', 'Smart Home Integration'],
      },
      {
        name: 'Porter Valley Builders',
        logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop',
        lotsBuilding: 38,
        specialties: ['Family Homes', 'Energy Efficient', 'Traditional Style'],
      },
      {
        name: 'Sunset Ridge Construction',
        logo: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=100&h=100&fit=crop',
        lotsBuilding: 30,
        specialties: ['Modern Design', 'Sustainable Building', 'Open Concepts'],
      },
    ],
    floorPlans: [
      {
        id: 'fp-3',
        name: 'The Everest',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=400&fit=crop',
        sqft: '4,120',
        beds: 5,
        baths: 4.5,
        startingPrice: '$565,000',
        builder: 'Highland Custom Homes',
      },
      {
        id: 'fp-4',
        name: 'The Summit',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&h=400&fit=crop',
        sqft: '3,680',
        beds: 4,
        baths: 3.5,
        startingPrice: '$495,000',
        builder: 'Sunset Ridge Construction',
      },
      {
        id: 'fp-5',
        name: 'The Vista',
        image: 'https://images.unsplash.com/photo-1600573472556-e636c2acda6c?w=500&h=400&fit=crop',
        sqft: '3,125',
        beds: 4,
        baths: 3,
        startingPrice: '$445,000',
        builder: 'Porter Valley Builders',
      },
    ],
    amenities: [
      'Resort-Style Pool & Splash Pad',
      'Clubhouse with Fitness Center',
      'Tennis & Pickleball Courts',
      'Covered Pavilions',
      'Scenic Overlook',
      'Nature Trails - 2.5 miles',
    ],
    highlights: [
      '68% sold - limited availability',
      'Elevated lots with hill country views',
      'Three premier builders',
      'Multiple new floor plans available',
      'Resort-style amenities included',
    ],
  },
  {
    id: 'phase-3',
    name: 'Phase 3 - Creekside Estate',
    status: 'upcoming',
    description: 'Future phase planned for Q3 2025, featuring 95 exclusive waterfront and creekside lots. Pre-registration opening soon.',
    timeline: {
      start: new Date('2025-09-01'),
      end: null,
      completionPercentage: 0,
    },
    stats: {
      totalLots: 95,
      soldLots: 0,
      availableLots: 95,
      reservedLots: 0,
    },
    siteplan: 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=800&h=600&fit=crop',
    builders: [
      {
        name: 'Highland Custom Homes',
        logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
        lotsBuilding: 0,
        specialties: ['Luxury Estates', 'Custom Design', 'Waterfront Homes'],
      },
      {
        name: 'Creekstone Builders',
        logo: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=100&h=100&fit=crop',
        lotsBuilding: 0,
        specialties: ['Estate Homes', 'Natural Integration', 'Luxury Finishes'],
      },
    ],
    floorPlans: [
      {
        id: 'fp-6',
        name: 'The Riverside',
        image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=500&h=400&fit=crop',
        sqft: '4,850',
        beds: 5,
        baths: 5.5,
        startingPrice: '$685,000',
        builder: 'Creekstone Builders',
      },
      {
        id: 'fp-7',
        name: 'The Watermark',
        image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=500&h=400&fit=crop',
        sqft: '4,325',
        beds: 5,
        baths: 4.5,
        startingPrice: '$625,000',
        builder: 'Highland Custom Homes',
      },
    ],
    amenities: [
      'Private Creek Access',
      'Fishing Pier',
      'Waterfront Park',
      'Kayak Launch',
      'Nature Preserve',
      'Bike Trails',
    ],
    highlights: [
      'Premium waterfront & creekside lots',
      'Natural preserve integration',
      'Limited release - exclusive opportunity',
      'Larger lot sizes (10,000+ sq ft avg)',
      'Pre-registration available',
    ],
  },
];
