# Public Access & Freemium Strategy

## Goal
Allow non-authenticated users to preview Artitec's value, then prompt them to create accounts.

## What's Publicly Accessible

### 1. **Explore Page** (`/explore`)
**Access:** Public with limitations
**What they can see:**
- Browse communities
- Browse builders
- Browse properties
- Basic search/filters

**Limitations:**
- Can't save favorites
- Can't contact builders
- Limited property details
- Blur sensitive info (pricing details, exact addresses)

**Prompts:**
- "Sign up free to save favorites" (on hover/click)
- "Create account to contact this builder"
- Sticky banner: "Join 10,000+ users - Sign up free"

---

### 2. **Feed** (`/feed`)
**Access:** Public with heavy limitations
**What they can see:**
- Recent 10-20 posts (not full feed)
- Post previews (first 2-3 lines)
- Public comments only
- Community announcements

**Limitations:**
- Can't like/comment
- Can't see full posts
- Can't filter by preferences
- No personalized content

**Prompts:**
- "Sign up to see your personalized feed"
- Click on post → "Create free account to read more"
- Modal after scrolling: "Enjoying Artitec? Sign up to unlock full feed"

---

### 3. **Shared Links** (Deep links)
**Access:** Public (anyone with link)

#### Property Links (`/property/[id]`)
**What they can see:**
- Property photos
- Basic details (beds, baths, sqft)
- Community info
- Builder info

**Limitations:**
- Blurred pricing (or "Sign in to see price")
- Can't contact builder directly
- Can't schedule tour
- Can't save to favorites

**Prompts:**
- "Create account to see pricing"
- "Sign up free to contact builder"
- "Join to schedule a tour"

#### Community Links (`/community/[slug]`)
**What they can see:**
- Community overview
- Location map
- Available floor plans
- Amenities
- Builder info

**Limitations:**
- Can't see all lots/inventory
- Can't contact community manager
- Can't request brochure

**Prompts:**
- "Sign up to view all 127 available lots"
- "Create account to download brochure"
- Share functionality: "Share this community" (viral growth)

#### Builder Profile Links (`/profile/builder/[id]`)
**What they can see:**
- Builder portfolio
- Communities they build in
- Sample floor plans
- Public reviews/ratings

**Limitations:**
- Can't message builder
- Can't see contact info
- Can't request quote

**Prompts:**
- "Sign up to contact [Builder Name]"
- "Create free account to request quote"

---

## Updated Route Structure

```
src/app/
├── (marketing)/                     ← Static marketing pages
│   ├── layout.tsx                   ← Marketing layout
│   ├── page.tsx                     ← Landing page
│   ├── features/
│   ├── pricing/
│   ├── about/
│   └── contact/
│
├── (public)/                        ← Public access with signup prompts
│   ├── layout.tsx                   ← Public layout (nav + signup prompts)
│   ├── explore/
│   │   └── page.tsx                 ← Public explore (limited)
│   ├── feed/
│   │   └── page.tsx                 ← Public feed (limited)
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
├── (auth)/                          ← Login/register
│   ├── login/
│   ├── register/
│   └── ...
│
├── (customer)/                      ← Full authenticated app
│   ├── layout.tsx                   ← Requires authentication
│   ├── dashboard/
│   ├── explore/                     ← Full explore (authenticated)
│   ├── feed/                        ← Full feed (authenticated)
│   ├── property/                    ← Full property access
│   ├── onboarding/
│   └── ...
│
└── (developer)/                     ← Internal tools
    └── ...
```

---

## Implementation Strategy

### Option A: Separate Routes (Recommended)
```
/explore              → Public (limited)
/app/explore          → Authenticated (full access)

/feed                 → Public (limited)
/app/feed             → Authenticated (full access)

/property/123         → Public shared link
/app/property/123     → Authenticated (full access)
```

**Pros:**
- Clear separation
- Easy to manage permissions
- Different layouts/components
- Better SEO (public pages indexed)

**Cons:**
- Some code duplication
- Two versions of similar pages

---

### Option B: Same Route with Access Levels (Alternative)
```
/explore              → Works for both (detects auth, shows different UI)
/feed                 → Works for both (detects auth, shows different UI)
/property/123         → Works for both (detects auth, shows different UI)
```

**Implementation:**
```tsx
// src/app/(app)/explore/page.tsx
export default function ExplorePage() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <PublicExplore />; // Limited view with prompts
  }

  return <AuthenticatedExplore />; // Full access
}
```

**Pros:**
- Single route structure
- Shared components
- Simpler routing

**Cons:**
- More complex component logic
- Harder to optimize for each case
- Mixed concerns

---

## Signup Prompts - Best Practices

### 1. **Inline Prompts** (Subtle, non-blocking)
```tsx
<div className="relative">
  <PropertyCard property={property} blurred={!isAuthenticated} />
  {!isAuthenticated && (
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent flex items-end">
      <Button href="/register">Sign up to view details</Button>
    </div>
  )}
</div>
```

### 2. **Modal Prompts** (After user engagement)
Trigger after:
- Viewing 3+ properties
- Scrolling feed for 30 seconds
- Attempting to interact (like, save, contact)

```tsx
<SignupModal
  trigger="after-engagement"
  message="Enjoying Artitec? Create a free account to unlock all features"
  benefits={[
    "Save unlimited favorites",
    "Contact builders directly",
    "Get personalized recommendations",
  ]}
/>
```

### 3. **Sticky Banners** (Persistent reminder)
```tsx
<StickyBanner show={!isAuthenticated}>
  <span>Join 10,000+ users finding their dream homes</span>
  <Button href="/register">Sign Up Free</Button>
</StickyBanner>
```

### 4. **Feature Gates** (Block specific actions)
```tsx
{isAuthenticated ? (
  <ContactBuilderButton builder={builder} />
) : (
  <Button href="/register">
    <Lock className="w-4 h-4" />
    Sign up to contact builder
  </Button>
)}
```

---

## Progressive Feature Access

### Free Account (Authenticated)
✅ Full explore access
✅ Full feed access
✅ Save favorites
✅ Contact builders (limited)
✅ Schedule tours
❌ Premium analytics
❌ Priority support

### Paid Tiers
Each tier unlocks more features (as per your pricing model)

---

## Middleware for Access Control

```typescript
// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthenticated = request.cookies.get('access_token');

  // Public routes - always accessible
  const publicRoutes = [
    '/explore',
    '/feed',
    '/property',
    '/community',
    '/profile/builder',
  ];

  // Marketing routes - always accessible
  const marketingRoutes = [
    '/',
    '/features',
    '/pricing',
    '/about',
    '/contact',
  ];

  // Auth routes - redirect if already logged in
  const authRoutes = ['/login', '/register'];

  // Developer routes - strict access control
  const devRoutes = ['/developer'];

  // Check route access
  if (authRoutes.some(route => pathname.startsWith(route))) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  if (devRoutes.some(route => pathname.startsWith(route))) {
    // Check developer auth (separate from customer auth)
    const isDeveloper = request.cookies.get('developer_token');
    if (!isDeveloper) {
      return NextResponse.redirect(new URL('/developer-login', request.url));
    }
  }

  // Customer routes - require authentication
  if (pathname.startsWith('/app') || pathname.startsWith('/dashboard')) {
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
```

---

## Analytics Tracking

### Track Public User Behavior:
```typescript
// Track when users hit prompts
trackEvent('signup_prompt_shown', {
  location: 'explore_page',
  trigger: 'property_click',
});

// Track conversion
trackEvent('signup_from_prompt', {
  source: 'explore_page',
  item_viewed: 'property_123',
});
```

### Conversion Funnel:
1. Visit public page (explore/feed)
2. Engage with content (view property, scroll feed)
3. Hit feature gate (try to save/contact)
4. See signup prompt
5. Click "Sign Up"
6. Complete registration
7. Return to intended action

---

## Shared Link Optimization

### Social Sharing Meta Tags
```tsx
// src/app/(public)/property/[id]/page.tsx
export async function generateMetadata({ params }) {
  const property = await getProperty(params.id);

  return {
    title: `${property.address} - ${property.community}`,
    description: `${property.beds} bed, ${property.baths} bath home in ${property.city}`,
    openGraph: {
      title: property.address,
      description: `View this beautiful property on Artitec`,
      images: [property.mainImage],
      url: `https://artitec.com/property/${params.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: property.address,
      description: `${property.beds}bd ${property.baths}ba | ${property.sqft} sqft`,
      images: [property.mainImage],
    },
  };
}
```

### Deep Link Tracking
```typescript
// Track who shared what
shareProperty(propertyId, {
  via: 'twitter' | 'facebook' | 'email' | 'copy',
  sharer_id: user?.id,
});

// Track conversions from shares
trackConversion({
  shared_by: shareId,
  viewer_action: 'signup' | 'view',
});
```

---

## Recommended Approach

**My recommendation: Option A with these groups:**

```
(marketing)  → Static pages (landing, features, pricing)
(public)     → Limited access with prompts (explore, feed, shared links)
(app)        → Full authenticated experience
(developer)  → Internal tools
```

### Why?
1. ✅ Clear separation of concerns
2. ✅ Easy to optimize each experience
3. ✅ Better SEO (public pages indexed)
4. ✅ Simpler authentication logic
5. ✅ Can A/B test prompts easily

### Would you like me to:
1. Update REORGANIZATION_PLAN.md with this structure?
2. Start implementing the `(public)` route group?
3. Create the signup prompt components?
4. Set up the middleware for access control?
