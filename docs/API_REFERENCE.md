# Artitec API Reference

## Base URLs

- **Local Development**: `http://localhost:8000`
- **Production**: `http://100.94.199.71:8000`
- **API Prefix**: `/v1`

## Authentication

All authenticated endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <access_token>
```

---

## Authentication Endpoints

### POST /v1/auth/register
Register a new user account.

**Request Body**:
```json
{
  "email": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string",
  "role": "buyer" | "builder" | "community" | "community_admin" | "sales_rep" | "admin"
}
```

**Response**:
```json
{
  "access_token": "string",
  "refresh_token": "string",
  "token_type": "bearer"
}
```

---

### POST /v1/auth/login
Authenticate user and receive access tokens.

**Request Body**:
```json
{
  "email": "string",
  "password": "string"
}
```

**Response**:
```json
{
  "user": {
    "public_id": "string",
    "email": "string",
    "first_name": "string",
    "last_name": "string",
    "phone_e164": "string",
    "role": {
      "key": "string",
      "name": "string"
    },
    "is_email_verified": boolean,
    "onboarding_completed": boolean,
    "plan_tier": "string",
    "created_at": "string",
    "updated_at": "string"
  },
  "access_token": "string",
  "refresh_token": "string",
  "requires_email_verification": boolean
}
```

---

### POST /v1/auth/refresh
Refresh access token using refresh token.

**Request Body**:
```json
{
  "refresh_token": "string"
}
```

**Response**:
```json
{
  "access_token": "string",
  "refresh_token": "string",
  "token_type": "bearer"
}
```

---

### GET /v1/auth/me
Get current authenticated user profile.

**Headers**: `Authorization: Bearer <token>`

**Response**:
```json
{
  "id": "string",
  "email": "string",
  "firstName": "string",
  "lastName": "string",
  "phoneNumber": "string",
  "role": "buyer" | "builder" | "community" | "community_admin" | "sales_rep" | "admin",
  "isEmailVerified": boolean,
  "onboardingCompleted": boolean,
  "planTier": "string",
  "createdAt": "string",
  "updatedAt": "string"
}
```

---

### POST /v1/auth/logout
Logout current user and invalidate tokens.

**Headers**: `Authorization: Bearer <token>`

---

### POST /v1/auth/verify-email
Verify user email address.

**Request Body**:
```json
{
  "token": "string"
}
```

---

### POST /v1/auth/resend-verification
Resend email verification link.

**Request Body**:
```json
{
  "email": "string"
}
```

---

### POST /v1/auth/forgot-password
Request password reset link.

**Request Body**:
```json
{
  "email": "string"
}
```

---

### POST /v1/auth/reset-password
Reset password using token.

**Request Body**:
```json
{
  "token": "string",
  "new_password": "string"
}
```

---

## User Endpoints

### GET /v1/users
Get list of users.

**Headers**: `Authorization: Bearer <token>`

---

## Properties Endpoints

### GET /v1/properties
Get list of properties with optional filters.

**Query Parameters**:
- `page`: number (default: 1)
- `page_size`: number (default: 20)
- `city`: string
- `state`: string
- `bedrooms`: number
- `bathrooms`: number
- `price_min`: number
- `price_max`: number
- `property_type`: "single_family" | "townhouse" | "condo" | "multi_family" | "land"
- `status`: "available" | "pending" | "sold" | "coming_soon"

**Response**:
```json
{
  "data": [
    {
      "id": "string",
      "builderId": "string",
      "communityId": "string",
      "address": "string",
      "city": "string",
      "state": "string",
      "zipCode": "string",
      "price": number,
      "bedrooms": number,
      "bathrooms": number,
      "squareFeet": number,
      "lotSize": number,
      "yearBuilt": number,
      "propertyType": "string",
      "status": "string",
      "description": "string",
      "features": ["string"],
      "images": ["string"],
      "mainImage": "string",
      "virtualTourUrl": "string",
      "moveInDate": "string",
      "isModelHome": boolean,
      "createdAt": "string",
      "updatedAt": "string"
    }
  ],
  "total": number,
  "page": number,
  "pageSize": number,
  "hasMore": boolean
}
```

---

### GET /v1/properties/{id}
Get a specific property by ID.

**Path Parameters**:
- `id`: string (property ID)

---

### GET /v1/properties/featured
Get featured properties.

**Query Parameters**:
- `limit`: number (default: 10)

---

### GET /v1/properties/recent
Get recently added properties.

**Query Parameters**:
- `limit`: number (default: 20)

---

### GET /v1/properties/saved
Get user's saved properties.

**Headers**: `Authorization: Bearer <token>`

---

## Community Profiles Endpoints

### GET /v1/profiles/communities
Get list of communities.

**Query Parameters**:
- `page`: number (default: 1)
- `page_size`: number (default: 20)
- `city`: string
- `state`: string
- `price_min`: number
- `price_max`: number

**Response**:
```json
{
  "data": [
    {
      "id": "string",
      "publicId": "string",
      "name": "string",
      "description": "string",
      "location": "string",
      "address": "string",
      "city": "string",
      "state": "string",
      "zipCode": "string",
      "latitude": number,
      "longitude": number,
      "coverImage": "string",
      "introVideo": "string",
      "priceRangeMin": number,
      "priceRangeMax": number,
      "totalHomes": number,
      "availableHomes": number,
      "hoaFeeMonthly": number,
      "hoaFeeYearly": number,
      "rating": number,
      "followersCount": number,
      "establishedYear": number,
      "createdAt": "string",
      "updatedAt": "string"
    }
  ],
  "total": number,
  "page": number,
  "pageSize": number,
  "hasMore": boolean
}
```

---

### GET /v1/profiles/communities/{id}
Get a specific community by ID.

**Path Parameters**:
- `id`: string (community ID or public ID)

---

### GET /v1/profiles/communities/{id}/amenities
Get amenities for a community.

---

### GET /v1/profiles/communities/{id}/events
Get upcoming events for a community.

---

### GET /v1/profiles/communities/{id}/properties
Get properties in a community.

---

## Builder Profiles Endpoints

### GET /v1/profiles/builders
Get list of builders.

**Query Parameters**:
- `page`: number (default: 1)
- `page_size`: number (default: 20)

---

### GET /v1/profiles/builders/{id}
Get a specific builder by ID.

**Path Parameters**:
- `id`: string (builder ID)

---

### GET /v1/profiles/builders/{id}/communities
Get communities where builder is active.

---

### GET /v1/profiles/builders/{id}/properties
Get properties built by builder.

---

## Buyer Profiles Endpoints

### GET /v1/profiles/buyers
Get list of buyers.

**Headers**: `Authorization: Bearer <token>`

---

### GET /v1/profiles/buyers/{id}
Get a specific buyer profile.

**Headers**: `Authorization: Bearer <token>`

---

### PUT /v1/profiles/buyers/{id}
Update buyer profile.

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "displayName": "string",
  "bio": "string",
  "location": "string",
  "phoneNumber": "string",
  "budget": number,
  "preApproved": boolean
}
```

---

### GET /v1/profiles/buyers/{id}/saved-properties
Get buyer's saved properties.

**Headers**: `Authorization: Bearer <token>`

---

### POST /v1/profiles/buyers/{id}/save-property
Save a property to buyer's favorites.

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "propertyId": "string"
}
```

---

## Schools Endpoints

### GET /v1/schools
Get schools near a location.

**Query Parameters**:
- `lat`: number (latitude)
- `lng`: number (longitude)
- `radius`: number (miles, default: 5)
- `type`: "elementary" | "middle" | "high"

---

### GET /v1/schools/community/{id}
Get schools for a specific community.

**Path Parameters**:
- `id`: string (community ID)

---

## Media Endpoints

### POST /v1/media/upload
Upload media files.

**Headers**: `Authorization: Bearer <token>`

**Request**: `multipart/form-data`
- `file`: File (image, video, or document)
- `entityType`: string (e.g., "community", "property", "builder")
- `entityId`: string
- `entityField`: string (optional)
- `caption`: string (optional)

**Response**:
```json
{
  "id": "string",
  "fileType": "image" | "video" | "document",
  "fileName": "string",
  "fileUrl": "string",
  "thumbnailUrl": "string",
  "fileSize": number,
  "mimeType": "string",
  "width": number,
  "height": number,
  "duration": number,
  "createdAt": "string"
}
```

---

### DELETE /v1/media/{id}
Delete a media file.

**Headers**: `Authorization: Bearer <token>`

**Path Parameters**:
- `id`: string (media ID)

---

## Admin Endpoints

### GET /v1/admin/users
Get all users (admin only).

**Headers**: `Authorization: Bearer <token>` (admin role required)

**Query Parameters**:
- `page`: number (default: 1)
- `page_size`: number (default: 20)
- `role`: string (filter by role)
- `search`: string (search by email/name)

---

### GET /v1/admin/stats
Get admin dashboard statistics.

**Headers**: `Authorization: Bearer <token>` (admin role required)

**Query Parameters**:
- `from`: string (ISO date)
- `to`: string (ISO date)

**Response**:
```json
{
  "users": {
    "total": number,
    "new": number
  },
  "builders": {
    "total": number,
    "active": number
  },
  "communities": {
    "total": number,
    "active": number
  },
  "properties": {
    "total": number,
    "available": number,
    "sold": number
  }
}
```

---

### GET /v1/admin/audit-logs
Get audit logs (admin only).

**Headers**: `Authorization: Bearer <token>` (admin role required)

**Query Parameters**:
- `from`: string (ISO date)
- `to`: string (ISO date)
- `page`: number
- `page_size`: number

---

### GET /v1/admin/collection/stats
Get data collection job statistics.

**Headers**: `Authorization: Bearer <token>` (admin role required)

---

### GET /v1/admin/collection/jobs
Get data collection jobs.

**Headers**: `Authorization: Bearer <token>` (admin role required)

**Query Parameters**:
- `page`: number
- `page_size`: number
- `status`: "pending" | "running" | "completed" | "failed"

---

### POST /v1/admin/collection/backfill/{entity_type}
Trigger data backfill job.

**Headers**: `Authorization: Bearer <token>` (admin role required)

**Path Parameters**:
- `entity_type`: "builder-profiles" | "community-builders" | etc.

**Query Parameters**:
- `dry_run`: boolean (default: false)
- `priority`: number (1-10, default: 5)

---

### GET /v1/admin/collection/changes
Get pending data changes for review.

**Headers**: `Authorization: Bearer <token>` (admin role required)

**Query Parameters**:
- `page`: number
- `page_size`: number
- `status`: "pending" | "approved" | "rejected"

---

### POST /v1/admin/collection/changes/{id}/review
Approve or reject a data change.

**Headers**: `Authorization: Bearer <token>` (admin role required)

**Path Parameters**:
- `id`: number (change ID)

**Request Body**:
```json
{
  "action": "approve" | "reject",
  "review_notes": "string"
}
```

---

## Social Endpoints

### GET /v1/social/feed
Get social feed posts.

**Headers**: `Authorization: Bearer <token>`

**Query Parameters**:
- `page`: number
- `page_size`: number

---

### POST /v1/social/posts
Create a new post.

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "content": "string",
  "images": ["string"]
}
```

---

### GET /v1/social/posts/{id}
Get a specific post.

**Path Parameters**:
- `id`: string (post ID)

---

### POST /v1/social/posts/{id}/like
Like a post.

**Headers**: `Authorization: Bearer <token>`

---

### DELETE /v1/social/posts/{id}/like
Unlike a post.

**Headers**: `Authorization: Bearer <token>`

---

### POST /v1/social/posts/{id}/comment
Comment on a post.

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "content": "string"
}
```

---

## Roles Endpoint

### GET /v1/roles
Get available user roles.

**Response**:
```json
[
  {
    "key": "buyer",
    "name": "Buyer"
  },
  {
    "key": "builder",
    "name": "Builder"
  },
  {
    "key": "community",
    "name": "Community"
  },
  {
    "key": "community_admin",
    "name": "Community Admin"
  },
  {
    "key": "sales_rep",
    "name": "Sales Representative"
  },
  {
    "key": "admin",
    "name": "Admin"
  }
]
```

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "code": "validation_error",
  "message": "Invalid request",
  "errors": []
}
```

### 401 Unauthorized
```json
{
  "code": "unauthorized",
  "message": "Authentication required"
}
```

### 403 Forbidden
```json
{
  "code": "forbidden",
  "message": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "code": "not_found",
  "message": "Resource not found"
}
```

### 422 Validation Error
```json
{
  "code": "validation_error",
  "message": "Invalid request",
  "errors": [
    {
      "field": "string",
      "message": "string"
    }
  ]
}
```

### 500 Internal Server Error
```json
{
  "code": "internal_error",
  "message": "An unexpected error occurred"
}
```

---

## Interactive API Documentation

For interactive API documentation and testing, visit:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

---

## Rate Limiting

Currently, there is no rate limiting implemented. This may be added in future versions.

---

## Changelog

### Version 1.0.0
- Initial API release
- Authentication endpoints
- User profiles (buyers, builders, communities, admins)
- Property listings
- Community profiles
- Schools information
- Media upload
- Admin dashboard
- Social feed
