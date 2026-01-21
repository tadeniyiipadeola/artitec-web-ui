# Dynamic SideNav Implementation Guide

## Overview

The Dynamic SideNav system uses **component composition** to create a flexible, role-based navigation system. Instead of having multiple separate sidebar components, you now have reusable sections that compose together based on user role and context.

## Architecture

### Core Components

1. **DynamicSideNav** (`/src/components/DynamicSideNav.tsx`)
   - Main composition component
   - Orchestrates all navigation sections
   - Handles collapse/expand state
   - Renders profile header, nav sections, communities, and user menu

2. **Navigation Sections** (`/src/components/navigation/`)
   - `NavigationSection.tsx` - Generic section renderer
   - `CommunitiesNav.tsx` - Communities list with switcher
   - `ProfileHeader.tsx` - Profile info display
   - `UserMenu.tsx` - User dropdown menu
   - `NavLink.tsx` - Shared navigation link component

3. **Configuration** (`/src/config/navigationConfig.ts`)
   - Centralized navigation definitions
   - Role-based visibility rules
   - Context-based filtering

4. **Types** (`/src/types/navigation.ts`)
   - TypeScript interfaces for type safety

## Usage Examples

### 1. Platform Pages (Feed, Explore, Activity)

```tsx
'use client';

import { DynamicSideNav } from '@/components/DynamicSideNav';
import { useAuth } from '@/contexts/AuthContext';

export default function FeedPage() {
  const { user, logout } = useAuth();

  return (
    <div className="flex">
      <DynamicSideNav
        user={user}
        activePage="feed"
        context="platform"
        communities={user?.communities || []}
        onLogout={logout}
      />
      <main className="flex-1 ml-64">
        {/* Page content */}
      </main>
    </div>
  );
}
```

### 2. Builder Profile Page

```tsx
'use client';

import { DynamicSideNav } from '@/components/DynamicSideNav';
import { useAuth } from '@/contexts/AuthContext';

export default function BuilderProfilePage({ params }: { params: { id: string } }) {
  const { user, logout } = useAuth();
  const [builderData, setBuilderData] = useState(null);

  // Fetch builder data...

  return (
    <div className="flex">
      <DynamicSideNav
        user={user}
        activePage="builder-feed"
        context="builder"
        profileData={{
          id: builderData.id,
          public_id: builderData.public_id,
          name: builderData.company_name,
          logo: builderData.logo,
          role: 'builder',
          subtitle: 'Builder Profile',
        }}
        onLogout={logout}
      />
      <main className="flex-1 ml-64">
        {/* Builder profile content */}
      </main>
    </div>
  );
}
```

### 3. Community Profile Page

```tsx
'use client';

import { DynamicSideNav } from '@/components/DynamicSideNav';
import { useAuth } from '@/contexts/AuthContext';

export default function CommunityProfilePage({ params }: { params: { id: string } }) {
  const { user, logout } = useAuth();
  const [communityData, setCommunityData] = useState(null);

  return (
    <div className="flex">
      <DynamicSideNav
        user={user}
        activePage="community-feed"
        context="community"
        profileData={{
          id: communityData.id,
          public_id: communityData.public_id,
          name: communityData.name,
          logo: communityData.logo,
          role: 'community',
        }}
        communities={user?.adminCommunities || []}
        currentCommunity={communityData}
        onCommunityChange={(community) => {
          // Navigate to selected community
          window.location.href = `/profile/community/${community.id}`;
        }}
        onLogout={logout}
      />
      <main className="flex-1 ml-64">
        {/* Community content */}
      </main>
    </div>
  );
}
```

### 4. Corporate Management Profile

```tsx
'use client';

import { DynamicSideNav } from '@/components/DynamicSideNav';
import { useAuth } from '@/contexts/AuthContext';

export default function CorporateProfilePage({ params }: { params: { id: string } }) {
  const { user, logout } = useAuth();
  const [profileData, setProfileData] = useState(null);

  return (
    <div className="flex">
      <DynamicSideNav
        user={user}
        activePage="corporate-about"
        context="corporate"
        profileData={{
          id: profileData.id,
          public_id: profileData.public_id,
          name: profileData.name,
          title: profileData.title,
          avatar: profileData.avatar,
          role: 'corporate_management',
        }}
        onLogout={logout}
      />
      <main className="flex-1 ml-64">
        {/* Corporate profile content */}
      </main>
    </div>
  );
}
```

### 5. Sales Representative Dashboard

```tsx
'use client';

import { DynamicSideNav } from '@/components/DynamicSideNav';
import { useAuth } from '@/contexts/AuthContext';

export default function SalesRepPage() {
  const { user, logout } = useAuth();

  return (
    <div className="flex">
      <DynamicSideNav
        user={user}
        activePage="sales-dashboard"
        context="sales_rep"
        profileData={{
          id: user.id,
          public_id: user.public_id,
          name: user.name || `${user.firstName} ${user.lastName}`,
          title: 'Sales Representative',
          avatar: user.avatar,
          role: 'sales_rep',
        }}
        onLogout={logout}
      />
      <main className="flex-1 ml-64">
        {/* Sales rep dashboard content */}
      </main>
    </div>
  );
}
```

### 6. Buyer Profile Page

```tsx
'use client';

import { DynamicSideNav } from '@/components/DynamicSideNav';
import { useAuth } from '@/contexts/AuthContext';

export default function BuyerProfilePage({ params }: { params: { id: string } }) {
  const { user, logout } = useAuth();

  return (
    <div className="flex">
      <DynamicSideNav
        user={user}
        activePage="buyer-about"
        context="buyer"
        profileData={{
          id: user.id,
          public_id: user.public_id,
          name: user.name,
          avatar: user.avatar,
          role: 'buyer',
        }}
        communities={user?.communities || []}
        onLogout={logout}
      />
      <main className="flex-1 ml-64">
        {/* Buyer profile content */}
      </main>
    </div>
  );
}
```

## Context Types

The `context` prop determines which navigation sections are shown:

- **`platform`** - Main app pages (Feed, Explore, Activity) + Communities + Admin (if applicable)
- **`builder`** - Builder profile navigation (Feed, Home Plans, Available Homes, etc.)
- **`sales_rep`** - Sales representative dashboard (Dashboard, Leads, Properties, Tours, Messages)
- **`community`** - Community profile navigation (Feed, About, Members, Events, Photos)
- **`corporate`** - Corporate management profile (About, Experience, Contact, Messages)
- **`buyer`** - Buyer profile (About, Saved Homes, Messages)

## User Role to Context Mapping

Based on your AuthContext login redirects:

| User Role | Default Context | Default Redirect |
|-----------|----------------|------------------|
| `buyer` | `platform` | `/feed` |
| `builder` | `builder` | `/profile/builder/{public_id}` |
| `sales_rep` | `sales_rep` | `/profile/builder/sales-rep` |
| `community_admin` | `platform` or `community` | `/profile/{public_id}` |
| `corporate_management` | `corporate` | `/profile/builder/USR-11CF01A81A08` |
| `admin` | `platform` | `/feed` |

## Role-Based Visibility

Navigation items automatically filter based on:

1. **User Role** - Only show sections/items for specific roles
2. **Context** - Only show sections relevant to current page
3. **Ownership** - Some items only show when viewing your own profile

### Example: Messages Link

```typescript
{
  id: 'builder-messages',
  label: 'Messages',
  href: '/profile/builder/:id/messages',
  icon: MessageSquare,
  requiresOwnership: true,  // Only shows when viewing own profile
}
```

### Example: Admin Section

```typescript
export const administratorNavigation: NavigationSection = {
  id: 'administrator',
  title: 'Administrator',
  roles: ['community_admin', 'admin'],  // Only for these roles
  contexts: ['platform', 'community'],
  items: [...]
};
```

## Adding New Navigation Items

### Step 1: Update Configuration

Edit `/src/config/navigationConfig.ts`:

```typescript
export const builderProfileNavigation: NavigationSection = {
  id: 'builder-profile',
  title: 'Builder Profile',
  contexts: ['builder'],
  items: [
    // ... existing items
    {
      id: 'builder-reviews',
      label: 'Reviews',
      href: '/profile/builder/:id/reviews',
      icon: Star,  // Import from lucide-react
    },
  ],
};
```

### Step 2: Use in Page

```tsx
<DynamicSideNav
  user={user}
  activePage="builder-reviews"  // Match the id from config
  context="builder"
  // ... other props
/>
```

## Advanced Customization

### Adding a New Context

1. Add to `NavigationContext` type in `/src/types/navigation.ts`:
```typescript
export type NavigationContext =
  | 'platform'
  | 'builder'
  | 'community'
  | 'buyer'
  | 'corporate'
  | 'sales_rep';  // New context
```

2. Create navigation section in `/src/config/navigationConfig.ts`:
```typescript
export const salesRepNavigation: NavigationSection = {
  id: 'sales-rep',
  title: 'Sales Representative',
  contexts: ['sales_rep'],
  items: [
    {
      id: 'leads',
      label: 'Leads',
      href: '/sales/leads',
      icon: Users,
    },
    // ... more items
  ],
};
```

3. Add to `getNavigationSections` function.

### Custom Section Components

You can create custom section components for specialized navigation:

```tsx
// src/components/navigation/CustomSection.tsx
export function CustomSection({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="space-y-2">
      {/* Your custom navigation UI */}
    </div>
  );
}
```

Then use in DynamicSideNav:

```tsx
// Modify DynamicSideNav.tsx
{sections.map((section) => {
  if (section.id === 'custom') {
    return <CustomSection key={section.id} collapsed={collapsed} />;
  }
  // ... rest of rendering logic
})}
```

## Migration Guide

### From Old Sidebars to DynamicSideNav

**Before:**
```tsx
import { ArtitecSideNav } from '@/components/ArtitecSideNav';

<ArtitecSideNav
  user={user}
  activePage="Feed"
  currentCommunity={community}
  profileActive={false}
/>
```

**After:**
```tsx
import { DynamicSideNav } from '@/components/DynamicSideNav';

<DynamicSideNav
  user={user}
  activePage="feed"
  context="platform"
  communities={user?.communities}
  currentCommunity={community}
  onLogout={logout}
/>
```

## Benefits of This Architecture

1. **DRY Principle** - No code duplication across sidebar components
2. **Type Safety** - Full TypeScript support with interfaces
3. **Centralized Config** - All navigation in one place
4. **Easy to Extend** - Add new items/sections without touching components
5. **Role-Based** - Automatic filtering based on user permissions
6. **Context-Aware** - Shows different navigation based on current page
7. **Modular** - Each section is an independent, reusable component
8. **Maintainable** - Changes to navigation logic happen in one place

## Troubleshooting

### Navigation item not showing

1. Check `contexts` array includes current context
2. Check `roles` array includes user's role (or omit for all roles)
3. Check `requiresOwnership` if viewing another user's profile
4. Verify `activePage` prop matches item `id`

### Profile header not showing

Ensure `profileData` prop is provided when using profile contexts (`builder`, `community`, `corporate`, `buyer`).

### Communities not showing

1. Check `communities` prop is provided and not empty
2. Ensure context is `'platform'` or other context that includes communities section
3. For community switcher, provide `currentCommunity` prop

## File Structure

```
src/
├── components/
│   ├── DynamicSideNav.tsx              # Main component
│   └── navigation/
│       ├── NavLink.tsx                 # Shared nav link
│       ├── NavigationSection.tsx       # Generic section renderer
│       ├── CommunitiesNav.tsx          # Communities section
│       ├── ProfileHeader.tsx           # Profile display
│       └── UserMenu.tsx                # User dropdown
├── config/
│   └── navigationConfig.ts             # All navigation definitions
└── types/
    └── navigation.ts                   # TypeScript interfaces
```
