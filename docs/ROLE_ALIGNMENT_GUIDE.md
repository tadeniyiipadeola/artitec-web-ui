# Role Alignment Guide - Dynamic SideNav

## Overview

This document outlines how the Dynamic SideNav system aligns with each user role in the Artitec platform.

## User Roles

Based on `/src/types/api.ts`, the platform supports these user roles:

```typescript
type UserRole =
  | 'buyer'
  | 'builder'
  | 'community_admin'
  | 'sales_rep'
  | 'admin'
  | 'corporate_management';
```

**Note:** There is NO `'community'` role. Communities are managed by users with the `'community_admin'` role.

## Role-to-Navigation Mapping

### 1. Buyer (`buyer`)

**Context:** `platform` or `buyer`

**Login Redirect:** `/feed`

**Navigation Sections:**
- **Platform Navigation** (when context = 'platform')
  - Home Feed
  - Explore
  - Activity
- **Communities Section**
  - Shows user's joined communities
  - Create Community button (if admin)
- **Buyer Profile Navigation** (when context = 'buyer', viewing own profile)
  - About
  - Saved Homes (own profile only)
  - Messages (own profile only)
- **User Menu**
  - Your Profile
  - Settings
  - Logout

**Permissions:**
- Can view platform navigation
- Can join and view communities
- Has access to saved homes and messages on own profile
- Cannot see admin sections

---

### 2. Builder (`builder`)

**Context:** `builder`

**Login Redirect:** `/profile/builder/{public_id}`

**Navigation Sections:**
- **Builder Profile Navigation**
  - Feed
  - Home Plans
  - Available Homes
  - Communities
  - About
  - Messages (own profile only)
- **User Menu**
  - Your Profile
  - Settings
  - Logout

**Permissions:**
- Full access to builder-specific navigation
- Can manage home plans and available properties
- Can view associated communities
- Messages only visible on own profile

---

### 3. Sales Representative (`sales_rep`)

**Context:** `sales_rep`

**Login Redirect:** `/profile/builder/sales-rep`

**Navigation Sections:**
- **Sales Representative Navigation**
  - Dashboard
  - Leads
  - Properties
  - Tour Requests
  - Messages
- **User Menu**
  - Your Profile
  - Settings
  - Logout

**Permissions:**
- Access to sales-specific tools
- Can manage leads and tour requests
- Can view/manage properties they're assigned to
- Has own messaging system

**Implementation:**
```tsx
<DynamicSideNav
  user={user}
  activePage="sales-dashboard"
  context="sales_rep"
  profileData={{
    id: user.id,
    name: user.name,
    title: 'Sales Representative',
    role: 'sales_rep',
  }}
/>
```

---

### 4. Community Admin (`community_admin`)

**Context:** `platform` or `community`

**Login Redirect:** `/profile/{public_id}`

**Navigation Sections:**
- **Platform Navigation** (when context = 'platform')
  - Home Feed
  - Explore
  - Activity
- **Communities Section**
  - Community switcher (if managing multiple)
  - List of managed communities
  - Create Community button
- **Administrator Navigation** (special section)
  - Mail
  - Timeline
  - About
  - Photos
  - Community Events
- **Community Profile Navigation** (when context = 'community')
  - Feed
  - About
  - Members
  - Events
  - Photos
- **User Menu**
  - Your Profile
  - Admin Dashboard (special)
  - Settings
  - Logout

**Permissions:**
- Full admin access to managed communities
- Can create new communities
- Access to admin dashboard
- Can manage community events, photos, members
- Community switcher if managing multiple communities

**Implementation:**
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
  communities={user.adminCommunities}
  currentCommunity={communityData}
  onCommunityChange={(community) => {
    router.push(`/profile/community/${community.id}`);
  }}
/>
```

---

### 5. Corporate Management (`corporate_management`)

**Context:** `corporate`

**Login Redirect:** `/profile/builder/USR-11CF01A81A08` (Perry Homes)

**Navigation Sections:**
- **Corporate Profile Navigation**
  - About
  - Experience
  - Contact
  - Messages (own profile only)
- **User Menu**
  - Your Profile
  - Settings
  - Logout

**Permissions:**
- Access to corporate management profile
- Can view company/organizational information
- Has messaging capabilities
- Limited to corporate-specific navigation

---

### 6. Admin (`admin`)

**Context:** `platform`

**Login Redirect:** `/feed`

**Navigation Sections:**
- **Platform Navigation**
  - Home Feed
  - Explore
  - Activity
- **Communities Section**
  - All communities
  - Create Community button
- **Administrator Navigation** (special section)
  - Mail
  - Timeline
  - About
  - Photos
  - Community Events
- **User Menu**
  - Your Profile
  - Admin Dashboard (special)
  - Settings
  - Logout

**Permissions:**
- Full platform access
- Can create and manage communities
- Access to admin dashboard
- System-wide administrative capabilities

---

## Navigation Configuration Summary

### How Role-Based Filtering Works

The `getNavigationSections()` function in `/src/config/navigationConfig.ts` filters sections based on:

1. **Context** - Which page/area the user is viewing
2. **Role** - What role the user has
3. **Ownership** - Whether user is viewing their own profile

**Example:**
```typescript
// Administrator section only shows for these roles
export const administratorNavigation: NavigationSection = {
  id: 'administrator',
  title: 'Administrator',
  roles: ['community_admin', 'admin'],  // ← Role filter
  contexts: ['platform', 'community'],   // ← Context filter
  items: [...]
};

// Messages only show when viewing own profile
{
  id: 'builder-messages',
  label: 'Messages',
  requiresOwnership: true,  // ← Ownership filter
}
```

## Quick Reference Table

| Role | Primary Context | Special Features | Admin Access |
|------|----------------|------------------|--------------|
| `buyer` | `platform` | Communities list | No |
| `builder` | `builder` | Home plans, Available homes | No |
| `sales_rep` | `sales_rep` | Leads, Tours | No |
| `community_admin` | `platform`/`community` | Community switcher, Admin nav | Yes |
| `corporate_management` | `corporate` | Corporate profile | No |
| `admin` | `platform` | Full access, Admin nav | Yes |

## Testing Role Alignment

To verify role alignment is working correctly:

1. **Login as each role type**
2. **Verify correct navigation sections appear**
3. **Check role-specific items are visible**
4. **Confirm admin sections only show for admin/community_admin**
5. **Test ownership-based visibility** (Messages, Saved Homes, etc.)

### Test Checklist

- [ ] Buyer sees Platform nav + Communities
- [ ] Builder sees Builder profile nav
- [ ] Sales Rep sees Sales dashboard nav
- [ ] Community Admin sees Administrator section
- [ ] Admin sees Administrator section
- [ ] Corporate Management sees Corporate nav
- [ ] Messages only show on own profile
- [ ] Admin Dashboard only shows for admin/community_admin
- [ ] Community switcher shows for community_admin with multiple communities

## Common Issues & Solutions

### Issue: Navigation not showing for a role

**Solution:** Check three things:
1. Does the section's `contexts` array include current context?
2. Does the section's `roles` array include the user's role? (or is it undefined for all roles?)
3. Is the section included in `getNavigationSections()` array?

### Issue: Item showing when it shouldn't

**Solution:** Add appropriate filters:
- `requiresOwnership: true` for own-profile-only items
- `roles: ['specific_role']` for role-restricted items
- `contexts: ['specific_context']` for context-specific items

### Issue: Community admin can't see admin features

**Solution:** Ensure:
1. User role is exactly `'community_admin'` (not `'community'`)
2. Context includes `'platform'` or `'community'`
3. `administratorNavigation` section includes both roles:
   ```typescript
   roles: ['community_admin', 'admin']
   ```

## Implementation Notes

1. **No 'community' role exists** - Use `'community_admin'` instead
2. **Sales reps are NOT builders** - They have their own separate navigation context
3. **Corporate management** redirects to specific builder profile (Perry Homes)
4. **Context switching** - Community admins can switch between platform and community contexts
5. **Ownership checks** - Use `isOwnProfile` prop to determine if viewing own profile

## Future Enhancements

Potential additions to consider:

1. **Builder Admin Role** - For managing builder company (separate from sales_rep)
2. **Community Moderator** - Limited admin access (subset of community_admin)
3. **Super Admin** - Enhanced admin with system-level access
4. **Property Manager** - For managing multiple properties across communities
5. **Inspector** - For home inspections and quality checks
