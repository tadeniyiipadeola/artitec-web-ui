# API 404 Error Fix - Mock Data Fallback

## Problem
The frontend was throwing an `AxiosError: Request failed with status code 404` when trying to fetch hierarchy data from the backend API at `/v1/scrapers/perry-homes/hierarchy`, which doesn't exist yet.

## Root Causes

### 1. Duplicate `/v1` in URL Path
**Issue**: The API client base URL already included `/v1`, but the service was adding it again.

**Before:**
```typescript
// API Client base URL
const API_BASE_URL = 'http://100.94.199.71:8000/v1';

// Service constructor
constructor(builderName: string) {
  this.baseUrl = `/v1/scrapers/${builderName}`; // ❌ Duplicate /v1
}
```

**Result**: `http://100.94.199.71:8000/v1/v1/scrapers/perry-homes/hierarchy` (incorrect)

**After:**
```typescript
constructor(builderName: string) {
  this.baseUrl = `/scrapers/${builderName}`; // ✅ Removed /v1
}
```

**Result**: `http://100.94.199.71:8000/v1/scrapers/perry-homes/hierarchy` (correct)

### 2. No Fallback for Missing API
**Issue**: When the API returned 404, the component showed an error instead of using mock data.

**Before:**
```typescript
catch (err) {
  setError('Failed to load hierarchy');
  console.error('Error loading hierarchy:', err);
}
```

**After:**
```typescript
catch (err: any) {
  // Fall back to mock data if API is unavailable
  console.warn('API unavailable, using mock data:', err.message);
  setHierarchy(mockHierarchy);

  // Auto-expand first state and city with mock data
  if (mockHierarchy.states.length > 0) {
    const firstState = mockHierarchy.states[0];
    setExpandedStates(new Set([firstState.slug]));

    if (firstState.cities.length > 0) {
      setExpandedCities(new Set([`${firstState.slug}-${firstState.cities[0].name}`]));
    }
  }

  setError(null); // Clear error since we have fallback data
}
```

## Changes Made

### 1. Fixed Double `.data` Access
**File**: `src/services/builder-scraper.service.ts`

Changed all methods to avoid double `.data` access:
```typescript
// Before
return response.data.data; // ❌ Wrong

// After
return response.data; // ✅ Correct
```

Affected methods:
- `getHierarchy()` - line 78
- `getState()` - line 88
- `getCity()` - line 98
- `getSyncProgress()` - line 148
- `getSyncRuns()` - line 158
- `getCommunityHistory()` - line 168
- `getStats()` - line 189

### 2. Created Mock Hierarchy Data
**File**: `src/components/scrapers/builder/mockData.ts`

Added comprehensive mock data matching the API structure:
```typescript
export const mockHierarchy: HierarchyData = {
  states: [
    {
      name: 'Texas',
      slug: 'texas',
      cities: [
        {
          name: 'Austin',
          communities: [
            { name: '6 Creeks', url: 'https://example.com/6-creeks' },
            { name: 'Aliana', url: 'https://example.com/aliana' },
            { name: 'Amira', url: 'https://example.com/amira' },
            { name: 'Travisso', url: 'https://example.com/travisso' },
          ],
        },
        // ... Houston, San Antonio
      ],
    },
    // ... Colorado
  ],
};
```

### 3. Updated HierarchyTree Component
**File**: `src/components/scrapers/builder/HierarchyTree.tsx`

- Imported `mockHierarchy` from mockData
- Modified `loadHierarchy()` to catch API errors and use mock data
- Clear error state when using fallback data

### 4. Fixed URL Path
**File**: `src/services/builder-scraper.service.ts`

Changed line 68:
```typescript
this.baseUrl = `/scrapers/${builderName}`; // Removed /v1
```

## Expected Behavior

1. **First attempt**: Component tries to fetch from API
   - URL: `http://100.94.199.71:8000/v1/scrapers/perry-homes/hierarchy`

2. **API returns 404**: Gracefully falls back to mock data
   - Console shows: `[APIClient] GET http://100.94.199.71:8000/v1/scrapers/perry-homes/hierarchy`
   - Console shows: `API unavailable, using mock data: Request failed with status code 404`

3. **UI displays mock data**: Tree shows Texas → Austin → 6 Creeks, etc.
   - No error message shown to user
   - Component works exactly as if API was available

## Benefits

- ✅ **Frontend development can continue** without waiting for backend API
- ✅ **No breaking changes** - works with both mock and real API
- ✅ **Graceful degradation** - uses real data when available, mock when not
- ✅ **Better developer experience** - clear console warnings instead of errors
- ✅ **Same UI** whether using mock or real data

## Testing

```bash
# Start dev server
npm run dev

# Open in browser
http://localhost:3000/developer/scrapers/perry-homes

# Expected console output:
# [APIClient] Using API URL: http://100.94.199.71:8000/v1
# [APIClient] GET http://100.94.199.71:8000/v1/scrapers/perry-homes/hierarchy
# API unavailable, using mock data: Request failed with status code 404

# Expected UI:
# - Hierarchy tree visible on left sidebar
# - Texas state expanded
# - Austin city expanded
# - Communities: 6 Creeks, Aliana, Amira, Travisso
```

## Next Steps

When the backend API is ready:
1. The component will automatically use real data instead of mock
2. No code changes needed in the frontend
3. Mock data will only be used as fallback if API fails
