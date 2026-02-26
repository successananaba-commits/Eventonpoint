# EventOnPoint - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "details": [
    {
      "field": "fieldName",
      "message": "Error message"
    }
  ]
}
```

## Endpoints

### Authentication Endpoints

#### Sign Up
```
POST /auth/signup
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "SecurePass123",
  "role": "DIY"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "DIY",
      "tier": "Bronze",
      "profileComplete": false
    },
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### Login
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response:** Same as Sign Up

#### Logout
```
POST /auth/logout
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully",
  "data": null
}
```

### User Endpoints

#### Get Profile
```
GET /users/profile
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+234123456789",
    "role": "DIY",
    "tier": "Bronze",
    "profileComplete": true,
    "bio": "Event enthusiast"
  }
}
```

#### Update Profile
```
PATCH /users/profile
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "phone": "+234123456789",
  "bio": "Updated bio"
}
```

**Response:** Updated user object

#### Update Role
```
PATCH /users/role
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "role": "Planner"
}
```

**Response:** Updated user object

#### Update Tier
```
PATCH /users/tier
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "tier": "Silver"
}
```

**Response:** Updated user object

### Event Endpoints

#### Create Event
```
POST /events
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "John's Birthday Party",
  "eventType": "Birthday",
  "date": "2024-12-25T10:00:00Z",
  "location": "Lagos, Nigeria",
  "guestCount": 50,
  "budget": 500000,
  "description": "A fun birthday celebration"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "title": "John's Birthday Party",
    "eventType": "Birthday",
    "date": "2024-12-25T10:00:00Z",
    "location": "Lagos, Nigeria",
    "guestCount": 50,
    "budget": 500000,
    "description": "A fun birthday celebration",
    "status": "draft",
    "createdAt": "2024-02-23T10:00:00Z"
  }
}
```

#### Get Events
```
GET /events?status=draft&skip=0&limit=10
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Events retrieved successfully",
  "data": {
    "events": [ ... ],
    "total": 5,
    "page": 1,
    "pageSize": 10
  }
}
```

#### Get Event by ID
```
GET /events/:id
Authorization: Bearer <token>
```

#### Update Event
```
PATCH /events/:id
Authorization: Bearer <token>
```

**Request Body:** (Any fields to update)
```json
{
  "title": "Updated Title",
  "status": "planning"
}
```

#### Delete Event
```
DELETE /events/:id
Authorization: Bearer <token>
```

### Tier Endpoints

#### Get All Tiers
```
GET /tiers
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Tiers retrieved successfully",
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "Bronze",
      "description": "Perfect for intimate gatherings...",
      "maxGuests": 100,
      "maxBudget": 500000,
      "vendorLimit": 5,
      "features": [ ... ]
    },
    ...
  ]
}
```

#### Get Tier by ID
```
GET /tiers/:id
Authorization: Bearer <token>
```

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Validation failed | Invalid request body |
| 401 | Invalid or expired token | Unauthorized access |
| 403 | Insufficient permissions | Not authorized for this action |
| 404 | Resource not found | Item doesn't exist |
| 409 | Conflict | Resource already exists |
| 500 | Internal server error | Server error |

## Rate Limiting

- 100 requests per 15 minutes per IP
- 1000 requests per hour per authenticated user

## Pagination

Use `skip` and `limit` query parameters for pagination:
```
GET /events?skip=0&limit=20
```

## Filtering

Supported filters:
- `status`: Event status (draft, planning, confirmed, completed, cancelled)
- `eventType`: Event type
- `role`: User role

Example:
```
GET /events?status=planning&eventType=Wedding
```

## Sorting

```
GET /events?sort=-createdAt
```

Use `-` prefix for descending order.
