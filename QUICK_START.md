# Dynamic SideNav - Quick Start Guide

## 🚀 What's Been Done

The Dynamic SideNav system is **live and working** on these pages:
- ✅ Feed (`/feed`)
- ✅ Explore (`/explore`)
- ✅ Activity (`/activity`)

## 🎯 How to Use It

### For Platform Pages (Feed, Explore, Activity, etc.)

```tsx
import { DynamicSideNav } from '@/components/DynamicSideNav';
import { useAuth } from '@/contexts/AuthContext';

export default function YourPage() {
  const { user, logout } = useAuth();

  return (
    <div className="flex h-screen">
      <DynamicSideNav
        user={user}
        activePage="your-page-id"  // e.g., "feed", "explore", "activity"
        context="platform"
        communities={[]}  // TODO: Replace with actual communities data
        onLogout={logout}
      />

      <main className="flex-1">
        {/* Your page content */}
      </main>
    </div>
  );
}
```

### For Builder Profile Pages

```tsx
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
  }}
  onLogout={logout}
/>
```

### For Community Profile Pages

```tsx
<DynamicSideNav
  user={user}
  activePage="community-feed"
  context="community"
  profileData={{
    id: communityData.id,
    name: communityData.name,
    logo: communityData.logo,
  }}
  communities={user?.adminCommunities || []}
  currentCommunity={communityData}
  onCommunityChange={(community) => {
    router.push(`/profile/community/${community.id}`);
  }}
  onLogout={logout}
/>
```

## 📋 Available Contexts

| Context | Use For | Role Alignment |
|---------|---------|----------------|
| `platform` | Feed, Explore, Activity | All roles |
| `builder` | Builder profile pages | `builder` role |
| `sales_rep` | Sales dashboard | `sales_rep` role |
| `community` | Community pages | `community_admin`, `admin` |
| `corporate` | Corporate mgmt pages | `corporate_management` |
| `buyer` | Buyer profile pages | `buyer` role |

## 🔧 Available Navigation IDs

### Platform Pages
- `feed` - Home Feed
- `explore` - Explore Properties
- `activity` - Activity/Notifications

### Builder Profile
- `builder-feed` - Builder Feed
- `home-plans` - Home Plans
- `available-homes` - Available Homes
- `builder-communities` - Communities
- `builder-about` - About
- `builder-messages` - Messages

### Sales Rep
- `sales-dashboard` - Dashboard
- `sales-leads` - Leads
- `sales-properties` - Properties
- `sales-tours` - Tour Requests
- `sales-messages` - Messages

### Community Profile
- `community-feed` - Community Feed
- `community-about` - About
- `community-members` - Members
- `community-events` - Events
- `community-photos` - Photos

### Corporate Management
- `corporate-about` - About
- `corporate-experience` - Experience
- `corporate-contact` - Contact
- `corporate-messages` - Messages

### Buyer Profile
- `buyer-about` - About
- `buyer-saved-homes` - Saved Homes
- `buyer-messages` - Messages

## ⚡ Key Features

### Automatic Role-Based Filtering
The sidebar automatically shows/hides sections based on:
- User's role (`buyer`, `builder`, `sales_rep`, `community_admin`, `admin`, `corporate_management`)
- Current context (`platform`, `builder`, etc.)
- Profile ownership (own profile vs viewing others)

### Example:
```tsx
// Messages link only shows when viewing your own profile
{
  id: 'builder-messages',
  label: 'Messages',
  requiresOwnership: true,  // ← Magic happens here
}
```

### Built-in Components
- ✅ Collapse/Expand button
- ✅ Profile header (for profile contexts)
- ✅ Communities list with switcher
- ✅ User menu with logout
- ✅ Admin dashboard link (for admins)
- ✅ Tooltips when collapsed

## 🎨 Styling

The sidebar uses:
- Dark theme: `#0F1117` background
- Brand accent: `brand-400` (amber)
- Smooth transitions
- Hover states
- Active page highlighting

All styling is built-in - no additional CSS needed!

## 📦 What You Get

### TypeScript Support
```typescript
import { NavigationContext, ProfileData } from '@/types/navigation';
```

### Centralized Configuration
All navigation items defined in:
```
/src/config/navigationConfig.ts
```

### Modular Components
```
/src/components/navigation/
├── NavLink.tsx
├── NavigationSection.tsx
├── CommunitiesNav.tsx
├── ProfileHeader.tsx
└── UserMenu.tsx
```

## 🚨 Common Issues

### Issue: Navigation items not showing
**Solution:** Check these 3 things:
1. Is `context` correct for the page?
2. Does user have the required role?
3. Is `activePage` prop matching the item `id`?

### Issue: Messages/Admin items not showing
**Solution:**
- Messages require `isOwnProfile={true}` (automatic when IDs match)
- Admin items require `community_admin` or `admin` role

### Issue: Communities not showing
**Solution:**
- Pass `communities` prop with array of communities
- Ensure context is `platform` or includes communities section

## 📝 Next Steps

1. **Add API integration** for communities data
2. **Migrate profile pages** (builder, community, corporate, etc.)
3. **Test with different roles** to verify navigation
4. **Remove old sidebar components** once all pages migrated

## 📚 Full Documentation

- **Usage Guide:** `/DYNAMIC_SIDENAV_USAGE.md`
- **Role Alignment:** `/ROLE_ALIGNMENT_GUIDE.md`
- **Migration Status:** `/MIGRATION_SUMMARY.md`

## ✨ That's It!

The Dynamic SideNav is ready to use. Just copy the code snippet above and adjust:
- `activePage` to match your page
- `context` for the page type
- `profileData` if it's a profile page

Questions? Check the full docs above!
