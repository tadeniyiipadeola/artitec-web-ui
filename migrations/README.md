# Corporate Management Profile - Database Setup Guide

## Overview
This guide will help you set up the database tables for Corporate Management profiles and wire everything up to your application.

---

## Step 1: Run the Database Migration

### Option A: Using MySQL Command Line from Your NAS

```bash
# SSH into your NAS
ssh Admin@100.94.199.71

# Run the migration script
mysql -u Developer -p'Password1!' your_database_name < /path/to/001_create_corporate_management_tables.sql
```

### Option B: Using MySQL Workbench or phpMyAdmin

1. Connect to `100.94.199.71` as user `Developer`
2. Select your database
3. Open `001_create_corporate_management_tables.sql`
4. Execute the entire script

### Option C: Manual Execution

Copy and paste the SQL from `001_create_corporate_management_tables.sql` into your MySQL client and execute.

---

## Step 2: Verify Tables Were Created

```sql
-- Check that all tables exist
SHOW TABLES LIKE '%corporate%';
SHOW TABLES LIKE '%profile%';

-- You should see:
-- - corporate_profiles
-- - profile_expertise
-- - profile_education
-- - profile_achievements

-- View table structure
DESCRIBE corporate_profiles;
DESCRIBE profile_expertise;
DESCRIBE profile_education;
DESCRIBE profile_achievements;
```

---

## Step 3: Backend API Endpoints (To Be Created)

Your backend API at `http://100.94.199.71:8000/v1` needs these endpoints:

### GET Endpoints
```
GET  /users/:userId?include=corporate_profile
GET  /users/corporate-management?page=1&page_size=50&company=Perry%20Homes
GET  /users/search?role=corporate_management&q=search_query
GET  /users/corporate-management/companies
GET  /users/corporate-management/departments?company=Perry%20Homes
GET  /users/corporate-management/locations
```

### PUT/POST Endpoints
```
POST /users/:userId/corporate-profile
PUT  /users/:userId/corporate-profile
PUT  /users/:userId/corporate-profile/expertise
PUT  /users/:userId/corporate-profile/education
PUT  /users/:userId/corporate-profile/achievements
```

### DELETE Endpoints
```
DELETE /users/:userId/corporate-profile
```

---

## Step 4: Database Schema Details

### Tables Created:

#### 1. corporate_profiles
- Main profile information
- Links to users table via `user_id`
- Contains: title, company, department, bio, cover_images, linkedin_url

#### 2. profile_expertise
- Skills/expertise list
- Multiple records per profile
- Sortable via `display_order`

#### 3. profile_education
- Education history
- Multiple degrees per profile
- Sortable via `display_order`

#### 4. profile_achievements
- Career achievements
- Multiple achievements per profile
- Sortable via `display_order`

### Foreign Key Relationships:
- All sub-tables CASCADE DELETE when corporate_profile is deleted
- corporate_profiles has UNIQUE constraint on user_id (one profile per user)

---

## Step 5: Testing with Sample Data

Uncomment the sample data section in the migration script to insert test data:

1. Replace `'your-existing-user-id-here'` with an actual user ID from your users table
2. Run the INSERT statements
3. Verify data: `SELECT * FROM corporate_profiles WHERE user_id = 'your-user-id';`

---

## Step 6: Frontend Integration

The frontend is already set up! The Corporate Management profile page will automatically use the API service once the backend endpoints are implemented.

### Files Updated:
- ✅ `src/types/user.ts` - Added 'corporate_management' role
- ✅ `src/types/corporate-profile.ts` - All TypeScript types
- ✅ `src/services/api/corporate-profile.service.ts` - API service methods
- ✅ `src/app/(all_pages)/profile/corporate-management/[id]/page.tsx` - Profile page with edit/view modes

---

## Step 7: Backend Implementation Checklist

Your backend needs to implement:

- [ ] Corporate profile CRUD operations
- [ ] Expertise/Education/Achievements CRUD operations
- [ ] User search/filtering by company, department, location
- [ ] Aggregation endpoints (companies list, departments list, locations)
- [ ] Authorization (users can only edit their own profiles)
- [ ] Data validation

### Example Backend Response Format:

```json
{
  "success": true,
  "data": {
    "id": "user-uuid",
    "public_id": "USR-123",
    "first_name": "John",
    "last_name": "Doe",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "role": "corporate_management",
    "avatar": "https://...",
    "location": "Houston, TX",
    "corporate_profile": {
      "id": "profile-uuid",
      "user_id": "user-uuid",
      "title": "Senior Vice President",
      "company": "Perry Homes",
      "department": "Corporate Operations",
      "years_with_company": 12,
      "bio": "Experienced professional...",
      "cover_images": ["https://..."],
      "linkedin_url": "https://linkedin.com/in/...",
      "expertise": [
        {
          "id": "exp-1",
          "skill": "Strategic Planning",
          "display_order": 0
        }
      ],
      "education": [
        {
          "id": "edu-1",
          "degree": "MBA",
          "school": "University of Houston",
          "year": "2011",
          "display_order": 0
        }
      ],
      "achievements": [
        {
          "id": "ach-1",
          "achievement": "Led transformation initiative...",
          "display_order": 0
        }
      ],
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-01T00:00:00Z"
    }
  }
}
```

---

## Database Connection Info

- **Host:** 100.94.199.71
- **User:** Developer
- **Password:** Password1!
- **Database:** (your database name)

---

## Need Help?

### Common Issues:

**Tables already exist:** The script uses `CREATE TABLE IF NOT EXISTS` so it's safe to run multiple times.

**Foreign key constraint fails:** Make sure the users table exists and has the user_id you're referencing.

**UUID() function not found:** Make sure you're using MySQL 8.0+. For older versions, replace `UUID()` with your UUID generation method.

---

## Next Steps

1. ✅ Run the migration script
2. ✅ Verify tables exist
3. ⏳ Implement backend API endpoints
4. ⏳ Test with sample data
5. ⏳ Connect frontend to backend
6. ⏳ Test edit/view modes
7. ⏳ Deploy to production

---

## Architecture

```
┌─────────────────┐
│   Frontend      │
│   (Next.js)     │
│                 │
│  Corporate      │
│  Profile Page   │
└────────┬────────┘
         │
         │ HTTP Requests
         │
┌────────▼────────┐
│   Backend API   │
│   (Port 8000)   │
│                 │
│  - GET /users/  │
│  - PUT /users/  │
│  - POST /users/ │
└────────┬────────┘
         │
         │ SQL Queries
         │
┌────────▼────────┐
│   MySQL DB      │
│ (100.94.199.71) │
│                 │
│  - users        │
│  - corporate_   │
│    profiles     │
│  - profile_*    │
└─────────────────┘
```
