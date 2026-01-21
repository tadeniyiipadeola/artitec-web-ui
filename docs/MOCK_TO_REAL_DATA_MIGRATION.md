# Migration Guide: Mock Data to Real Database Data

This guide explains how to transition from mock data to real API/database data for profile pages.

## Overview

Currently, profile pages use mock data defined directly in the component files. To switch to real data from your database, you'll use the existing API services with TanStack Query for data fetching.

---

## Architecture

### Current Setup (Mock Data)
```typescript
// Mock data defined in component
const mockData = {
  'USR-ID': {
    id: 'USR-ID',
    name: 'John Doe',
    // ... more fields
  }
};

// Direct access
const profile = mockData[profileId];
```

### Target Setup (Real Data)
```typescript
// API service call with TanStack Query
const { data: profile, isLoading, error } = useQuery({
  queryKey: ['user', profileId],
  queryFn: () => usersService.getUser(profileId),
});
```

---

## Step-by-Step Migration Process

### Step 1: Understand Your API Endpoints

Your app already has API services set up at `/src/services/api/`:

**Available Services:**
- `usersService` - User data
- `buildersService` - Builder profile data
- `communitiesService` - Community data
- `propertiesService` - Property listings

**Example API Calls:**
```typescript
// Get user by ID
usersService.getUser(userId)

// Get builder by ID
buildersService.getBuilder(builderId)

// Get builder properties
buildersService.getBuilderProperties(builderId)
```

---

### Step 2: Update Corporate Management Profile (Example)

**Current File:** `/src/app/(all_pages)/profile/corporate-management/[id]/page.tsx`

#### Before (Mock Data):
```typescript
'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

// Mock data defined in file
const corporateManagementData = {
  'USR-KELLE-GANDY': {
    id: 'USR-KELLE-GANDY',
    name: 'Kelle Gandy',
    title: 'Corporate Management',
    // ... more fields
  }
};

export default function CorporateManagementProfilePage() {
  const params = useParams();
  const profileId = params.id as string;

  // Direct mock data access
  const profile = corporateManagementData[profileId];

  if (!profile) {
    return <div>Profile Not Found</div>;
  }

  return (
    <div>
      {/* Render profile */}
    </div>
  );
}
```

#### After (Real API Data):
```typescript
'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { usersService } from '@/services/api/users.service';

export default function CorporateManagementProfilePage() {
  const params = useParams();
  const profileId = params.id as string;

  // Fetch real data from API
  const {
    data: profile,
    isLoading,
    error
  } = useQuery({
    queryKey: ['user', profileId],
    queryFn: () => usersService.getUser(profileId),
  });

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Profile</h1>
          <p className="text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  // Not found state
  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Profile Not Found</h1>
          <p className="text-gray-600">The requested profile could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Render profile using real data */}
      <h1>{profile.name}</h1>
      <p>{profile.email}</p>
      {/* ... */}
    </div>
  );
}
```

---

### Step 3: Handle Data Transformations

Your API might return data in a different format than your mock data. You'll need to transform it:

```typescript
// API returns snake_case, component expects camelCase
const transformUserData = (apiUser: APIUserResponse) => ({
  id: apiUser.public_id,
  name: `${apiUser.first_name} ${apiUser.last_name}`,
  email: apiUser.email,
  phone: apiUser.phone_e164,
  role: apiUser.role.key,
  isVerified: apiUser.is_email_verified,
  // ... map other fields
});

// Use in query
const { data: rawUser } = useQuery({
  queryKey: ['user', profileId],
  queryFn: () => usersService.getUser(profileId),
});

const profile = rawUser ? transformUserData(rawUser) : null;
```

---

### Step 4: Update Builder Profile Page

**File:** `/src/app/(all_pages)/profile/builder/[id]/page.tsx`

The builder profile page already uses real API data! Check the implementation:

```typescript
// Already implemented in the builder profile
const { data: builder, isLoading: builderLoading } = useQuery({
  queryKey: ['builder', builderId],
  queryFn: () => buildersService.getBuilder(builderId),
});
```

You can use this as a reference for other profile pages.

---

### Step 5: Add Data Mutations (Create/Update)

For pages that allow editing, use TanStack Query mutations:

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';

function ProfileEditForm() {
  const queryClient = useQueryClient();

  // Update profile mutation
  const updateProfile = useMutation({
    mutationFn: (data: ProfileUpdateData) =>
      usersService.updateUser(userId, data),
    onSuccess: () => {
      // Invalidate and refetch profile data
      queryClient.invalidateQueries({ queryKey: ['user', userId] });
    },
  });

  const handleSubmit = (data: ProfileUpdateData) => {
    updateProfile.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button
        type="submit"
        disabled={updateProfile.isPending}
      >
        {updateProfile.isPending ? 'Saving...' : 'Save Changes'}
      </button>

      {updateProfile.isError && (
        <p className="text-red-600">
          Error: {updateProfile.error.message}
        </p>
      )}
    </form>
  );
}
```

---

## Database Schema Requirements

Ensure your database has the necessary fields for each profile type:

### Corporate Management Profile Fields
```sql
-- Users table (for corporate management)
CREATE TABLE users (
  id UUID PRIMARY KEY,
  public_id VARCHAR(50) UNIQUE,
  email VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone_e164 VARCHAR(20),
  role VARCHAR(50),
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Corporate management profile extension
CREATE TABLE corporate_profiles (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  title VARCHAR(100),
  department VARCHAR(100),
  company VARCHAR(100),
  bio TEXT,
  years_with_company INTEGER,
  linkedin_url TEXT,
  -- Additional fields
);

-- Expertise/Skills
CREATE TABLE user_expertise (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  skill_name VARCHAR(100)
);

-- Education
CREATE TABLE user_education (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  degree VARCHAR(200),
  school VARCHAR(200),
  graduation_year VARCHAR(10)
);

-- Achievements
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  achievement_text TEXT,
  date_achieved DATE
);
```

### Builder Profile Fields
```sql
-- Builder profiles (already exists)
CREATE TABLE builder_profiles (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  company_name VARCHAR(200) NOT NULL,
  display_name VARCHAR(200),
  bio TEXT,
  logo_url TEXT,
  website VARCHAR(255),
  phone_number VARCHAR(20),
  email VARCHAR(255),
  location VARCHAR(200),
  years_in_business INTEGER,
  rating DECIMAL(3,2),
  -- Additional fields
);
```

---

## Backend API Endpoints Needed

Ensure your backend has these endpoints:

### User/Corporate Management Endpoints
```
GET    /api/users/:id                  - Get user by ID
PUT    /api/users/:id                  - Update user
GET    /api/users/:id/profile          - Get extended profile
PUT    /api/users/:id/profile          - Update extended profile
GET    /api/users/:id/expertise        - Get user expertise
POST   /api/users/:id/expertise        - Add expertise
GET    /api/users/:id/education        - Get education history
POST   /api/users/:id/education        - Add education
GET    /api/users/:id/achievements     - Get achievements
POST   /api/users/:id/achievements     - Add achievement
```

### Builder Endpoints (Already Implemented)
```
GET    /api/builders/:id               - Get builder profile
PUT    /api/builders/:id               - Update builder
GET    /api/builders/:id/properties    - Get builder properties
GET    /api/builders/:id/communities   - Get builder communities
```

---

## Environment Variables

Add your API base URL to `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://your-api.com/api
# or for local development
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Update the API client configuration:

```typescript
// /src/services/api/client.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
```

---

## Testing Strategy

### 1. Test with Mock Data First
Keep mock data as a fallback during development:

```typescript
const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true';

const { data: profile } = useQuery({
  queryKey: ['user', profileId],
  queryFn: async () => {
    if (USE_MOCK_DATA) {
      // Return mock data
      return mockData[profileId];
    }
    // Fetch from real API
    return usersService.getUser(profileId);
  },
});
```

### 2. Test Each State
- **Loading**: Verify loading spinner appears
- **Success**: Check data renders correctly
- **Error**: Ensure error messages display
- **Not Found**: Confirm 404 handling works

### 3. Test Mutations
- **Create**: New records save correctly
- **Update**: Changes persist to database
- **Delete**: Records removed properly
- **Validation**: Error messages show for invalid data

---

## Migration Checklist

### For Each Profile Page:

- [ ] Import necessary API services
- [ ] Import `useQuery` from TanStack Query
- [ ] Replace mock data object with `useQuery` hook
- [ ] Add loading state UI
- [ ] Add error state UI
- [ ] Add not found state UI
- [ ] Transform API data if needed (snake_case to camelCase)
- [ ] Update TypeScript types to match API response
- [ ] Test all states (loading, success, error, not found)
- [ ] Add mutations for edit functionality (if applicable)
- [ ] Update sidebar navigation with real data
- [ ] Test image uploads (if applicable)
- [ ] Remove or comment out mock data

### Backend Preparation:

- [ ] Create database tables/models
- [ ] Implement API endpoints
- [ ] Add authentication/authorization
- [ ] Add input validation
- [ ] Add error handling
- [ ] Test endpoints with Postman/Insomnia
- [ ] Add API documentation
- [ ] Deploy to staging environment

---

## Example: Complete Migration for Corporate Management

Here's the complete updated file:

```typescript
'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { usersService } from '@/services/api/users.service';
import Image from 'next/image';
import UserProfileSideNav from '@/components/UserProfileSideNav';
import { TabLink } from '@/components/profile';
import {
  MapPin, Briefcase, Mail, Phone, Calendar, Award,
  Building2, LinkedinIcon, Share2, MessageCircle, CheckCircle
} from 'lucide-react';

// Type definitions
interface CorporateProfile {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  department: string;
  yearsWithCompany: number;
  bio: string;
  avatar: string;
  coverImages: string[];
  expertise: string[];
  education: Array<{
    degree: string;
    school: string;
    year: string;
  }>;
  achievements: string[];
  linkedin?: string;
  joinedDate: string;
  isVerified: boolean;
}

// Transform API data to component format
const transformProfileData = (apiData: any): CorporateProfile => ({
  id: apiData.public_id,
  name: `${apiData.first_name} ${apiData.last_name}`,
  title: apiData.profile?.title || 'Corporate Management',
  company: apiData.profile?.company || '',
  email: apiData.email,
  phone: apiData.phone_e164 || '',
  location: apiData.profile?.location || '',
  department: apiData.profile?.department || '',
  yearsWithCompany: apiData.profile?.years_with_company || 0,
  bio: apiData.profile?.bio || '',
  avatar: apiData.avatar || '/default-avatar.png',
  coverImages: apiData.profile?.cover_images || [],
  expertise: apiData.profile?.expertise || [],
  education: apiData.profile?.education || [],
  achievements: apiData.profile?.achievements || [],
  linkedin: apiData.profile?.linkedin_url,
  joinedDate: new Date(apiData.created_at).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  }),
  isVerified: apiData.is_email_verified || false,
});

export default function CorporateManagementProfilePage() {
  const params = useParams();
  const profileId = params.id as string;
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('about');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Fetch profile data
  const {
    data: rawProfile,
    isLoading,
    error
  } = useQuery({
    queryKey: ['corporate-profile', profileId],
    queryFn: () => usersService.getUser(profileId),
  });

  // Transform data
  const profile = rawProfile ? transformProfileData(rawProfile) : null;

  // Auto-rotate cover images
  useState(() => {
    if (profile?.coverImages && profile.coverImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) =>
          prev === profile.coverImages.length - 1 ? 0 : prev + 1
        );
      }, 5000);
      return () => clearInterval(interval);
    }
  });

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Profile</h1>
          <p className="text-gray-600">Unable to load profile data. Please try again later.</p>
        </div>
      </div>
    );
  }

  // Not found state
  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Profile Not Found</h1>
          <p className="text-gray-600">The requested profile could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <UserProfileSideNav
        user={{
          id: profile.id,
          name: profile.name,
          email: profile.email,
          avatar: profile.avatar,
          role: 'corporate_management',
        }}
        currentProfile={{
          id: profile.id,
          name: profile.name,
          title: profile.title,
          avatar: profile.avatar,
          email: profile.email,
        }}
        profileActive={true}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-gray-50">
        <main className="flex-1 flex flex-col h-full overflow-hidden bg-white relative">
          <div className="flex-1 overflow-y-auto">
            {/* Rest of the profile UI */}
            {/* ... existing JSX ... */}
          </div>
        </main>
      </div>
    </div>
  );
}
```

---

## Common Issues & Solutions

### Issue 1: CORS Errors
**Problem:** API requests blocked by CORS policy

**Solution:** Configure your backend to allow requests from your frontend domain:
```javascript
// Express.js example
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### Issue 2: Authentication Token Not Sent
**Problem:** API returns 401 Unauthorized

**Solution:** Ensure tokens are included in requests:
```typescript
// /src/services/api/client.ts
const apiClient = {
  get: async <T>(url: string): Promise<T> => {
    const token = localStorage.getItem('access_token');
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    return response.json();
  },
};
```

### Issue 3: Data Format Mismatch
**Problem:** Component expects different field names than API provides

**Solution:** Create transformation functions (shown above)

### Issue 4: Stale Data After Update
**Problem:** UI doesn't reflect changes after update

**Solution:** Invalidate queries after mutations:
```typescript
queryClient.invalidateQueries({ queryKey: ['user', userId] });
```

---

## Next Steps

1. **Start with one profile page** (e.g., Corporate Management)
2. **Coordinate with backend team** to ensure endpoints are ready
3. **Test thoroughly** in development environment
4. **Migrate other profile types** using the same pattern
5. **Remove mock data** once real data is stable
6. **Deploy to staging** for QA testing
7. **Monitor production** for any data issues

---

## Additional Resources

- TanStack Query Docs: https://tanstack.com/query/latest
- Next.js Data Fetching: https://nextjs.org/docs/app/building-your-application/data-fetching
- API Client Pattern: See `/src/services/api/client.ts`
- Type Definitions: See `/src/types/api.ts`

---

**Need Help?** Check existing implementations in:
- Builder Profile: `/src/app/(all_pages)/profile/builder/[id]/page.tsx`
- Corporate Builder Lots: `/src/app/(all_pages)/profile/builder/corporate/[id]/page.tsx`
