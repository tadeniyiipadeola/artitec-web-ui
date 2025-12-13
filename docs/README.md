# Artitec Web UI - Documentation

Comprehensive documentation for building the Artitec web application based on the iOS app architecture.

---

## 📚 Documentation Files

### 1. [IOS_TO_WEB_ALIGNMENT.md](./IOS_TO_WEB_ALIGNMENT.md)
**Complete Implementation Guide** - 100+ pages

This is your primary reference document containing:
- Complete authentication & user flows with diagrams
- User roles & data models
- Detailed route structure for each role
- Complete TypeScript type definitions
- Component architecture patterns
- API endpoints reference
- 12-week implementation checklist
- Sign-in/register workflows for all 6 user roles

**When to use**: Start here for understanding the overall architecture and implementation plan.

---

### 2. [ROUTES_REFERENCE.md](./ROUTES_REFERENCE.md)
**Quick Route Lookup** - Navigation hierarchy

Quick reference for all application routes:
- Authentication routes (public)
- Onboarding routes
- **Unified routes** (unified social feed and explore - ALL users)
- Buyer-specific routes (profile, saved properties, tours, etc.)
- Builder-specific routes (properties, analytics, team, etc.)
- Community-specific routes (amenities, events, threads, etc.)
- Sales Rep-specific routes (leads, performance, calendar, etc.)
- Admin-specific routes (users, collection, analytics, etc.)
- Shared detail routes (properties, builders, communities)
- Route protection logic
- Implementation priority

**When to use**: Quick lookup when you need to know which route corresponds to which feature.

**Important**: The app uses a **unified social feed** architecture like Instagram. All users see the same `/homefeed` and `/homefeed/explore` pages, not role-specific dashboards.

---

### 3. [MODELS_REFERENCE.md](./MODELS_REFERENCE.md)
**TypeScript Type Definitions** - Data models

Complete TypeScript interfaces for all data models:
- User models (all 6 roles)
- Buyer models (profile, preferences, tours, documents)
- Builder models (profile, credentials, awards, home plans)
- Community models (profile, amenities, events, threads)
- Property models (complete 100+ field model)
- Sales Rep models (profile, leads, assignments)
- Admin models (stats, audit logs)
- API request/response types
- Validation schemas (Zod examples)

**When to use**: Copy-paste type definitions directly into your TypeScript files.

---

## 🚀 Quick Start Guide

### Step 1: Understand the Architecture
1. Read **Section 1 (Authentication & User Flows)** in `IOS_TO_WEB_ALIGNMENT.md`
2. Study the authentication flow diagrams
3. Understand the onboarding process

### Step 2: Setup Type System
1. Create `/src/types` directory
2. Copy type definitions from `MODELS_REFERENCE.md`
3. Create separate files: `user.ts`, `buyer.ts`, `builder.ts`, `community.ts`, `property.ts`, etc.

### Step 3: Plan Routes
1. Review route structure in `ROUTES_REFERENCE.md`
2. Create folder structure in `/src/app` to match routes
3. Implement public routes first (login, register)

### Step 4: Follow Implementation Checklist
1. Go to **Section 7 (Implementation Checklist)** in `IOS_TO_WEB_ALIGNMENT.md`
2. Follow phases sequentially:
   - **Phase 1**: Core Authentication (Weeks 1-2)
   - **Phase 2**: Buyer Dashboard (Weeks 3-4)
   - **Phase 3**: Explore & Property Details (Week 5)
   - **Phase 4**: Builder Dashboard (Weeks 6-7)
   - **Phase 5**: Community Dashboard (Weeks 8-9)
   - **Phase 6**: Sales Rep & Admin (Weeks 10-11)
   - **Phase 7**: Polish & Optimization (Week 12)

---

## 🎯 Key Concepts

### User Roles (6 Total)

| Role | Key | Main Route | Description |
|------|-----|------------|-------------|
| Buyer | `buyer` | `/homefeed` (unified) | Home purchaser |
| Builder | `builder` | `/homefeed` (unified) | Construction company |
| Community | `community` | `/homefeed` (unified) | Community manager |
| Community Admin | `communityadmin` | `/homefeed` (unified) | Community admin (elevated) |
| Sales Rep | `salesrep` | `/homefeed` (unified) | Sales representative |
| Admin | `admin` | `/homefeed` (unified) | Platform admin |

**Note**: All roles now use the same unified social feed at `/homefeed`, not role-specific dashboards.

### Navigation Patterns

**Unified Bottom Navigation** (ALL Users):
```
┌─────────┬─────────┬─────────┬──────────┬─────────┐
│  Home   │ Search  │    +    │ Favorites│ Profile │
│ (Feed)  │(Explore)│(Create) │  (Role)  │ (Role)  │
└─────────┴─────────┴─────────┴──────────┴─────────┘
```

- **Home**: `/homefeed` - Unified social feed (same for all users)
- **Search**: `/homefeed/explore` - Unified search (same for all users)
- **Create**: Modal - Role-based post/listing creation
- **Favorites**: Role-specific saved/bookmarks page
- **Profile**: Role-specific profile page

### Authentication Flow

```
Register → Email Verify → Tier Selection → Profile Form → Dashboard
   │                                                            │
   └────────────────────────────────────────────────────────────┘
                     (Already has account)
```

### Data Flow

```
UI Component → API Call → Backend → Response → Update State → Re-render
```

---

## 📋 Checklists

### Before Starting Development

- [ ] Read `IOS_TO_WEB_ALIGNMENT.md` Sections 1-2
- [ ] Review `ROUTES_REFERENCE.md` for route structure
- [ ] Copy type definitions from `MODELS_REFERENCE.md`
- [ ] Set up project with Next.js 16 + TypeScript
- [ ] Configure Tailwind CSS
- [ ] Set up ESLint + Prettier
- [ ] Create `/docs`, `/src/types`, `/src/components` directories

### For Each New Feature

- [ ] Check route structure in `ROUTES_REFERENCE.md`
- [ ] Copy relevant types from `MODELS_REFERENCE.md`
- [ ] Review API endpoints in `IOS_TO_WEB_ALIGNMENT.md` Section 6
- [ ] Create page component
- [ ] Implement UI components
- [ ] Add API integration
- [ ] Test authentication & routing
- [ ] Add loading/error states
- [ ] Test on mobile responsive

---

## 🔗 Related iOS App Structure

The documentation is based on the iOS app located at:
```
/Users/adeniyi_family_executor/Documents/Development/Artitec-iOS-UI
```

Key iOS files for reference:
- **Auth Flow**: `/App/RoleBasedRouter.swift`
- **User Models**: `/Data/DTO/Response/Common/UserOut.swift`
- **Buyer Profile**: `/Data/DTO/Response/Profiles/Buyer/Profile/BuyerProfileOut.swift`
- **Builder Profile**: `/Data/DTO/Response/Profiles/Builder/BuilderProfileOut.swift`
- **Community**: `/Data/DTO/Response/Community/Core/CommunityOut.swift`
- **Property**: `/Data/DTO/Response/Property/Core/PropertyOut.swift`

---

## 🛠️ Development Tools

### Recommended Stack

```json
{
  "framework": "Next.js 16",
  "language": "TypeScript",
  "styling": "Tailwind CSS",
  "stateManagement": "React Context + useState",
  "apiClient": "axios or fetch",
  "formValidation": "Zod",
  "imageOptimization": "next/image",
  "icons": "heroicons or lucide-react"
}
```

### Project Structure

```
artitec-web-ui/
├── docs/                           # 📚 Complete documentation
│   ├── IOS_TO_WEB_ALIGNMENT.md    # Complete implementation guide (100+ pages)
│   ├── ROUTES_REFERENCE.md        # Quick route lookup
│   ├── MODELS_REFERENCE.md        # TypeScript type definitions
│   ├── PROGRESS.md                # Implementation progress tracker
│   └── README.md                  # Documentation hub (this file)
│
├── public/                         # Static assets (images, fonts, etc.)
│
├── src/
│   ├── app/                       # 🚀 Next.js App Router (file-based routing)
│   │   ├── page.tsx              # Root page (redirects to /login or /homefeed)
│   │   │
│   │   ├── login/                # 🔐 Authentication pages
│   │   │   └── page.tsx          # Login & Register
│   │   ├── email-verification/   # Email verification flow
│   │   ├── forgot-password/      # Password reset request
│   │   └── reset-password/       # Password reset with token
│   │   │
│   │   ├── onboarding/           # 🎯 Onboarding flow (new users)
│   │   │   ├── tier-selection/   # Role & plan selection
│   │   │   └── profile-form/     # Role-specific profile creation
│   │   │
│   │   └── homefeed/             # 🏠 Unified Social Feed Architecture
│   │       ├── page.tsx          # ⭐ MAIN FEED - Personalized for each user
│   │       ├── explore/          # 🔍 Unified search - Personalized results
│   │       │
│   │       ├── buyer/            # Buyer-specific pages
│   │       │   ├── profile/      # Personal profile & settings
│   │       │   ├── saved-properties/  # Saved/favorited properties
│   │       │   ├── tours/        # Tour scheduling & history
│   │       │   ├── preferences/  # Search preferences & notifications
│   │       │   ├── documents/    # Financial documents (TODO)
│   │       │   └── settings/     # Account settings (TODO)
│   │       │
│   │       ├── builder/          # Builder-specific pages
│   │       │   ├── profile/      # Company profile
│   │       │   ├── properties/   # Property management
│   │       │   ├── communities/  # Associated communities
│   │       │   ├── home-plans/   # Home plan library
│   │       │   ├── team/         # Team management
│   │       │   ├── analytics/    # Performance stats
│   │       │   └── settings/     # Account settings
│   │       │
│   │       ├── community/        # Community-specific pages
│   │       │   ├── profile/      # Community profile
│   │       │   ├── amenities/    # Amenity management
│   │       │   ├── events/       # Event management
│   │       │   ├── threads/      # Discussion threads
│   │       │   ├── builders/     # Partner builders
│   │       │   ├── residents/    # Follower/resident list
│   │       │   ├── analytics/    # Community stats
│   │       │   └── settings/     # Settings
│   │       │
│   │       ├── sales/            # Sales Rep-specific pages
│   │       │   ├── profile/      # Sales rep profile
│   │       │   ├── leads/        # Lead management
│   │       │   ├── properties/   # Assigned inventory
│   │       │   ├── messages/     # Client communications
│   │       │   ├── assignments/  # Territory assignments
│   │       │   ├── performance/  # Sales stats
│   │       │   └── calendar/     # Showing schedule
│   │       │
│   │       └── admin/            # Admin-specific pages
│   │           ├── profile/      # Admin profile
│   │           ├── enterprise/   # Enterprise management
│   │           ├── users/        # User administration
│   │           ├── properties/   # Property oversight
│   │           ├── collection/   # Data collection jobs
│   │           ├── analytics/    # Platform analytics
│   │           └── settings/     # System settings
│   │
│   ├── components/               # ⚛️ React components (reusable UI)
│   │   ├── ui/                  # Base UI components (Button, Input, Card, etc.)
│   │   ├── navigation/          # Navigation components (TabBar, Sidebar, etc.)
│   │   ├── forms/               # Form components (validation, inputs)
│   │   └── property/            # Property-specific components
│   │
│   ├── contexts/                # 🔄 React Context providers
│   │   └── AuthContext.tsx     # Authentication state & logic
│   │
│   ├── services/                # 🌐 API service layer
│   │   ├── auth.service.ts     # Authentication API calls
│   │   └── api.ts              # Base API client configuration
│   │
│   ├── types/                   # 📝 TypeScript type definitions
│   │   ├── index.ts            # Central export file
│   │   ├── user.ts             # User & Role types
│   │   ├── buyer.ts            # Buyer-specific types
│   │   ├── builder.ts          # Builder-specific types
│   │   ├── community.ts        # Community-specific types
│   │   ├── property.ts         # Property types (100+ fields)
│   │   ├── salesrep.ts         # Sales rep types
│   │   ├── admin.ts            # Admin types
│   │   └── api.ts              # API request/response types
│   │
│   ├── hooks/                   # 🪝 Custom React hooks
│   │   └── (future hooks)
│   │
│   └── utils/                   # 🛠️ Utility functions
│       └── (future utilities)
│
├── .env.local                   # Environment variables (not in git)
├── package.json                 # Dependencies & scripts
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.ts           # Tailwind CSS configuration
└── next.config.ts               # Next.js configuration
```

**Key Architecture Notes**:
- **Unified Feed**: `/homefeed/page.tsx` shows personalized content for ALL users (same UI, different posts)
- **Unified Explore**: `/homefeed/explore/page.tsx` shows personalized search results for ALL users
- **Role-Specific Pages**: Only profile, settings, and management pages are role-specific
- **Type System**: Complete TypeScript definitions in `/src/types/` (9 files, 100% coverage)
- **Instagram-Style**: Bottom navigation with 5 tabs (Home, Search, Create, Favorites, Profile)

---

## 📖 How to Use These Docs

### Scenario 1: "I need to build the login page"

1. Go to `IOS_TO_WEB_ALIGNMENT.md` → Section 1.2 (Login Flow)
2. Copy the login form fields TypeScript interface
3. Review the API request/response format
4. Check `ROUTES_REFERENCE.md` for `/login` route
5. Implement based on the examples provided

### Scenario 2: "I need to understand buyer routes"

1. Go to `ROUTES_REFERENCE.md` → Section 3.3 (Buyer Routes)
2. See the Instagram-style tab structure
3. Review additional routes (saved properties, tours, etc.)
4. Check `IOS_TO_WEB_ALIGNMENT.md` Section 3.3 for detailed buyer implementation

### Scenario 3: "I need property type definitions"

1. Go to `MODELS_REFERENCE.md` → Property Models section
2. Copy the `Property` interface (100+ fields)
3. Copy related types: `PropertyType`, `ListingStatus`, `PropertyMedia`, etc.
4. Paste into `/src/types/property.ts`

### Scenario 4: "I need to build community amenity management"

1. Go to `ROUTES_REFERENCE.md` → Community Routes
2. Find `/homefeed/community/amenities` route
3. Go to `MODELS_REFERENCE.md` → Community Models
4. Copy `CommunityAmenity` interface
5. Check `IOS_TO_WEB_ALIGNMENT.md` Section 6.6 for API endpoints
6. Implement the amenity management page

---

## 🎓 Learning Path

### Week 1-2: Foundation
- [ ] Study authentication flows
- [ ] Understand role-based routing
- [ ] Learn iOS app structure
- [ ] Set up development environment

### Week 3-4: Core Features
- [ ] Implement authentication
- [ ] Build onboarding flow
- [ ] Create buyer dashboard
- [ ] Implement property search

### Week 5-8: Expand Roles
- [ ] Build builder dashboard
- [ ] Implement property management
- [ ] Create community dashboard
- [ ] Add event/amenity management

### Week 9-12: Complete & Polish
- [ ] Build sales rep & admin dashboards
- [ ] Add analytics
- [ ] Performance optimization
- [ ] Testing & bug fixes

---

## ❓ FAQ

**Q: Why are there three separate documentation files?**
A: Each serves a different purpose:
- `IOS_TO_WEB_ALIGNMENT.md` = Complete guide with context
- `ROUTES_REFERENCE.md` = Quick route lookup
- `MODELS_REFERENCE.md` = Copy-paste type definitions

**Q: Do I need to follow the exact iOS structure?**
A: Yes for data models and API contracts (backend compatibility). No for UI components (you can adapt for web best practices).

**Q: What if the backend API is different from these docs?**
A: These docs are based on the iOS app's API contract. Check with your backend team and update type definitions accordingly.

**Q: Can I use a different tech stack?**
A: Yes, but you'll need to adapt:
- Vue.js/Nuxt: Translate TypeScript interfaces
- Angular: Use similar models
- Svelte/SvelteKit: Adapt types and routing

**Q: How do I handle multi-profile builders?**
A: See `IOS_TO_WEB_ALIGNMENT.md` Section 3.4 (Builder Routes) - includes profile selector pattern.

---

## 📞 Support

For questions about:
- **iOS app reference**: Check `/Artitec-iOS-UI/Documentation/`
- **Backend API**: Consult backend team for API documentation
- **Web implementation**: Use these docs as the source of truth

---

## 🔄 Document Updates

These documents should be updated when:
- ✅ New user roles are added
- ✅ API contracts change
- ✅ New features are added to iOS app
- ✅ Route structure changes

**Last Updated**: December 12, 2025
**Version**: 1.0.0
**Maintained By**: Development Team

---

## 📈 Progress Tracking

Track your implementation progress:

### Phase 1: Core Authentication ⬜
- [ ] Login page
- [ ] Registration page
- [ ] Email verification
- [ ] Password reset
- [ ] Route protection

### Phase 2: Buyer Dashboard ⬜
- [ ] Home feed
- [ ] Profile page
- [ ] Saved properties
- [ ] Tour scheduling
- [ ] Preferences

### Phase 3: Explore & Details ⬜
- [ ] Explore grid (Instagram-style)
- [ ] Property details
- [ ] Builder profile
- [ ] Community details

### Phase 4: Builder Dashboard ⬜
- [ ] Builder profile
- [ ] Property management
- [ ] Create property
- [ ] Analytics

### Phase 5: Community Dashboard ⬜
- [ ] Community profile
- [ ] Amenity management
- [ ] Event management
- [ ] Discussion threads

### Phase 6: Sales Rep & Admin ⬜
- [ ] Sales rep dashboard
- [ ] Lead management
- [ ] Admin dashboard
- [ ] User management

### Phase 7: Polish ⬜
- [ ] Performance optimization
- [ ] Testing
- [ ] Documentation
- [ ] Deployment

---

**Happy Building! 🚀**
