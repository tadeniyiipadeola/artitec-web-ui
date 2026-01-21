# Side Navigation Audit - January 11, 2026

## 🔍 FOUND 8 DIFFERENT SIDENAV COMPONENTS

### 1. **BuilderSideNav** (Local to builder profile page)
**Location:** `/src/app/(all_pages)/profile/builder/[id]/components/BuilderSideNav.tsx`
**Features:**
- ✅ **Builder Location Switcher** with dropdown "Switch Location"
- ✅ **Corporate Management Profile Dropdown** (About, Experience, Contact, Messages)
- ✅ Platform navigation (Home Feed, Explore, Activity)
- ✅ Accepts `builderLocations` prop
- ✅ Has user profile menu at bottom
- ❌ **MISSING:** Builder Profile Navigation tabs (Feed, Home Plans, etc.)

**Builder Section Structure:**
```typescript
<button onClick={() => setShowBuilderSwitcher(!showBuilderSwitcher)}>
  {/* Shows current builder with location */}
  <p>{currentBuilder.name}</p>
  <p>{currentBuilder.location}</p> // e.g., "Greater Houston Area"
</button>

{/* Dropdown */}
<div>
  <p>Switch Location</p>
  {builderLocations.map(location => (
    <Link href={`/profile/builder/${location.id}`}>
      {location.location} - {location.name}
    </Link>
  ))}
</div>
```

---

### 2. **BuilderProfileSideNav** (Global component)
**Location:** `/src/components/BuilderProfileSideNav.tsx`
**Features:**
- ❌ **NO Builder Location Switcher**
- ✅ **Builder Profile Navigation** (Feed, Home Plans, Available Homes, Communities, About)
- ✅ Platform navigation
- ✅ Shows builder company info
- ✅ Has user profile menu at bottom
- ❌ **MISSING:** Corporate Management Profile Dropdown
- ❌ **MISSING:** Location switcher

**Builder Section Structure:**
```typescript
<div> {/* Static display, NOT a button */}
  <Image src={currentBuilder.logo} />
  <p>{currentBuilder.companyName}</p>
  <p>Builder Profile</p> {/* Static label */}
</div>

{/* Builder Profile Navigation */}
<p>Builder Profile</p>
<NavLink href={`/profile/builder/${id}`}>Feed</NavLink>
<NavLink href={`/profile/builder/${id}?tab=home-plans`}>Home Plans</NavLink>
<NavLink href={`/profile/builder/${id}?tab=available-homes`}>Available Homes</NavLink>
<NavLink href={`/profile/builder/${id}?tab=communities`}>Communities</NavLink>
<NavLink href={`/profile/builder/${id}?tab=about`}>About</NavLink>
```

---

### 3. **DynamicSideNav** (Global unified component)
**Location:** `/src/components/DynamicSideNav.tsx`
**Features:**
- ✅ **Builder Switcher** (shows "Switch Builder" - switches BUILDERS not locations)
- ✅ **Builder Profile Section with Locations** (when `!currentBuilder`)
- ❌ **MISSING:** Builder Location Switcher (like BuilderSideNav has)
- ❌ **MISSING:** Builder Profile Navigation tabs
- ✅ Platform navigation
- ✅ Community switcher
- ✅ Administrator Profile section
- ✅ Has user profile menu at bottom

**Builder Section Structure:**
```typescript
{currentBuilder ? (
  // BUILDER SWITCHER (switches between DIFFERENT builders)
  <button onClick={() => setShowSwitcher(!showSwitcher)}>
    <p>{currentBuilder.company_name || currentBuilder.name}</p>
  </button>
  <div>
    <p>Switch Builder</p> {/* Switches to DIFFERENT builders */}
    {builders.map(builder => (
      <button onClick={() => onBuilderChange?.(builder)}>
        {builder.company_name}
      </button>
    ))}
  </div>
) : (
  // BUILDER PROFILE SECTION with LOCATIONS
  <>
    <p>Builder Profile</p>
    {builderLocations.map((location) => (
      <Link href={`/profile/builder/${location.id}`}>
        {location.location}
      </Link>
    ))}
  </>
)}
```

---

### 4. **ArtitecSideNav** (Original platform sidenav)
**Location:** `/src/components/ArtitecSideNav.tsx`
**Features:**
- ✅ Community switcher
- ✅ Platform navigation
- ❌ No builder features

---

### 5-8. Other SideNavs
- **CommunitySideNav** (`/src/components/CommunitySideNav.tsx`)
- **UserProfileSideNav** (`/src/components/UserProfileSideNav.tsx`)
- **SalesRepSideNav** (`/src/app/(all_pages)/profile/builder/sales-rep/components/SalesRepSideNav.tsx`)
- **BuyerSideNav** (`/src/app/(all_pages)/profile/buyer/[id]/components/BuyerSideNav.tsx`)

---

## 🎯 THE PROBLEM

You're looking for a sidenav that has BOTH:
1. **Builder Location Switcher** (Perry Homes - Greater Houston Area, DFW, Austin, etc.)
2. **My Profile Section** (About, Experience, Contact, Messages for corporate management)

### Current State:
- **BuilderSideNav** ✅ HAS #1 and #2 BUT ❌ MISSING Builder Profile Navigation tabs
- **BuilderProfileSideNav** ✅ HAS Builder Profile tabs BUT ❌ MISSING #1 and #2
- **DynamicSideNav** ⚠️ Has "Builder Switcher" (different concept) and partial location support

---

## 🔧 THE SOLUTION

**Option A: Enhance BuilderSideNav** (Currently being used)
Add the Builder Profile Navigation section to BuilderSideNav:
```typescript
{/* Builder Profile Navigation */}
<div className="px-3">
  <p>Builder Profile</p>
  <NavLink href={`/profile/builder/${currentBuilder.id}`}>Feed</NavLink>
  <NavLink href={`/profile/builder/${currentBuilder.id}?tab=home-plans`}>Home Plans</NavLink>
  <NavLink href={`/profile/builder/${currentBuilder.id}?tab=available-homes`}>Available Homes</NavLink>
  <NavLink href={`/profile/builder/${currentBuilder.id}?tab=communities`}>Communities</NavLink>
  <NavLink href={`/profile/builder/${currentBuilder.id}?tab=about`}>About</NavLink>
</div>
```

**Option B: Enhance DynamicSideNav** (Goal for unified component)
Add the Builder Location Switcher + Profile Navigation tabs to DynamicSideNav:
```typescript
{currentBuilder && builderLocations && (
  <>
    {/* Location Switcher */}
    <button>
      <p>{currentBuilder.name}</p>
      <p>{currentBuilder.location}</p>
    </button>
    <div>
      <p>Switch Location</p>
      {builderLocations.map(...)}
    </div>

    {/* Profile Navigation */}
    <p>Builder Profile</p>
    <NavLink href={`/profile/builder/${currentBuilder.id}`}>Feed</NavLink>
    {/* ... other tabs */}
  </>
)}
```

---

## 📋 RECOMMENDATION

Since the goal is to have a **single unified DynamicSideNav**, we should:

1. **Copy the Location Switcher logic from BuilderSideNav to DynamicSideNav**
2. **Add Builder Profile Navigation tabs to DynamicSideNav**
3. **Update the builder profile page to pass proper props to DynamicSideNav**

This way DynamicSideNav will support:
- Community switching (existing)
- Builder switching between different companies (existing)
- **Builder location switching within same company** (NEW - from BuilderSideNav)
- **Builder profile navigation tabs** (NEW - from BuilderProfileSideNav)
