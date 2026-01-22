# ProfileLayout Component

A reusable, generic profile layout system that supports multiple account types (Community, Builder, and Buyer).

## Architecture

```
src/
├── types/
│   └── profile.ts                    # Type definitions
└── components/
    └── ProfileLayout/
        ├── index.tsx                 # Main ProfileLayout component
        ├── ProfileCover.tsx          # Cover media (video/carousel)
        ├── ProfileHeader.tsx         # Avatar, name, metadata, actions
        ├── ProfileTabs.tsx           # Tab navigation
        └── README.md                 # This file
```

## Features

- **Multi-format Cover Media**: Support for YouTube videos, uploaded videos, and image carousels
- **Editable Profiles**: Built-in upload functionality for avatars and cover media
- **Flexible Tabs**: Configurable tab system with badges
- **Responsive Design**: Mobile-first, fully responsive layout
- **Type-Safe**: Full TypeScript support with comprehensive interfaces
- **Account Agnostic**: Works for Community, Builder, and Buyer profiles

## Basic Usage

```tsx
import ProfileLayout from '@/components/ProfileLayout';
import { ProfileLayoutProps } from '@/types/profile';

export default function MyProfilePage() {
  const profileData: ProfileLayoutProps = {
    profile: {
      id: 'profile-123',
      type: 'community',
      avatar: '/images/avatar.png',
      name: 'The Highlands',
      tagline: 'public community',
      description: 'A modern residential community...',
      coverMedia: {
        type: 'both',
        images: ['/cover1.jpg', '/cover2.jpg'],
        video: 'https://youtube.com/watch?v=...',
        videoType: 'youtube',
      },
    },
    metadata: [
      { icon: <MapPin />, label: 'Location', value: 'Porter, TX' },
      { icon: <Users />, label: 'Members', value: '1,248' },
    ],
    actions: [
      { label: 'Follow', onClick: handleFollow, variant: 'primary' },
      { label: 'Share', onClick: handleShare, variant: 'outline' },
    ],
    tabs: [
      { id: 'feed', label: 'Feed', content: <FeedTab /> },
      { id: 'about', label: 'About', content: <AboutTab /> },
    ],
    canEdit: true,
  };

  return <ProfileLayout {...profileData} />;
}
```

## Examples by Account Type

### 1. Community Profile

```tsx
import ProfileLayout from '@/components/ProfileLayout';
import { MapPin, Users, Calendar, Globe } from 'lucide-react';

function CommunityProfile({ communityId }: { communityId: string }) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <ProfileLayout
      profile={{
        id: communityId,
        type: 'community',
        name: 'The Highlands',
        tagline: 'public community',
        avatar: '/community/highlands-logo.png',
        coverMedia: {
          type: 'both',
          video: 'https://youtube.com/watch?v=abc123',
          videoType: 'youtube',
          images: [
            '/community/highlands-1.jpg',
            '/community/highlands-2.jpg',
            '/community/highlands-3.jpg',
          ],
        },
      }}
      metadata={[
        { icon: <MapPin size={16} />, label: 'Location', value: 'Porter, TX' },
        { icon: <Users size={16} />, label: 'Members', value: '1,248' },
        { icon: <Calendar size={16} />, label: 'Created', value: 'Oct 2023' },
        {
          icon: <Globe size={16} />,
          label: 'Website',
          value: 'highlands-community.com',
          link: true,
          url: 'https://highlands-community.com',
        },
      ]}
      actions={[
        {
          label: isFollowing ? 'Following' : 'Follow',
          onClick: () => setIsFollowing(!isFollowing),
          variant: isFollowing ? 'secondary' : 'primary',
        },
        {
          label: 'Join',
          onClick: () => console.log('Join clicked'),
          variant: 'secondary',
        },
        {
          label: 'Share',
          onClick: () => console.log('Share clicked'),
          variant: 'outline',
        },
      ]}
      tabs={[
        { id: 'feed', label: 'Feed', badge: 142, content: <CommunityFeed /> },
        { id: 'members', label: 'Members', badge: 1248, content: <MembersList /> },
        { id: 'events', label: 'Events', content: <EventsList /> },
        { id: 'media', label: 'Media', content: <MediaGallery /> },
        { id: 'about', label: 'About', content: <CommunityAbout /> },
        { id: 'phases', label: 'Phases', content: <DevelopmentPhases /> },
      ]}
      sidebar={<CommunityInfoSidebar />}
      canEdit={true}
      onProfileUpdate={async (updates) => {
        // Handle profile updates
        await updateCommunityProfile(communityId, updates);
      }}
    />
  );
}
```

### 2. Builder Profile

```tsx
import ProfileLayout from '@/components/ProfileLayout';
import { MapPin, Home, Award, Calendar } from 'lucide-react';

function BuilderProfile({ builderId }: { builderId: string }) {
  return (
    <ProfileLayout
      profile={{
        id: builderId,
        type: 'builder',
        name: 'Highland Homes',
        tagline: 'Building Dreams, Creating Communities',
        avatar: '/builders/highland-logo.png',
        coverMedia: {
          type: 'images',
          images: [
            '/builders/project-1.jpg',
            '/builders/project-2.jpg',
            '/builders/project-3.jpg',
            '/builders/project-4.jpg',
          ],
        },
      }}
      metadata={[
        { icon: <MapPin size={16} />, label: 'Service Area', value: 'Dallas-Fort Worth' },
        { icon: <Home size={16} />, label: 'Homes Built', value: '5,420+' },
        { icon: <Award size={16} />, label: 'Awards', value: '23' },
        { icon: <Calendar size={16} />, label: 'Since', value: '1985' },
      ]}
      actions={[
        {
          label: 'Follow',
          onClick: () => console.log('Follow'),
          variant: 'primary',
        },
        {
          label: 'Contact',
          onClick: () => console.log('Contact'),
          variant: 'secondary',
        },
        {
          label: 'View Homes',
          onClick: () => console.log('View Homes'),
          variant: 'outline',
        },
      ]}
      tabs={[
        { id: 'portfolio', label: 'Portfolio', content: <BuilderPortfolio /> },
        { id: 'homes', label: 'Available Homes', badge: 47, content: <AvailableHomes /> },
        { id: 'communities', label: 'Communities', badge: 12, content: <BuilderCommunities /> },
        { id: 'floor-plans', label: 'Floor Plans', content: <FloorPlans /> },
        { id: 'about', label: 'About', content: <BuilderAbout /> },
        { id: 'reviews', label: 'Reviews', content: <BuilderReviews /> },
      ]}
      sidebar={<BuilderInfoSidebar />}
      canEdit={false}
      breadcrumbs={[
        { label: 'Builders', href: '/builders' },
        { label: 'Highland Homes' },
      ]}
    />
  );
}
```

### 3. Buyer Profile

```tsx
import ProfileLayout from '@/components/ProfileLayout';
import { DollarSign, Calendar, Home, MapPin } from 'lucide-react';

function BuyerProfile({ buyerId, isOwnProfile }: { buyerId: string; isOwnProfile: boolean }) {
  return (
    <ProfileLayout
      profile={{
        id: buyerId,
        type: 'buyer',
        name: 'John Smith',
        tagline: 'Looking for 3BR in Frisco',
        avatar: '/buyers/john-avatar.jpg',
        coverMedia: {
          type: 'images',
          images: [
            '/buyers/inspiration-1.jpg',
            '/buyers/inspiration-2.jpg',
            '/buyers/inspiration-3.jpg',
          ],
        },
      }}
      metadata={[
        { icon: <DollarSign size={16} />, label: 'Budget', value: '$400k - $550k' },
        { icon: <Calendar size={16} />, label: 'Timeline', value: '3-6 months' },
        { icon: <Home size={16} />, label: 'Property Type', value: 'Single Family' },
        { icon: <MapPin size={16} />, label: 'Preferred Area', value: 'Frisco, TX' },
      ]}
      actions={
        isOwnProfile
          ? [
              {
                label: 'Edit Profile',
                onClick: () => console.log('Edit'),
                variant: 'primary',
              },
            ]
          : [
              {
                label: 'Message',
                onClick: () => console.log('Message'),
                variant: 'primary',
              },
            ]
      }
      tabs={[
        { id: 'saved', label: 'Saved Homes', badge: 23, content: <SavedHomes /> },
        { id: 'tours', label: 'Tours', badge: 5, content: <ScheduledTours /> },
        { id: 'preferences', label: 'Preferences', content: <BuyerPreferences /> },
        { id: 'wishlist', label: 'Wishlist', content: <Wishlist /> },
      ]}
      canEdit={isOwnProfile}
      onProfileUpdate={async (updates) => {
        await updateBuyerProfile(buyerId, updates);
      }}
    />
  );
}
```

## Component Props

### ProfileLayoutProps

```typescript
interface ProfileLayoutProps {
  // Core profile data
  profile: ProfileData;

  // Metadata rows (location, website, etc.)
  metadata: ProfileMetadata[];

  // Header action buttons
  actions: ProfileAction[];

  // Tab configuration
  tabs: ProfileTab[];

  // Sidebar content (optional)
  sidebar?: ReactNode;

  // Edit permissions
  canEdit: boolean;
  onProfileUpdate?: (updates: Partial<ProfileData>) => Promise<void>;

  // Optional features
  features?: ProfileFeatures;

  // Loading state
  loading?: boolean;

  // Breadcrumbs
  breadcrumbs?: Array<{
    label: string;
    href?: string;
  }>;
}
```

### ProfileData

```typescript
interface ProfileData {
  id: string;
  type: 'community' | 'builder' | 'buyer';
  avatar: string;
  name: string;
  tagline: string;
  description?: string;
  coverMedia: ProfileCoverMedia;
  location?: string;
  website?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}
```

### ProfileCoverMedia

```typescript
interface ProfileCoverMedia {
  type: 'video' | 'images' | 'both';
  images?: string[];
  video?: string;
  videoType?: 'youtube' | 'file';
}
```

### ProfileAction

```typescript
interface ProfileAction {
  label: string;
  onClick: () => void;
  variant: 'primary' | 'secondary' | 'outline';
  icon?: ReactNode;
  loading?: boolean;
}
```

### ProfileTab

```typescript
interface ProfileTab {
  id: string;
  label: string;
  badge?: number | string;
  content: ReactNode;
}
```

## Customization

### Custom Cover Media Behavior

```tsx
<ProfileLayout
  {...profileData}
  profile={{
    ...profileData.profile,
    coverMedia: {
      type: 'both', // Show both video and carousel
      video: 'https://youtube.com/watch?v=abc',
      videoType: 'youtube',
      images: [...],
    },
  }}
/>
```

### Adding Loading States

```tsx
const [loading, setLoading] = useState(true);

<ProfileLayout
  {...profileData}
  loading={loading}
  onProfileUpdate={async (updates) => {
    setLoading(true);
    await api.updateProfile(updates);
    setLoading(false);
  }}
/>
```

### Custom Tab Content

```tsx
function CustomFeedTab() {
  return (
    <div className="space-y-6">
      <FilterBar />
      <PostGrid />
      <LoadMore />
    </div>
  );
}

<ProfileLayout
  {...profileData}
  tabs={[
    {
      id: 'feed',
      label: 'Feed',
      badge: 142,
      content: <CustomFeedTab />,
    },
  ]}
/>
```

## Best Practices

1. **Keep Tab Content Separate**: Define tab content components outside of ProfileLayout for better performance
2. **Handle Loading States**: Always provide loading states for async operations
3. **Optimize Images**: Use Next.js Image component for cover photos and avatars
4. **Type Safety**: Leverage TypeScript interfaces for all profile data
5. **Accessibility**: Ensure tab content is keyboard-navigable

## Migration Guide

### From Old Community Page

**Before:**
```tsx
// 3,500 lines in single file with embedded components
function CommunityProfile() {
  // All logic here...
  return (
    <div>
      {/* Cover section */}
      {/* Header */}
      {/* Tabs */}
      {/* Content */}
    </div>
  );
}
```

**After:**
```tsx
// ~200 lines with reusable layout
import ProfileLayout from '@/components/ProfileLayout';

function CommunityProfile({ id }) {
  const community = useCommunity(id);

  return (
    <ProfileLayout
      profile={community}
      metadata={[...]}
      actions={[...]}
      tabs={[...]}
      canEdit={canEdit}
    />
  );
}
```

## Performance Considerations

- **Lazy Load Tabs**: Tab content is only rendered when active
- **Image Optimization**: Uses Next.js Image for automatic optimization
- **Memoization**: Consider memoizing tab content components
- **Code Splitting**: Each tab can be in a separate file for better code splitting

## License

Internal use only - Artitec Platform
