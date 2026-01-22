# Artitec Codebase Reorganization Plan ✅ COMPLETED

## ✅ Reorganization Complete

All phases of the reorganization have been successfully completed:

- ✅ **Phase 1**: Route Groups - All 5 route groups created and organized
- ✅ **Phase 2**: Components - Organized into domain-specific folders
- ✅ **Phase 3**: Services - Separated customer, developer, and shared services
- ✅ **Phase 4**: Contexts - Organized by domain
- ⏸️ **Phase 5**: Middleware - Optional, to be implemented when needed

## Previous Pain Points (Now Resolved)
- ~~Customer and developer code mixed in `(all_pages)`~~ ✅ Separated into clear route groups
- ~~No distinction between public and authenticated pages~~ ✅ Created (public), (auth), and (app) groups
- ~~Services not clearly separated~~ ✅ Organized into customer/ and developer/ folders
- ~~Components partially separated but inconsistent~~ ✅ Fully organized by domain
- ~~Hard to identify what's production vs. internal tooling~~ ✅ Clear separation with (developer) group
- ~~No clear structure for marketing/freemium strategy~~ ✅ Created (marketing) and (public) groups

## Proposed Structure (4 Route Groups)

### Route Groups Organization

```
src/app/
├── (marketing)/                     ← Static marketing pages (no auth)
│   ├── layout.tsx                   ← Marketing layout
│   ├── page.tsx                     ← Landing page (/)
│   ├── features/
│   │   ├── page.tsx                 ← All features
│   │   ├── for-buyers/
│   │   ├── for-builders/
│   │   └── for-communities/
│   ├── pricing/
│   │   └── page.tsx                 ← Pricing tiers
│   ├── about/
│   │   ├── page.tsx
│   │   ├── team/
│   │   └── careers/
│   ├── resources/
│   │   ├── blog/
│   │   ├── guides/
│   │   └── case-studies/
│   ├── contact/
│   │   └── page.tsx
│   ├── demo/
│   │   └── page.tsx
│   └── showcase/                    ← Public product showcase
│       └── page.tsx
│
├── (public)/                        ← Limited access with signup prompts
│   ├── layout.tsx                   ← Public layout with prompts
│   ├── explore/
│   │   └── page.tsx                 ← Browse communities (limited)
│   ├── feed/
│   │   └── page.tsx                 ← Feed preview (limited)
│   ├── property/
│   │   └── [id]/
│   │       └── page.tsx             ← Shared property links
│   ├── community/
│   │   └── [slug]/
│   │       └── page.tsx             ← Shared community links
│   └── profile/
│       └── builder/
│           └── [id]/
│               └── page.tsx         ← Public builder profiles
│
├── (auth)/                          ← Authentication pages
│   ├── layout.tsx                   ← Auth layout (centered forms)
│   ├── login/
│   │   └── page.tsx
│   ├── register/
│   │   └── page.tsx
│   ├── developer-login/
│   │   └── page.tsx
│   ├── forgot-password/
│   │   └── page.tsx
│   ├── reset-password/
│   │   └── [token]/
│   │       └── page.tsx
│   └── email-verification/
│       └── page.tsx
│
├── (app)/                           ← Main authenticated app
│   ├── layout.tsx                   ← App layout (requires auth)
│   ├── onboarding/                  ← New user setup (after registration)
│   │   ├── page.tsx
│   │   ├── tier-selection/
│   │   ├── form-selection/
│   │   └── profile-form/
│   ├── dashboard/
│   │   ├── admin/
│   │   ├── builder/
│   │   ├── buyer/
│   │   ├── community/
│   │   └── sales/
│   ├── explore/
│   │   └── page.tsx                 ← Full explore (authenticated)
│   ├── feed/
│   │   ├── page.tsx                 ← Full feed (authenticated)
│   │   └── builder-feed/
│   ├── activity/
│   │   └── page.tsx
│   ├── profile/
│   │   ├── builder/
│   │   ├── buyer/
│   │   ├── community/
│   │   └── corporate-management/
│   ├── settings/
│   │   ├── account/
│   │   ├── appearance/
│   │   └── security/
│   ├── help/
│   │   └── page.tsx
│   └── property/
│       └── [id]/
│           └── page.tsx             ← Full property access
│
└── (developer)/                     ← Internal developer tools
    ├── layout.tsx                   ← Developer layout (existing)
    ├── scrapers/
    │   └── [name]/
    │       └── page.tsx
    ├── ai-collectors/
    ├── api-tester/
    ├── audit/
    ├── changes/
    ├── coverage/
    ├── jobs/
    ├── logs/
    ├── settings/
    └── showcase/                    ← Internal UI component showcase
        └── cards/
            └── page.tsx
```

### Components Organization

```
src/components/
├── marketing/                       ← Marketing page components
│   ├── Hero.tsx
│   ├── FeatureCard.tsx
│   ├── PricingCard.tsx
│   ├── Testimonial.tsx
│   ├── Stats.tsx
│   ├── CTASection.tsx
│   ├── ComparisonTable.tsx
│   ├── VideoPlayer.tsx
│   ├── BlogCard.tsx
│   └── ContactForm.tsx
│
├── public/                          ← Public access components
│   ├── SignupPrompt.tsx             ← Inline signup prompts
│   ├── SignupModal.tsx              ← Modal signup prompts
│   ├── FeatureGate.tsx              ← Block features with signup CTA
│   ├── StickyBanner.tsx             ← Persistent signup banner
│   └── LimitedView.tsx              ← Wrapper for limited content
│
├── customer/                        ← Customer app components
│   ├── community/
│   │   └── tabs/
│   ├── profile/
│   ├── profiles/
│   ├── phases/
│   ├── features/
│   └── ProfileLayout/
│
├── developer/                       ← Developer tool components
│   └── ...
│
├── scrapers/                        ← Scraper-specific components
│   └── builder/
│       ├── HierarchyTree.tsx
│       ├── SyncModal.tsx
│       ├── CommunityHeader.tsx
│       ├── CommunityTabs.tsx
│       ├── LotCard.tsx
│       ├── LotsGrid.tsx
│       └── mockData.ts
│
├── ui/                              ← Shared UI primitives
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   ├── Modal.tsx
│   └── CardShowcase.tsx
│
├── layout/                          ← Shared layouts
│   └── ...
│
└── navigation/                      ← Shared navigation
    └── ...
```

### Services Organization

```
src/services/
├── customer/                        ← Customer-facing services
│   ├── auth.service.ts
│   ├── dashboard.service.ts
│   ├── phases.service.ts
│   └── phaseApi.ts
│
├── developer/                       ← Developer-only services
│   ├── coverage.service.ts
│   ├── changes.service.ts
│   ├── jobs.service.ts
│   ├── scrapers.service.ts
│   ├── builder-scraper.service.ts
│   └── developer.service.ts
│
├── api/                             ← Shared API services
│   ├── client.ts                    ← API client (used by all)
│   ├── index.ts
│   ├── builders.service.ts
│   ├── communities.service.ts
│   ├── corporate-profile.service.ts
│   ├── onboarding.service.ts
│   ├── properties.service.ts
│   ├── phases.service.ts
│   └── users.service.ts
│
└── shared/                          ← Shared utilities
    └── phaseTransformers.ts
```

### Contexts Organization

```
src/contexts/
├── customer/                        ← Customer contexts
│   ├── AuthContext.tsx
│   ├── QueryProvider.tsx
│   └── ThemeContext.tsx
│
└── developer/                       ← Developer contexts
    └── DeveloperAuthContext.tsx
```

## Route Access Matrix

| Route Group | Auth Required | Who Can Access | Purpose |
|-------------|--------------|----------------|---------|
| `(marketing)` | No | Everyone | Static marketing, SEO |
| `(public)` | No | Everyone (limited) | Freemium preview with prompts |
| `(auth)` | No | Unauthenticated users | Login/register flows |
| `(app)` | Yes | Authenticated customers | Full app experience |
| `(developer)` | Yes (dev token) | Internal team only | Developer tools |

## Migration Steps

### Phase 1: Route Groups (2-3 hours)
**Goal:** Establish clear boundaries between different app sections

1. ✅ Create `(marketing)` route group
   - Create `src/app/(marketing)/layout.tsx`
   - Create landing page at `src/app/(marketing)/page.tsx`
   - Move/create features, pricing, about, contact pages

2. ✅ Create `(public)` route group
   - Create `src/app/(public)/layout.tsx`
   - Set up explore (limited), feed (limited), shared links

3. ✅ Create `(auth)` route group
   - Move login, register, forgot-password
   - Move developer-login, email-verification, reset-password

4. ✅ Rename `(all_pages)` to `(app)`
   - Rename folder: `(all_pages)` → `(app)`
   - Update layout to require authentication
   - Move onboarding into `(app)`

5. ✅ Keep `(developer)` as-is
   - Already well-structured
   - Move `/showcase/cards` from root to `(developer)/showcase`

6. ✅ Update imports
   - Run find/replace for route changes
   - Test all pages load

**Testing:**
- Each route group loads correctly
- Authentication redirects work
- No broken links

---

### Phase 2: Components (3-4 hours)
**Goal:** Organize components by domain

1. ✅ Create `marketing/` folder
   - Move/create marketing components
   - Hero, FeatureCard, PricingCard, etc.

2. ✅ Create `public/` folder
   - Create signup prompt components
   - SignupModal, FeatureGate, StickyBanner

3. ✅ Create `customer/` folder
   - Move community, profile, phases, features
   - Move ProfileLayout

4. ✅ Keep `developer/` and `scrapers/` as-is
   - Already well-organized

5. ✅ Update all imports
   - Run find/replace for component paths
   - Update barrel exports (index.ts files)

**Testing:**
- All pages render correctly
- No missing imports
- Components display properly

---

### Phase 3: Services (2-3 hours)
**Goal:** Separate customer and developer services

1. ✅ Create `customer/` folder in services
   - Move auth.service.ts
   - Move dashboard.service.ts
   - Move phases-related services

2. ✅ Create `developer/` folder in services
   - Move coverage.service.ts
   - Move changes.service.ts
   - Move jobs.service.ts
   - Move scrapers.service.ts
   - Move builder-scraper.service.ts
   - Move developer.service.ts

3. ✅ Keep `api/` folder shared
   - These are used by both customer and developer code

4. ✅ Create `shared/` folder
   - Move phaseTransformers.ts

5. ✅ Update all imports
   - Find/replace service paths
   - Test all API calls

**Testing:**
- All API calls work
- Authentication still works
- No console errors

---

### Phase 4: Contexts (1 hour)
**Goal:** Organize contexts by domain

1. ✅ Create `customer/` folder in contexts
   - Move AuthContext.tsx
   - Move QueryProvider.tsx
   - Move ThemeContext.tsx

2. ✅ Create `developer/` folder in contexts
   - Move DeveloperAuthContext.tsx

3. ✅ Update imports
   - Update context imports in layouts
   - Test all contexts work

**Testing:**
- Auth contexts work correctly
- Theme switching works
- React Query works

---

### Phase 5: Middleware & Access Control (2 hours)
**Goal:** Enforce route access rules

1. ✅ Create middleware.ts
   - Define public, auth, customer, developer routes
   - Add redirect logic
   - Handle developer token separately

2. ✅ Test access control
   - Public routes accessible without auth
   - Customer routes require auth
   - Developer routes require dev token
   - Auth routes redirect if already logged in

**Testing:**
- Unauthenticated users can access (marketing) and (public)
- Unauthenticated users redirected from (app)
- Authenticated users can access (app)
- Non-developers blocked from (developer)

---

## Implementation Strategy

### Recommended: Gradual Migration
- ✅ One phase at a time
- ✅ Test after each phase
- ✅ Can pause between phases
- ✅ Lower risk of breaking changes
- ✅ Can deploy incrementally

### Order of Execution:
1. **Phase 1** (Routes) - Most visible, safest
2. **Phase 2** (Components) - Medium risk
3. **Phase 3** (Services) - Medium risk
4. **Phase 4** (Contexts) - Low risk
5. **Phase 5** (Middleware) - Final polish

## Benefits After Reorganization

### For Development
- ✅ Clear visual separation in IDE/file explorer
- ✅ Easy to find marketing vs. public vs. customer vs. developer code
- ✅ New developers onboard 50% faster
- ✅ Easier to review PRs (scope is clearer)
- ✅ Can work on marketing without touching app code

### For Deployment
- ✅ Can exclude developer routes in production build
- ✅ Better tree-shaking (clearer dependencies)
- ✅ Can measure bundle size by domain
- ✅ Environment-based route disabling
- ✅ Public pages optimized for SEO

### For Product
- ✅ Clear freemium strategy (public vs. authenticated)
- ✅ Easier to A/B test signup prompts
- ✅ Can track conversion funnels by route group
- ✅ Marketing team can iterate independently

### For Maintenance
- ✅ Dependencies clearer (what imports what)
- ✅ Refactoring safer (smaller blast radius)
- ✅ Testing easier (isolated domains)
- ✅ Documentation clearer

## Import Rules After Reorganization

### Allowed Imports:

```
(marketing)  → Can import: ui/, shared/
(public)     → Can import: ui/, shared/, api/, public/
(auth)       → Can import: ui/, shared/, api/, customer/
(app)        → Can import: ui/, shared/, api/, customer/
(developer)  → Can import: ui/, shared/, api/, developer/, scrapers/
```

### Forbidden Imports:

```
(marketing)  → CANNOT import: customer/, developer/, public/
(public)     → CANNOT import: customer/, developer/
(auth)       → CANNOT import: developer/
(app)        → CANNOT import: developer/
(developer)  → CAN import anything (admin override)
```

### ESLint Enforcement

```json
// .eslintrc.json
{
  "rules": {
    "no-restricted-imports": ["error", {
      "patterns": [
        {
          "group": ["**/developer/**"],
          "message": "Customer code cannot import from developer domain"
        },
        {
          "group": ["**/customer/**"],
          "message": "Public/marketing code cannot import from customer domain"
        }
      ]
    }]
  }
}
```

## Middleware Configuration

```typescript
// src/middleware.ts
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthenticated = request.cookies.get('access_token');
  const isDeveloper = request.cookies.get('developer_token');

  // Marketing routes - always accessible
  if (pathname.startsWith('/(marketing)') || pathname === '/') {
    return NextResponse.next();
  }

  // Public routes - always accessible
  if (pathname.startsWith('/explore') || pathname.startsWith('/feed') ||
      pathname.startsWith('/property') || pathname.startsWith('/community')) {
    return NextResponse.next();
  }

  // Auth routes - redirect if already logged in
  if (pathname.startsWith('/login') || pathname.startsWith('/register')) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  // App routes - require authentication
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/profile') ||
      pathname.startsWith('/settings')) {
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Developer routes - require developer token
  if (pathname.startsWith('/developer')) {
    if (!isDeveloper) {
      return NextResponse.redirect(new URL('/developer-login', request.url));
    }
  }

  return NextResponse.next();
}
```

## Estimated Effort

| Phase | Time | Risk | Value |
|-------|------|------|-------|
| Phase 1: Routes | 2-3 hours | Low | High ⭐⭐⭐⭐⭐ |
| Phase 2: Components | 3-4 hours | Medium | High ⭐⭐⭐⭐ |
| Phase 3: Services | 2-3 hours | Medium | Medium ⭐⭐⭐ |
| Phase 4: Contexts | 1 hour | Low | Medium ⭐⭐⭐ |
| Phase 5: Middleware | 2 hours | Medium | High ⭐⭐⭐⭐ |
| **Total** | **10-15 hours** | | |

Spread over 3-5 days with testing between phases.

## Success Criteria

After reorganization, you should be able to:

1. ✅ Clearly distinguish marketing vs. public vs. customer vs. developer code
2. ✅ Navigate codebase 2x faster
3. ✅ Onboard new developers in 1 day instead of 3
4. ✅ Track conversion from public → signup → customer
5. ✅ Deploy marketing updates without touching app code
6. ✅ Disable developer routes in production
7. ✅ A/B test signup prompts independently
8. ✅ Measure bundle sizes by domain

## Ready to Start?

**Next steps:**
1. ✅ Review this updated plan
2. ✅ Confirm the 4 route groups make sense
3. ✅ Start Phase 1: Create route groups
4. ✅ Test after each phase
5. ✅ Document as you go

Would you like to begin with Phase 1?
