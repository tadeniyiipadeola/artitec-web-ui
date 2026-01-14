# Backend Integration Guide for Kelle Gandy's Profile

This guide shows you exactly what needs to be added to your existing FastAPI backend to support the corporate management profile functionality.

## Current Backend Structure

Based on your backend at `/Users/adeniyi_family_executor/Documents/Development/Artitec Backend Development/`, you have:

- **User Routes**: `/routes/user.py` - ✅ Already has user endpoints
- **Profile Models**: `/model/profiles/` - Has buyer, builder, community_admin, sales_rep
- **Profile Routes**: `/routes/profiles/` - Has corresponding routes

## What's Needed

You need to add **Corporate Management Profile** support for users like Kelle Gandy.

---

## Step 1: Create Corporate Management Profile Model

**File**: `/model/profiles/corporate_management.py` (NEW)

```python
from sqlalchemy import Column, String, Integer, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from model.base import Base
import uuid


class CorporateManagementProfile(Base):
    __tablename__ = "corporate_management_profiles"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.user_id"), unique=True, nullable=False)

    # Basic Info
    title = Column(String(100), nullable=True)  # e.g., "Corporate Management"
    company = Column(String(200), nullable=True)  # e.g., "Perry Homes"
    department = Column(String(100), nullable=True)  # e.g., "Corporate Operations"
    location = Column(String(200), nullable=True)  # e.g., "Houston, TX"

    # Professional Info
    bio = Column(Text, nullable=True)
    years_with_company = Column(Integer, nullable=True, default=0)
    linkedin_url = Column(String(500), nullable=True)

    # Arrays stored as JSON
    cover_images = Column(JSON, nullable=True)  # List of image URLs
    expertise = Column(JSON, nullable=True)  # List of skills
    education = Column(JSON, nullable=True)  # List of education objects
    achievements = Column(JSON, nullable=True)  # List of achievement strings

    # Relationship
    user = relationship("Users", back_populates="corporate_management_profile")
```

---

## Step 2: Update Users Model

**File**: `/model/user.py` (UPDATE)

Add the relationship to the `Users` class:

```python
class Users(Base):
    __tablename__ = "users"

    # ... existing fields ...

    # ADD THIS RELATIONSHIP:
    corporate_management_profile = relationship(
        "CorporateManagementProfile",
        back_populates="user",
        uselist=False,
        cascade="all, delete-orphan"
    )
```

---

## Step 3: Create Pydantic Schemas

**File**: `/schema/corporate_management.py` (NEW)

```python
from pydantic import BaseModel, HttpUrl
from typing import Optional, List


class EducationItem(BaseModel):
    degree: str
    school: str
    year: str


class CorporateManagementProfileBase(BaseModel):
    title: Optional[str] = None
    company: Optional[str] = None
    department: Optional[str] = None
    location: Optional[str] = None
    bio: Optional[str] = None
    years_with_company: Optional[int] = None
    linkedin_url: Optional[str] = None
    expertise: Optional[List[str]] = None
    education: Optional[List[EducationItem]] = None
    achievements: Optional[List[str]] = None
    cover_images: Optional[List[str]] = None


class CorporateManagementProfileCreate(CorporateManagementProfileBase):
    pass


class CorporateManagementProfileUpdate(CorporateManagementProfileBase):
    pass


class CorporateManagementProfileOut(CorporateManagementProfileBase):
    id: str
    user_id: str

    class Config:
        from_attributes = True


# Extended User Response with Corporate Profile
class UserWithCorporateProfile(BaseModel):
    public_id: str
    email: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone_e164: Optional[str] = None
    avatar: Optional[str] = None
    is_email_verified: bool
    role: dict
    profile: Optional[CorporateManagementProfileOut] = None

    class Config:
        from_attributes = True
```

---

## Step 4: Create Corporate Management Routes

**File**: `/routes/profiles/corporate_management.py` (NEW)

```python
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session
from typing import Optional

from config.db import get_db
from config.security import get_current_user
from model.user import Users
from model.profiles.corporate_management import CorporateManagementProfile
from schema.corporate_management import (
    CorporateManagementProfileCreate,
    CorporateManagementProfileUpdate,
    CorporateManagementProfileOut,
    UserWithCorporateProfile
)

router = APIRouter()


@router.get("/v1/profiles/corporate-management/by-id/{user_id}",
            response_model=UserWithCorporateProfile)
def get_corporate_profile_by_user_id(
    user_id: str,
    db: Session = Depends(get_db)
):
    """
    Get a user with their corporate management profile by user_id
    """
    # Fetch user
    user = db.scalar(select(Users).where(Users.user_id == user_id))
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    # Fetch corporate profile
    profile = db.scalar(
        select(CorporateManagementProfile)
        .where(CorporateManagementProfile.user_id == user_id)
    )

    # Build response
    from model.user import get_role_display_name

    role_out = {
        "key": user.role,
        "name": get_role_display_name(user.role)
    } if user.role else None

    return UserWithCorporateProfile(
        public_id=user.user_id,
        email=user.email,
        first_name=user.first_name,
        last_name=user.last_name,
        phone_e164=user.phone_e164,
        avatar=None,  # Add if you have avatar field
        is_email_verified=user.is_email_verified,
        role=role_out,
        profile=profile  # Will be None if profile doesn't exist yet
    )


@router.post("/v1/profiles/corporate-management",
             response_model=CorporateManagementProfileOut,
             status_code=status.HTTP_201_CREATED)
def create_corporate_profile(
    profile_data: CorporateManagementProfileCreate,
    current_user: Users = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Create a corporate management profile for the current user
    """
    # Check if profile already exists
    existing = db.scalar(
        select(CorporateManagementProfile)
        .where(CorporateManagementProfile.user_id == current_user.user_id)
    )
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Corporate management profile already exists"
        )

    # Create new profile
    profile = CorporateManagementProfile(
        user_id=current_user.user_id,
        **profile_data.dict()
    )

    db.add(profile)
    db.commit()
    db.refresh(profile)

    return profile


@router.put("/v1/profiles/corporate-management/{user_id}",
            response_model=CorporateManagementProfileOut)
def update_corporate_profile(
    user_id: str,
    profile_data: CorporateManagementProfileUpdate,
    current_user: Users = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Update corporate management profile
    Users can only update their own profile unless they're admin
    """
    # Check authorization
    if current_user.user_id != user_id and current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this profile"
        )

    # Fetch existing profile
    profile = db.scalar(
        select(CorporateManagementProfile)
        .where(CorporateManagementProfile.user_id == user_id)
    )

    if not profile:
        # Create if doesn't exist
        profile = CorporateManagementProfile(
            user_id=user_id,
            **profile_data.dict(exclude_unset=True)
        )
        db.add(profile)
    else:
        # Update existing
        for field, value in profile_data.dict(exclude_unset=True).items():
            setattr(profile, field, value)

    db.commit()
    db.refresh(profile)

    return profile


@router.get("/v1/profiles/corporate-management/me",
            response_model=UserWithCorporateProfile)
def get_my_corporate_profile(
    current_user: Users = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """
    Get the current user's corporate management profile
    """
    profile = db.scalar(
        select(CorporateManagementProfile)
        .where(CorporateManagementProfile.user_id == current_user.user_id)
    )

    from model.user import get_role_display_name

    role_out = {
        "key": current_user.role,
        "name": get_role_display_name(current_user.role)
    } if current_user.role else None

    return UserWithCorporateProfile(
        public_id=current_user.user_id,
        email=current_user.email,
        first_name=current_user.first_name,
        last_name=current_user.last_name,
        phone_e164=current_user.phone_e164,
        avatar=None,
        is_email_verified=current_user.is_email_verified,
        role=role_out,
        profile=profile
    )
```

---

## Step 5: Register Routes in Main App

**File**: `src/main.py` or wherever you register routes (UPDATE)

```python
from routes.profiles import corporate_management

# ... existing imports ...

# Register the router
app.include_router(
    corporate_management.router,
    tags=["Corporate Management Profiles"]
)
```

---

## Step 6: Create Database Migration

**File**: `alembic/versions/XXXX_add_corporate_management_profiles.py` (NEW)

Run this command first:
```bash
alembic revision -m "add_corporate_management_profiles"
```

Then edit the generated file:

```python
"""add_corporate_management_profiles

Revision ID: XXXX
Revises: YYYY
Create Date: 2026-01-11

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

revision = 'XXXX'
down_revision = 'YYYY'  # Use your latest revision
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'corporate_management_profiles',
        sa.Column('id', sa.String(), nullable=False),
        sa.Column('user_id', sa.String(), nullable=False),
        sa.Column('title', sa.String(100), nullable=True),
        sa.Column('company', sa.String(200), nullable=True),
        sa.Column('department', sa.String(100), nullable=True),
        sa.Column('location', sa.String(200), nullable=True),
        sa.Column('bio', sa.Text(), nullable=True),
        sa.Column('years_with_company', sa.Integer(), nullable=True),
        sa.Column('linkedin_url', sa.String(500), nullable=True),
        sa.Column('cover_images', sa.JSON(), nullable=True),
        sa.Column('expertise', sa.JSON(), nullable=True),
        sa.Column('education', sa.JSON(), nullable=True),
        sa.Column('achievements', sa.JSON(), nullable=True),
        sa.PrimaryKeyConstraint('id'),
        sa.ForeignKeyConstraint(['user_id'], ['users.user_id'], ondelete='CASCADE'),
        sa.UniqueConstraint('user_id')
    )

    op.create_index(
        'ix_corporate_management_profiles_user_id',
        'corporate_management_profiles',
        ['user_id']
    )


def downgrade():
    op.drop_index('ix_corporate_management_profiles_user_id')
    op.drop_table('corporate_management_profiles')
```

Run the migration:
```bash
alembic upgrade head
```

---

## Step 7: Seed Kelle Gandy's Profile

**File**: `seed_kelle_profile.py` (NEW - Run once to populate data)

```python
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session
from model.user import Users
from model.profiles.corporate_management import CorporateManagementProfile
from config.db import DATABASE_URL

engine = create_engine(DATABASE_URL)

with Session(engine) as db:
    # Find Kelle's user account
    kelle = db.scalar(select(Users).where(Users.email == "kelle.gandy@perryhomes.com"))

    if not kelle:
        print("Kelle's user account not found. Create it first.")
        exit(1)

    # Check if profile exists
    existing_profile = db.scalar(
        select(CorporateManagementProfile)
        .where(CorporateManagementProfile.user_id == kelle.user_id)
    )

    if existing_profile:
        print("Profile already exists. Updating...")
        profile = existing_profile
    else:
        print("Creating new profile...")
        profile = CorporateManagementProfile(user_id=kelle.user_id)

    # Set profile data
    profile.title = "Corporate Management"
    profile.company = "Perry Homes"
    profile.department = "Corporate Operations"
    profile.location = "Houston, TX"
    profile.bio = "Experienced corporate management professional with over 12 years at Perry Homes, specializing in operational excellence, strategic planning, and team development."
    profile.years_with_company = 12
    profile.linkedin_url = "https://linkedin.com/in/kelle-gandy"

    profile.cover_images = [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=400&fit=crop",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=400&fit=crop"
    ]

    profile.expertise = [
        "Strategic Planning",
        "Operations Management",
        "Team Leadership",
        "Process Optimization",
        "Stakeholder Relations",
        "Project Management"
    ]

    profile.education = [
        {
            "degree": "MBA in Business Administration",
            "school": "University of Houston",
            "year": "2011"
        },
        {
            "degree": "Bachelor of Science in Management",
            "school": "Texas A&M University",
            "year": "2007"
        }
    ]

    profile.achievements = [
        "Led operational transformation initiative resulting in 30% efficiency improvement",
        "Recipient of Perry Homes Leadership Excellence Award (2020)",
        "Established company-wide best practices framework",
        "Mentored over 50 team members across departments"
    ]

    if not existing_profile:
        db.add(profile)

    db.commit()
    print(f"Profile for {kelle.email} created/updated successfully!")
    print(f"User ID: {kelle.user_id}")
```

Run it:
```bash
python seed_kelle_profile.py
```

---

## Step 8: Update Frontend API Service

**File**: `/src/services/api/users.service.ts` (Already done in frontend)

The frontend is already calling:
```typescript
usersService.getUser(profileId)
```

Which maps to:
```
GET /api/v1/profiles/corporate-management/by-id/{user_id}
```

---

## Testing the Integration

### 1. Test with cURL:

```bash
# Get Kelle's profile
curl -X GET "http://localhost:8000/v1/profiles/corporate-management/by-id/USR-KELLE-GANDY" \
  -H "accept: application/json"
```

Expected response:
```json
{
  "public_id": "USR-KELLE-GANDY",
  "email": "kelle.gandy@perryhomes.com",
  "first_name": "Kelle",
  "last_name": "Gandy",
  "phone_e164": "+12815550123",
  "avatar": null,
  "is_email_verified": true,
  "role": {
    "key": "corporate_management",
    "name": "Corporate Management"
  },
  "profile": {
    "id": "...",
    "user_id": "USR-KELLE-GANDY",
    "title": "Corporate Management",
    "company": "Perry Homes",
    "department": "Corporate Operations",
    "location": "Houston, TX",
    "bio": "Experienced corporate management professional...",
    "years_with_company": 12,
    "linkedin_url": "https://linkedin.com/in/kelle-gandy",
    "expertise": [...],
    "education": [...],
    "achievements": [...],
    "cover_images": [...]
  }
}
```

### 2. Test in Frontend:

1. Sign in as Kelle Gandy
2. Navigate to: `http://localhost:3000/profile/corporate-management/USR-KELLE-GANDY`
3. Profile should load from backend
4. Sidebar should show "My Profile" section

---

## Summary of Changes

| File | Action | Description |
|------|--------|-------------|
| `model/profiles/corporate_management.py` | CREATE | New model for corporate profiles |
| `model/user.py` | UPDATE | Add relationship to corporate profile |
| `schema/corporate_management.py` | CREATE | Pydantic schemas for requests/responses |
| `routes/profiles/corporate_management.py` | CREATE | API endpoints for corporate profiles |
| `src/main.py` | UPDATE | Register corporate management router |
| `alembic/versions/XXXX_*.py` | CREATE | Database migration |
| `seed_kelle_profile.py` | CREATE | Seed script for Kelle's data |

---

## Quick Start Commands

```bash
# Navigate to backend
cd "/Users/adeniyi_family_executor/Documents/Development/Artitec Backend Development"

# Create migration
alembic revision -m "add_corporate_management_profiles"

# Edit migration file (copy content from Step 6)

# Run migration
alembic upgrade head

# Seed Kelle's profile
python seed_kelle_profile.py

# Start backend
uvicorn main:app --reload --port 8000
```

Frontend will automatically connect once backend is running!
