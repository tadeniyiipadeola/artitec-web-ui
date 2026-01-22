# Profile Layout Components

Reusable profile layout components that capture the Community Profile page design structure. These components provide a consistent design language across all profile pages (Builder, Community, Sales Rep, etc.).

## Components

### `ProfileLayout`
Main layout wrapper that provides the complete profile page structure with cover, header, tabs, and content areas.

### `TabLink`
Tab navigation component with active/inactive states and optional badge support.

### `getThemeClasses()`
Utility function that returns theme-specific CSS classes for light/dark modes.

---

## Design Specifications

### Layout & Spacing
- **Container Width**: `max-w-6xl` - Maximum width for content
- **Container Padding**: `px-6` - Fixed horizontal padding (not responsive)
- **Bottom Padding**: `pb-12` - Consistent bottom spacing
- **Cover Height**: `h-96` - Fixed height for cover area

### Typography
- **Page Title (H1)**: `text-3xl font-bold tracking-tight`
- **Metadata Text**: `text-sm font-medium`
- **Tab Text**: `text-sm font-medium`
- **Badge Text**: `text-[10px] font-semibold`

### Colors (Light Theme)
- **Heading Text**: `text-gray-900`
- **Body Text**: `text-gray-600`
- **Meta Text**: `text-gray-500`
- **Tab Active**: `border-gray-900 text-gray-900`
- **Tab Inactive**: `text-gray-500 hover:text-gray-700`
- **Badge Background**: `bg-gray-100 text-gray-600`

### Tabs
- **Font**: `text-sm font-medium`
- **Active State**:
  - Border: `border-b-2 border-gray-900`
  - Text: `text-gray-900`
- **Inactive State**:
  - Border: `border-b-2 border-transparent`
  - Text: `text-gray-500`
  - Hover: `hover:text-gray-700 hover:border-gray-300`
- **Sticky Position**: `sticky top-0` with `backdrop-blur z-20`
- **Spacing**: `gap-8` between tabs

### Profile Header
- **Avatar Size**: `w-36 h-36` with `rounded-full`
- **Avatar Ring**: `p-1` padding for ring effect
- **Avatar Shadow**: `shadow-xl shadow-slate-200/50`
- **Verified Badge**: `w-12 h-12` positioned at `bottom-2 right-0`

### Cover Section
- **Background**: `bg-gradient-to-r from-slate-900 via-[#1e293b] to-slate-800`
- **Gradient Overlay**: `bg-gradient-to-t from-gray-50/40 via-gray-50/10 to-transparent` (light mode)
- **Edit Buttons**: `bg-black/30 backdrop-blur-md` with `text-xs font-medium`

---

## Usage Examples

### Basic Profile Layout

```tsx
import { ProfileLayout, TabLink } from '@/components/profile';
import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function MyProfilePage() {
  const [activeTab, setActiveTab] = useState('feed');

  return (
    <ProfileLayout
      header={{
        name: 'John Doe',
        tagline: 'Master Builder',
        metadata: [
          { text: 'created 2 years ago' },
          { icon: <Heart size={14} className="text-red-500" />, text: '1.2K followers' }
        ],
        avatar: '/avatars/john-doe.jpg',
        coverImages: ['/covers/cover1.jpg', '/covers/cover2.jpg'],
        isVerified: true,
        canEdit: true,
        onProfileImageChange: (file) => console.log('Profile image:', file),
        onCoverImagesChange: (files) => console.log('Cover images:', files),
        actions: (
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-gray-900 text-white rounded-md">
              Follow
            </button>
          </div>
        ),
        theme: 'light',
      }}
      tabs={
        <>
          <TabLink active={activeTab === 'feed'} onClick={() => setActiveTab('feed')}>
            Feed
          </TabLink>
          <TabLink active={activeTab === 'about'} onClick={() => setActiveTab('about')}>
            About
          </TabLink>
          <TabLink active={activeTab === 'members'} onClick={() => setActiveTab('members')} badge={150}>
            Members
          </TabLink>
        </>
      }
      theme="light"
    >
      {/* Tab Content */}
      {activeTab === 'feed' && (
        <div className="max-w-6xl mx-auto pb-12">
          <p>Feed content goes here</p>
        </div>
      )}

      {activeTab === 'about' && (
        <div className="max-w-6xl mx-auto pb-12">
          <p>About content goes here</p>
        </div>
      )}
    </ProfileLayout>
  );
}
```

### With Side Navigation

```tsx
import { ProfileLayout, TabLink } from '@/components/profile';
import CommunitySideNav from '@/components/CommunitySideNav';

export default function CommunityProfilePage() {
  return (
    <ProfileLayout
      header={{
        name: 'Riverside Heights',
        tagline: 'Luxury Community in Austin, TX',
        avatar: '/communities/riverside.jpg',
        coverImages: ['/covers/riverside1.jpg'],
      }}
      tabs={
        <>
          <TabLink active={true}>Feed</TabLink>
          <TabLink active={false}>About</TabLink>
        </>
      }
      sideNav={<CommunitySideNav />}
    >
      <div>Content here</div>
    </ProfileLayout>
  );
}
```

### Builder Profile Example

```tsx
import { ProfileLayout, TabLink } from '@/components/profile';
import { Star } from 'lucide-react';

export default function BuilderProfilePage() {
  const [activeTab, setActiveTab] = useState('portfolio');

  return (
    <ProfileLayout
      header={{
        name: 'Artitec Homes',
        tagline: 'Award-winning custom home builder',
        metadata: [
          { icon: <Star size={14} className="text-yellow-500" />, text: '4.9 rating' },
          { text: '250+ homes built' },
        ],
        avatar: '/builders/artitec-logo.jpg',
        coverImages: ['/covers/artitec-cover.jpg'],
        isVerified: true,
        actions: (
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 border rounded-md">Share</button>
            <button className="px-4 py-2 bg-gray-900 text-white rounded-md">Contact</button>
          </div>
        ),
      }}
      tabs={
        <>
          <TabLink active={activeTab === 'portfolio'} onClick={() => setActiveTab('portfolio')}>
            Portfolio
          </TabLink>
          <TabLink active={activeTab === 'about'} onClick={() => setActiveTab('about')}>
            About
          </TabLink>
          <TabLink active={activeTab === 'reviews'} onClick={() => setActiveTab('reviews')} badge={89}>
            Reviews
          </TabLink>
        </>
      }
    >
      {activeTab === 'portfolio' && (
        <div className="grid grid-cols-3 gap-6">
          {/* Portfolio items */}
        </div>
      )}
    </ProfileLayout>
  );
}
```

### Using Theme Classes Directly

```tsx
import { getThemeClasses } from '@/components/profile/ProfileLayout';

export default function MyComponent() {
  const theme = 'light';
  const themeClasses = getThemeClasses(theme);

  return (
    <div className={themeClasses.mainBg}>
      <h1 className={themeClasses.headingText}>My Heading</h1>
      <p className={themeClasses.bodyText}>Body text here</p>
    </div>
  );
}
```

---

## Props Reference

### `ProfileLayoutProps`

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `header` | `ProfileHeaderProps` | Yes | Profile header configuration |
| `tabs` | `ReactNode` | Yes | Tab navigation components |
| `children` | `ReactNode` | Yes | Tab content |
| `sideNav` | `ReactNode` | No | Optional side navigation |
| `theme` | `'light' \| 'dark'` | No | Theme variant (default: 'light') |

### `ProfileHeaderProps`

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `name` | `string` | Yes | Profile name/title |
| `tagline` | `string` | No | Subtitle or tagline |
| `metadata` | `Array<{icon?: ReactNode, text: string}>` | No | Metadata items (created date, followers, etc.) |
| `avatar` | `string` | Yes | Avatar image URL |
| `coverImages` | `string[]` | No | Cover image carousel URLs |
| `coverVideo` | `string` | No | Cover video URL |
| `coverType` | `'images' \| 'video'` | No | Type of cover media |
| `isVerified` | `boolean` | No | Show verification badge |
| `canEdit` | `boolean` | No | Enable edit buttons for cover/avatar |
| `onProfileImageChange` | `(file: File) => void` | No | Profile image change handler |
| `onCoverImagesChange` | `(files: FileList) => void` | No | Cover images change handler |
| `onCoverVideoChange` | `(file: File) => void` | No | Cover video change handler |
| `actions` | `ReactNode` | No | Action buttons (Follow, Share, etc.) |
| `theme` | `'light' \| 'dark'` | No | Theme variant |

### `TabLinkProps`

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `active` | `boolean` | Yes | Active state |
| `children` | `ReactNode` | Yes | Tab label |
| `badge` | `number` | No | Optional badge count |
| `onClick` | `() => void` | No | Click handler |

---

## Theme Classes Reference

```typescript
{
  mainBg: 'bg-white' | 'bg-black',
  containerBg: 'bg-gray-50' | 'bg-zinc-950',
  coverGradient: 'bg-gradient-to-t from-gray-50/40...' | 'bg-gradient-to-t from-zinc-950/40...',
  avatarRing: 'bg-white' | 'bg-zinc-950',
  headingText: 'text-gray-900' | 'text-white',
  bodyText: 'text-gray-600' | 'text-zinc-400',
  metaText: 'text-gray-500' | 'text-zinc-500',
  iconColor: 'text-gray-500' | 'text-zinc-500',
  emphasisText: 'text-gray-900' | 'text-zinc-200',
  cardBg: 'bg-white border-gray-200' | 'bg-zinc-900/50 border-zinc-800',
  tabBorder: 'border-gray-200' | 'border-zinc-800',
  tabBg: 'bg-gray-50/95' | 'bg-zinc-950/95',
  tabInactive: 'text-gray-500 hover:text-gray-900' | 'text-zinc-500 hover:text-zinc-300',
  buttonPrimary: 'bg-white hover:bg-gray-50...' | 'bg-zinc-900 hover:bg-zinc-800...',
}
```

---

## Migration Guide

### Migrating from Inline Profile Layouts

If you have existing profile pages with inline layouts, here's how to migrate:

**Before:**
```tsx
// Inline layout with duplicated structure
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="h-96 bg-cover">
    {/* Cover */}
  </div>
  <div className="flex items-end gap-6">
    {/* Avatar and info */}
  </div>
  <div className="border-b">
    {/* Tabs */}
  </div>
  {/* Content */}
</div>
```

**After:**
```tsx
// Using ProfileLayout component
import { ProfileLayout, TabLink } from '@/components/profile';

<ProfileLayout
  header={{ name, avatar, coverImages, ... }}
  tabs={<><TabLink>Feed</TabLink><TabLink>About</TabLink></>}
>
  {/* Content */}
</ProfileLayout>
```

### Key Changes
1. Replace `max-w-7xl` with `max-w-6xl` for consistency
2. Replace responsive padding `px-4 sm:px-6 lg:px-8` with fixed `px-6`
3. Use `ProfileLayout` wrapper instead of inline structure
4. Use `TabLink` component for consistent tab styling
5. Apply theme classes via `getThemeClasses(theme)`

---

## Best Practices

1. **Consistent Spacing**: Always use `max-w-6xl mx-auto px-6 pb-12` for tab content
2. **Theme Support**: Pass theme prop to enable light/dark mode switching
3. **Accessibility**: Ensure tab navigation is keyboard accessible (built-in with TabLink)
4. **Mobile Responsiveness**: Layout automatically adapts with flexbox wrapping
5. **Edit Permissions**: Only set `canEdit={true}` when user owns the profile
6. **Image Optimization**: Use Next.js Image component for avatars and covers
7. **Metadata Icons**: Use consistent icon sizes (14px) for metadata items

---

## File Locations

- **ProfileLayout**: `/src/components/profile/ProfileLayout.tsx`
- **TabLink**: `/src/components/profile/TabLink.tsx`
- **Documentation**: `/src/components/profile/README.md`

---

## Support

For questions or issues with these components, please refer to the Community Profile page implementation at:
- `/src/app/(all_pages)/profile/community/[id]/page.tsx`

This serves as the reference implementation for the design system.
