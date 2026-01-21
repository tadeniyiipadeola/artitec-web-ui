# Artitec Database Structure

## Overview
Database: **appdb** (MySQL/MariaDB)
Host: 100.94.199.71:3306
User: Dev
Connection: `mysql+pymysql://Dev:Password1!@localhost:3306/appdb`

---

## ✅ EXISTING TABLES (Currently in Database)

### Core User Management
```
users
├─ id (BIGINT, primary key)
├─ user_id (String(50), unique - public ID like USR-XXX)
├─ email (String, unique)
├─ first_name, last_name
├─ phone_e164
├─ role (String: buyer, builder, community, community_admin, salesrep, admin)
├─ onboarding_completed (Boolean)
├─ is_email_verified (Boolean)
├─ plan_tier (Enum: free, pro, enterprise)
├─ status (Enum: active, suspended, deleted)
└─ created_at, updated_at

user_credentials
├─ user_id (FK → users.id)
├─ password_hash
└─ password_algo

sessions
├─ user_id (FK → users.id)
├─ refresh_token
├─ user_agent, ip_addr
├─ created_at, expires_at
└─ revoked_at

email_verifications
password_reset_tokens
roles (reference table for role metadata)
```

### Builder Profiles
```
builder_profiles
├─ id (BIGINT, primary key)
├─ builder_id (String(50), unique - public ID like B-XXX)
├─ user_id (FK → users.user_id, unique)
├─ name, website, email, phone
├─ about, bio, title
├─ specialties (JSON array)
├─ rating, review_count
├─ communities_served (JSON)
├─ headquarters_address, sales_office_address
├─ city, state, postal_code
├─ founded_year, employee_count
├─ service_areas (JSON)
├─ price_range_min, price_range_max
├─ socials (JSON)
├─ is_active, business_status
└─ created_at, updated_at, last_data_sync

builder_awards
├─ id
├─ builder_id (FK → builder_profiles.id)
├─ award_name, year, organization
└─ description

builder_home_plans
├─ builder_id (FK)
├─ plan_name, bedrooms, bathrooms
├─ sqft_min, sqft_max
└─ price_range, images (JSON)

builder_credentials
├─ builder_id (FK)
├─ credential_type (license, certification, insurance)
├─ credential_number
├─ issued_by, issued_date, expiry_date
└─ is_verified

builder_portfolio (M:M → properties)
builder_communities (M:M → communities)
```

### Buyer Profiles
```
buyer_profiles
├─ id (BIGINT, primary key)
├─ user_id (FK → users.user_id, unique)
├─ budget_min, budget_max
├─ preferred_locations (JSON)
├─ bedrooms_min, bathrooms_min, bathrooms_max
├─ sqft_min, sqft_max
├─ move_in_timeline
├─ financing_status
├─ property_preferences (JSON)
└─ created_at, updated_at

buyer_saved_searches
buyer_favorites
buyer_tours
buyer_documents
```

### Sales Rep Profiles
```
sales_rep_profiles
├─ id (BIGINT, primary key)
├─ sales_rep_id (String(50), unique)
├─ user_id (FK → users.user_id, unique)
├─ builder_id (FK → builder_profiles.id)
├─ first_name, last_name, email, phone
├─ bio, title
├─ specialization, years_experience
├─ territory
├─ commission_rate
├─ sales_quota
├─ profile_image_url
└─ created_at, updated_at
```

### Community Profiles
```
communities
├─ id (BIGINT, primary key)
├─ community_id (String(50), unique)
├─ name, description
├─ address, city, state, postal_code
├─ county, coordinates
├─ total_homes, available_homes
├─ price_range_min, price_range_max
├─ hoa_fees, amenities (JSON)
├─ cover_images (JSON)
└─ created_at, updated_at

community_amenities
community_phases
community_events
community_awards
community_topics (forums/discussions)
community_builder_cards (featured builders)
```

### Community Admin Profiles
```
community_admin_profiles
├─ id
├─ user_id (FK → users.user_id, unique)
├─ community_id (FK → communities.id)
├─ bio, title
├─ contact_email, contact_phone
├─ permissions (JSON)
└─ created_at, updated_at

community_admins (M:M association)
```

### Properties
```
properties
├─ id (BIGINT, primary key)
├─ property_id (String(50), unique)
├─ community_id (FK → communities.id)
├─ builder_id (FK → builder_profiles.id)
├─ name, address, city, state, postal_code
├─ property_type, status
├─ price, bedrooms, bathrooms
├─ sqft, lot_size
├─ year_built, features (JSON)
├─ images (JSON)
└─ created_at, updated_at
```

### Media & Assets
```
media_uploads
├─ id
├─ entity_type (user, builder, property, community, etc.)
├─ entity_id
├─ file_key, file_url
├─ media_type (image, video, document)
├─ storage_type (minio, s3, etc.)
└─ created_at
```

### Social Features
```
posts (social feed)
comments
likes
follows/followers
team_members
```

### Admin & Enterprise
```
audit_logs
collection_jobs (data scraping/collection tracking)
invitations (user invitations)
```

---

## ❌ MISSING TABLES (Need to Add for Corporate Management)

### Corporate Management Profiles ⚠️ NOT YET CREATED

You need to add these tables:

```sql
corporate_profiles
├─ id (CHAR(36), primary key, UUID)
├─ user_id (FK → users.user_id, unique)
├─ title (e.g., "VP of Operations")
├─ company (e.g., "Perry Homes")
├─ department (e.g., "Corporate Operations")
├─ years_with_company
├─ bio (TEXT)
├─ cover_images (JSON array of URLs)
├─ linkedin_url
└─ created_at, updated_at

profile_expertise
├─ id (CHAR(36), UUID)
├─ corporate_profile_id (FK → corporate_profiles.id)
├─ skill (e.g., "Strategic Planning")
├─ display_order
└─ created_at

profile_education
├─ id (CHAR(36), UUID)
├─ corporate_profile_id (FK)
├─ degree, school, year
├─ display_order
└─ created_at, updated_at

profile_achievements
├─ id (CHAR(36), UUID)
├─ corporate_profile_id (FK)
├─ achievement (TEXT)
├─ display_order
└─ created_at
```

---

## 📊 Role Distribution

### Existing Roles (in users.role column):
- ✅ `buyer` → buyer_profiles table exists
- ✅ `builder` → builder_profiles table exists
- ✅ `community` → communities table exists
- ✅ `community_admin` → community_admin_profiles table exists
- ✅ `salesrep` → sales_rep_profiles table exists
- ❌ `corporate_management` → **NO TABLE YET!** (needs corporate_profiles)
- ✅ `admin` → admin functions (no profile table needed)

---

## 🎯 Next Steps

### 1. Add Corporate Management Role to Users Table
The `users` table already supports any string role, so `corporate_management` will work.
Just need to update the validation:

```python
# In model/user.py
def validate_role(role: str) -> bool:
    valid_roles = {
        "buyer", "builder", "community",
        "community_admin", "salesrep",
        "corporate_management",  # ← ADD THIS
        "admin"
    }
    return role in valid_roles
```

### 2. Create Corporate Profile Tables
Run the migration script:
`migrations/001_create_corporate_management_tables.sql`

### 3. Create Backend Model
Add `/app/model/profiles/corporate_management.py` (similar to builder.py structure)

### 4. Create Backend Routes
Add `/app/routes/corporate_profile.py` with CRUD endpoints

### 5. Update Frontend Types
Already done! ✅
- `src/types/user.ts` - Added 'corporate_management' role
- `src/types/corporate-profile.ts` - All types created
- `src/services/api/corporate-profile.service.ts` - API service ready

---

## 📋 Database Naming Patterns

### Public IDs (user-facing)
- Users: `USR-{timestamp}-{random}`
- Builders: `B_329_{random}` or `BLD-{timestamp}-{random}`
- Communities: `CMY-{random}`
- Properties: `PROP-{random}`
- Sales Reps: `REP-{random}`
- Corporate (proposed): `CORP-{timestamp}-{random}` or `CM-{random}`

### Table Naming
- Profile tables: `{role}_profiles` (e.g., `builder_profiles`, `corporate_profiles`)
- Child tables: `{parent}_{collection}` (e.g., `builder_awards`, `profile_expertise`)
- Association tables: `{entity1}_{entity2}` (e.g., `builder_communities`)

### Column Naming
- Foreign keys: `{table}_id` (e.g., `user_id`, `builder_id`)
- Public IDs: `{entity}_id` (e.g., `builder_id`, `property_id`)
- Internal IDs: `id` (BIGINT auto-increment)
- JSON arrays: Plural names (e.g., `specialties`, `communities_served`)
- Timestamps: `created_at`, `updated_at`, `{action}_at`

---

## 🔐 Database Credentials

**WARNING: These credentials don't seem to work for direct MySQL access from outside the container.**

- Host: 100.94.199.71:3306
- Username: Developer (or Dev?)
- Password: Password1!
- Database: appdb

**Recommended Access Method:**
- Query via backend API: http://100.94.199.71:8000/v1/
- Swagger docs: http://100.94.199.71:8000/docs
- Or SSH into NAS and use `/usr/local/mariadb10/bin/mysql`

---

## 📖 Summary

**You have a well-structured database with:**
- ✅ 5 role types fully implemented (Builder, Buyer, Sales Rep, Community, Community Admin)
- ❌ 1 role type MISSING (Corporate Management) ← **THIS IS WHAT WE NEED TO ADD!**
- ✅ Clean separation of profiles by role type
- ✅ Proper relationships and cascading deletes
- ✅ JSON columns for flexible data
- ✅ Comprehensive media management
- ✅ Social features and audit trails

**To complete Corporate Management support:**
1. Run the SQL migration (create tables)
2. Add Python model (`/app/model/profiles/corporate_management.py`)
3. Add backend routes (`/app/routes/corporate_profile.py`)
4. Frontend is already done! ✅
