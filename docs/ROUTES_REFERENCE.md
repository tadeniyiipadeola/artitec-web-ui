# Artitec Web UI - Routes Quick Reference

Complete route mapping for all user roles with unified social feed architecture.

**⚠️ IMPORTANT ARCHITECTURE UPDATE**:
The app now uses a **unified social feed** like Instagram, not role-specific dashboards.

- **Unified Design**: All users see the same Instagram-style UI and layout
- **Personalized Content**: Each user sees different content based on their follows, location, preferences, role, and engagement history

This is similar to how Instagram works - everyone has the same feed design, but each person sees personalized content.

---

## Authentication Routes (Public)

| Route | Component | Access |
|-------|-----------|--------|
| `/` | Root redirect page | Public |
| `/login` | Login/Register page | Public |
| `/email-verification` | Email verification | Public |
| `/forgot-password` | Password reset request | Public |
| `/reset-password/:token` | Password reset | Public |

---

## Onboarding Routes (Authenticated, Incomplete)

| Route | Component | Purpose |
|-------|-----------|---------|
| `/onboarding/tier-selection` | Role & plan selection | First-time setup |
| `/onboarding/profile-form` | Profile creation form | Complete profile |

---

## Unified Routes (ALL Users)

**New Architecture**: All authenticated users access the same unified social feed UI, with personalized content.

### Main Navigation (Bottom Tab Bar)
| Tab | Route | Description |
|-----|-------|-------------|
| 🏠 Home | `/homefeed` | **Unified feed UI** - Personalized posts based on follows, location, preferences |
| 🔍 Search | `/homefeed/explore` | **Unified search UI** - Personalized results based on location, role, history |
| ➕ Create | Modal | Create post/listing (role-based) |
| ❤️ Favorites | Role-specific | Saved properties/bookmarks |
| 👤 Profile | Role-specific | User profile |

**Note**: The Favorites and Profile tabs route to role-specific pages:
- Buyer: `/homefeed/buyer/saved-properties` and `/homefeed/buyer/profile`
- Builder: `/homefeed/builder/favorites` and `/homefeed/builder/profile`
- Community: `/homefeed/community/favorites` and `/homefeed/community/profile`
- Sales Rep: `/homefeed/sales/favorites` and `/homefeed/sales/profile`
- Admin: `/homefeed/admin/favorites` and `/homefeed/admin/profile`

---

## Buyer-Specific Routes

**Note**: Buyers use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for personal management.

| Route | Purpose |
|-------|---------|
| `/homefeed/buyer/profile` | Personal profile and settings |
| `/homefeed/buyer/saved-properties` | Saved/favorited properties |
| `/homefeed/buyer/tours` | Scheduled tours and history |
| `/homefeed/buyer/preferences` | Search preferences and notifications |
| `/homefeed/buyer/documents` | Financial documents |
| `/homefeed/buyer/settings` | Account settings |

---

## Builder-Specific Routes

**Note**: Builders use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for business management.

| Route | Purpose |
|-------|---------|
| `/homefeed/builder/profile` | Company profile |
| `/homefeed/builder/properties` | Manage listings |
| `/homefeed/builder/properties/create` | Create property |
| `/homefeed/builder/properties/:id/edit` | Edit property |
| `/homefeed/builder/communities` | Associated communities |
| `/homefeed/builder/home-plans` | Home plan library |
| `/homefeed/builder/team` | Team management |
| `/homefeed/builder/analytics` | Performance stats |
| `/homefeed/builder/settings` | Account settings |

---

## Community-Specific Routes

**Note**: Communities use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for community management.

| Route | Purpose |
|-------|---------|
| `/homefeed/community/profile` | Community profile |
| `/homefeed/community/amenities` | Manage amenities |
| `/homefeed/community/events` | Manage events |
| `/homefeed/community/events/create` | Create event |
| `/homefeed/community/events/:id/edit` | Edit event |
| `/homefeed/community/threads` | Discussion threads |
| `/homefeed/community/threads/create` | Create thread |
| `/homefeed/community/threads/:id` | Thread detail |
| `/homefeed/community/builders` | Partner builders |
| `/homefeed/community/residents` | Followers list |
| `/homefeed/community/analytics` | Community stats |
| `/homefeed/community/settings` | Settings |

---

## Sales Rep-Specific Routes

**Note**: Sales reps use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for sales management.

| Route | Purpose |
|-------|---------|
| `/homefeed/sales/profile` | Sales rep profile |
| `/homefeed/sales/leads` | Lead management |
| `/homefeed/sales/leads/:id` | Lead details |
| `/homefeed/sales/leads/create` | Create lead |
| `/homefeed/sales/properties` | Assigned inventory |
| `/homefeed/sales/messages` | Client messages |
| `/homefeed/sales/assignments` | Territory assignments |
| `/homefeed/sales/performance` | Sales stats |
| `/homefeed/sales/calendar` | Showing schedule |

---

## Admin-Specific Routes

**Note**: Admins use the unified `/homefeed` and `/homefeed/explore`, but have role-specific pages for platform management.

| Route | Purpose |
|-------|---------|
| `/homefeed/admin/profile` | Admin profile |
| `/homefeed/admin/enterprise` | Enterprise management |
| `/homefeed/admin/users` | User administration |
| `/homefeed/admin/users/:id` | User details |
| `/homefeed/admin/users/:id/impersonate` | Impersonate user |
| `/homefeed/admin/properties` | Property oversight |
| `/homefeed/admin/properties/:id/moderate` | Moderate listing |
| `/homefeed/admin/collection` | Data collection |
| `/homefeed/admin/collection/jobs` | Scraping jobs |
| `/homefeed/admin/collection/audit` | Audit logs |
| `/homefeed/admin/analytics` | Platform analytics |
| `/homefeed/admin/analytics/users` | User metrics |
| `/homefeed/admin/analytics/properties` | Property metrics |
| `/homefeed/admin/settings` | System settings |
| `/homefeed/admin/settings/email-templates` | Email templates |
| `/homefeed/admin/settings/feature-flags` | Feature toggles |

---

## Public Profile Routes (All Users)

**NEW**: Dynamic profile pages for viewing other users' public profiles.

| Route | Description | Privacy | Access |
|-------|-------------|---------|--------|
| `/profile/:id` | **Dynamic profile loader** - Detects user type and renders appropriate profile | Varies | All authenticated |
| `/profile/:id` (community) | Community public profile with tabs (Info, Threads, Updates, Phases) | Always public | All authenticated |
| `/profile/:id` (builder) | Builder public profile with portfolio and credentials | Always public | All authenticated |
| `/profile/:id` (salesrep) | Sales rep public profile with listings and testimonials | Always public | All authenticated |
| `/profile/:id` (buyer) | Buyer public profile (limited info) | Private by default, can be public | All authenticated (if public) |
| `/profile/:id` (admin) | Admin profiles are not public | Private | Not accessible |

**Key Features**:
- **ViewMode**: Owner sees "Edit" button, visitors see "Follow/Contact" buttons
- **Privacy Control**: Buyers can toggle profile between private and public
- **Type Detection**: Main loader (`/profile/[id]/page.tsx`) detects user type and renders appropriate component
- **Profile Components**: Separate components for each user type in `/src/components/profiles/`

**Components**:
- `CommunityProfile.tsx` - Full iOS-aligned structure with 4 tabs, amenities, builders, schools
- `BuilderProfile.tsx` - Portfolio, credentials, awards, active properties
- `BuyerProfile.tsx` - Limited public info, owner sees quick actions and stats
- `SalesRepProfile.tsx` - Credentials, specializations, service areas, client testimonials

---

## Shared Detail Routes (All Users)

| Route | Description | Access |
|-------|-------------|--------|
| `/property/:id` | Property details | All authenticated |

**Note**: `/builder/:id` and `/community/:id` routes have been replaced by the unified `/profile/:id` route system.

---

## Route Patterns

### Dynamic Routes
```
/profile/:id               → Public profile (auto-detects user type)
/property/:id              → Property detail
/homefeed/sales/leads/:id  → Lead detail
/homefeed/community/threads/:id → Thread detail
```

**Note**: `/builder/:id` and `/community/:id` have been replaced by `/profile/:id`

### Modal Routes (Sheet/Overlay)
```
?modal=create-property     → Create property modal
?modal=create-event        → Create event modal
?modal=create-thread       → Create thread modal
?modal=schedule-tour       → Tour scheduling modal
?modal=contact-builder     → Contact form modal
```

---

## Navigation Hierarchy

**UPDATED ARCHITECTURE**: Unified social feed for all users.

```
/ (Root)
├── /login (Public)
├── /email-verification (Public)
├── /forgot-password (Public)
├── /reset-password/:token (Public)
│
├── /onboarding (Incomplete profile)
│   ├── /tier-selection
│   └── /profile-form
│
└── /homefeed (Authenticated - ALL USERS)
    │
    ├── / (UNIFIED FEED - Instagram-style, all users see same feed)
    ├── /explore (UNIFIED SEARCH - All content types)
    │
    ├── /buyer (Buyer-specific pages)
    │   ├── /profile
    │   ├── /saved-properties
    │   ├── /tours
    │   ├── /preferences
    │   ├── /documents
    │   └── /settings
    │
    ├── /builder (Builder-specific pages)
    │   ├── /profile
    │   ├── /properties
    │   │   ├── /create
    │   │   └── /:id/edit
    │   ├── /communities
    │   ├── /home-plans
    │   ├── /team
    │   ├── /analytics
    │   └── /settings
    │
    ├── /community (Community-specific pages)
    │   ├── /profile
    │   ├── /amenities
    │   ├── /events
    │   │   ├── /create
    │   │   └── /:id/edit
    │   ├── /threads
    │   │   ├── /create
    │   │   └── /:id
    │   ├── /builders
    │   ├── /residents
    │   ├── /analytics
    │   └── /settings
    │
    ├── /sales (Sales Rep-specific pages)
    │   ├── /profile
    │   ├── /leads
    │   │   ├── /:id
    │   │   └── /create
    │   ├── /properties
    │   ├── /messages
    │   ├── /assignments
    │   ├── /performance
    │   └── /calendar
    │
    └── /admin (Admin-specific pages)
        ├── /profile
        ├── /enterprise
        ├── /users
        │   └── /:id
        ├── /properties
        │   └── /:id/moderate
        ├── /collection
        │   ├── /jobs
        │   └── /audit
        ├── /analytics
        │   ├── /users
        │   └── /properties
        └── /settings
            ├── /email-templates
            └── /feature-flags

Shared Detail Pages (accessible from any role):
├── /profile/:id        (Public profiles - auto-detects user type)
└── /property/:id       (Property details)
```

---

## Route Protection Logic

**UPDATED**: Reflects unified feed architecture where all users go to `/homefeed`.

```typescript
// Middleware or layout component
function RouteProtection({ children, requiredRole }) {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  if (!isAuthenticated) {
    redirect('/login');
  }

  if (!user.onboarding_completed) {
    redirect('/onboarding/tier-selection');
  }

  // If accessing a role-specific page (e.g., /homefeed/buyer/profile),
  // verify user has the required role
  if (requiredRole && user.role.key !== requiredRole) {
    // Redirect to their own role-specific equivalent page
    redirect(`/homefeed/${user.role.key}${currentPath.replace(`/homefeed/${requiredRole}`, '')}`);
  }

  return children;
}

// Example usage in login flow:
function handleLoginSuccess(user: User) {
  if (!user.onboarding_completed) {
    router.push('/onboarding/tier-selection');
  } else {
    // ALL users go to the unified feed (not role-specific dashboards)
    router.push('/homefeed');
  }
}
```

---

## Implementation Priority

### Phase 1: Core (Weeks 1-2)
- [ ] `/login`
- [ ] `/email-verification`
- [ ] `/onboarding/*`
- [ ] Root redirect logic

### Phase 2: Buyer (Weeks 3-4)
- [ ] `/homefeed/buyer`
- [ ] `/homefeed/buyer/profile`
- [ ] `/homefeed/buyer/saved-properties`
- [ ] `/homefeed/explore`
- [ ] `/property/:id`

### Phase 3: Builder (Weeks 6-7)
- [ ] `/homefeed/builder`
- [ ] `/homefeed/builder/properties`
- [ ] `/homefeed/builder/properties/create`
- [ ] `/builder/:id`

### Phase 4: Community (Weeks 8-9)
- [ ] `/homefeed/community`
- [ ] `/homefeed/community/events`
- [ ] `/homefeed/community/threads`
- [ ] `/community/:id`

### Phase 5: Sales & Admin (Weeks 10-11)
- [ ] `/homefeed/sales/*`
- [ ] `/homefeed/admin/*`

---

**Last Updated**: December 12, 2025
