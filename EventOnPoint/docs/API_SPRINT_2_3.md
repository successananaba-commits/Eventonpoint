# EventOnPoint API Documentation - Sprint 2 & 3

## Base URL

```
http://localhost:3000/api
```

## Authentication

All endpoints (except public ones) require JWT token in header:

```
Authorization: Bearer <token>
```

Tokens obtained via `/auth/login` or `/auth/signup`

---

## Vendor Marketplace Endpoints

### Search Vendors (Public)
```
GET /vendors/search?search=term&category=MC&tier=Gold&minPrice=50000&maxPrice=500000
```

**Query Parameters:**
- `search` - Vendor name/description search (regex-based)
- `category` - Filter by vendor category (MC, Hall, Catering, Décor, Security, Photography, Music, Transportation)
- `tier` - Filter by service tier requirement (Bronze, Silver, Gold)
- `minPrice` - Minimum price range
- `maxPrice` - Maximum price range

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "vendor123",
      "name": "Premium MC Services",
      "category": "MC",
      "tier": ["Bronze", "Silver", "Gold"],
      "rating": 4.8,
      "reviews": 45,
      "description": "Professional MCs for all events",
      "priceRange": { "min": 50000, "max": 200000 },
      "responseTime": 2,
      "completionRate": 98.5,
      "verified": true
    }
  ]
}
```

### Create Vendor Listing
```
POST /vendors
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "Premium Hall Rentals",
  "email": "contact@hall.com",
  "phone": "+2348012345678",
  "category": "Hall",
  "tier": ["Silver", "Gold"],
  "description": "Beautiful event hall with 500 capacity",
  "priceRange": { "min": 500000, "max": 1000000 },
  "responseTime": 24,
  "culturalPreferences": ["Christian", "Muslim", "Traditional"]
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "message": "Vendor listing created",
  "data": { "vendorId": "...", "status": "pending_verification" }
}
```

### Get Vendors (Paginated)
```
GET /vendors?page=1&limit=10&category=MC&tier=Gold
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    { ...vendor data... }
  ],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 10,
    "pages": 15
  }
}
```

### Get Vendor Details
```
GET /vendors/:id
Authorization: Bearer <token>
```

### Update Vendor
```
PATCH /vendors/:id
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "priceRange": { "min": 100000, "max": 300000 },
  "availability": ["2024-03-01", "2024-03-02"]
}
```

### Delete Vendor
```
DELETE /vendors/:id
Authorization: Bearer <token>
```

---

## Booking Endpoints

### Create Booking
```
POST /bookings
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "eventId": "event123",
  "vendorId": "vendor456",
  "bookedDate": "2024-03-15T14:00:00Z",
  "cost": 150000,
  "notes": "Please confirm availability for 500 guests"
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "data": {
    "_id": "booking789",
    "status": "pending",
    "paymentStatus": "pending",
    "milestones": [
      {
        "percentage": 50,
        "amount": 75000,
        "status": "pending",
        "dueDate": "2024-02-15T00:00:00Z"
      },
      {
        "percentage": 50,
        "amount": 75000,
        "status": "pending",
        "dueDate": "2024-03-15T00:00:00Z"
      }
    ]
  }
}
```

### Get User's Bookings
```
GET /bookings?status=pending&page=1&limit=10
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` - Filter: pending, confirmed, rejected, completed, cancelled
- `page` - Pagination page number
- `limit` - Results per page

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "booking123",
      "vendorId": { "_id": "v1", "name": "Premium MC" },
      "status": "confirmed",
      "bookedDate": "2024-03-15T14:00:00Z",
      "cost": 150000,
      "paymentStatus": "partial",
      "rating": 4.5
    }
  ],
  "pagination": { ...pagination data... }
}
```

### Get Booking Details
```
GET /bookings/:id
Authorization: Bearer <token>
```

### Update Booking Status
```
PATCH /bookings/:id/status
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "status": "confirmed"
}
```

**Valid Statuses:** pending, confirmed, rejected, completed, cancelled

### Rate Booking/Vendor
```
POST /bookings/:id/rate
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "score": 5,
  "review": "Excellent service, highly recommend!"
}
```

---

## Messaging & Chat Endpoints

### Create Conversation
```
POST /messages/conversations
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "eventId": "event123",
  "participants": ["user123", "vendor456"],
  "type": "user-vendor",
  "title": "Hall Booking Discussion"
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "data": {
    "_id": "conv789",
    "eventId": "event123",
    "participants": ["user123", "vendor456"],
    "title": "Hall Booking Discussion"
  }
}
```

### Get Conversations
```
GET /messages/conversations
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "conv789",
      "title": "Hall Booking Discussion",
      "participantNames": ["John Doe", "Hall Rentals Team"],
      "lastMessage": "Confirmed for March 15",
      "lastMessageTime": "2024-03-01T10:30:00Z",
      "unreadCount": 2
    }
  ]
}
```

### Send Message
```
POST /messages/send
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "conversationId": "conv789",
  "eventId": "event123",
  "content": "Can you accommodate 500 guests?"
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "data": {
    "_id": "msg123",
    "senderId": "user123",
    "senderName": "Jane Smith",
    "senderRole": "DIY",
    "content": "Can you accommodate 500 guests?",
    "createdAt": "2024-03-01T10:45:00Z",
    "isRead": false
  }
}
```

### Get Messages
```
GET /messages/messages/:conversationId?page=1&limit=50
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "msg123",
      "senderId": "user123",
      "senderName": "Jane Smith",
      "content": "Can you accommodate 500 guests?",
      "createdAt": "2024-03-01T10:45:00Z",
      "isRead": true
    }
  ]
}
```

### Mark Messages as Read
```
POST /messages/read
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "conversationId": "conv789"
}
```

---

## Payment Endpoints

### Initiate Payment
```
POST /payments/initiate
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "eventId": "event123",
  "bookingId": "booking789",
  "amount": 75000,
  "provider": "paystack",
  "paymentType": "milestone"
}
```

**Valid Providers:** paystack, flutterwave, opay, moniepoint, bank_transfer

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "paymentId": "pay123",
    "status": "pending",
    "amount": 75000,
    "provider": "paystack",
    "authorizationUrl": "https://checkout.paystack.com/..."
  }
}
```

### Verify Payment
```
POST /payments/verify
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "paymentId": "pay123",
  "reference": "provider_reference_123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "paymentId": "pay123",
    "status": "completed",
    "transactionRef": "provider_reference_123"
  }
}
```

### Get Payments
```
GET /payments?status=completed&eventId=event123&page=1&limit=10
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "pay123",
      "amount": 75000,
      "status": "completed",
      "provider": "paystack",
      "paymentType": "milestone",
      "transactionRef": "PSK_ref_123",
      "createdAt": "2024-02-15T00:00:00Z"
    }
  ]
}
```

### Create Milestone Payments
```
POST /payments/milestone
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "bookingId": "booking789",
  "milestones": [
    {
      "percentage": 50,
      "amount": 75000,
      "dueDate": "2024-02-15T00:00:00Z"
    },
    {
      "percentage": 50,
      "amount": 75000,
      "dueDate": "2024-03-15T00:00:00Z"
    }
  ],
  "provider": "paystack"
}
```

### Refund Payment
```
POST /payments/:paymentId/refund
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "reason": "Event cancelled",
  "amount": 75000
}
```

---

## Reporting Endpoints

### Generate Event Report
```
POST /reports
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "eventId": "event123"
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "data": {
    "_id": "report123",
    "eventId": "event123",
    "eventTitle": "Wedding - March 15, 2024",
    "guestCount": 500,
    "budgetSummary": {
      "planned": 5000000,
      "actual": 4850000,
      "variance": 150000,
      "percentageUsed": 97
    },
    "vendorPerformance": [
      {
        "vendorName": "Premium MC",
        "category": "MC",
        "cost": 150000,
        "rating": 4.8,
        "review": "Excellent performance"
      }
    ],
    "loyaltyPoints": 500
  }
}
```

### Get Reports
```
GET /reports?page=1&limit=10
Authorization: Bearer <token>
```

### Get Report by Event
```
GET /reports/events/:eventId
Authorization: Bearer <token>
```

### Submit Feedback
```
POST /reports/:eventId/feedback
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "overallRating": 5,
  "recommendation": "highly_recommend",
  "suggestions": "Add more seating areas in the hall"
}
```

**Valid Recommendations:** highly_recommend, recommend, neutral, would_not_recommend

### Get Loyalty Points
```
GET /reports/loyalty/points
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": 2500
}
```

---

## Error Responses

All endpoints follow consistent error format:

```json
{
  "success": false,
  "message": "Error description",
  "code": "ERROR_CODE"
}
```

**Common Error Codes:**
- `400` - Bad Request: Invalid input parameters
- `401` - Unauthorized: Missing or invalid JWT token
- `403` - Forbidden: Insufficient permissions
- `404` - Not Found: Resource not found
- `409` - Conflict: Resource already exists or constraint violated
- `500` - Server Error: Internal server error

---

## Pagination

Endpoints supporting pagination follow this format:

**Request:**
```
GET /endpoint?page=1&limit=10
```

**Response Includes:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 10,
    "pages": 15
  }
}
```

---

## Rate Limiting

Currently unlimited. Recommended limits for production:
- Authenticated endpoints: 100 requests/minute per user
- Public endpoints: 30 requests/minute per IP

---

## Webhooks (Future)

Planned webhook events:
- `booking.created` - New booking request
- `booking.status_changed` - Booking status update
- `payment.completed` - Payment successful
- `message.new` - New message in conversation
- `report.generated` - Post-event report ready

---

## Testing

### Authentication Flow
1. `POST /auth/signup` - Create account
2. `POST /auth/login` - Get JWT token
3. Use token in `Authorization` header for all other requests

### Booking Flow
1. `GET /vendors/search` - Find vendor
2. `POST /bookings` - Send booking request
3. `PATCH /bookings/:id/status` - Vendor confirms
4. `POST /payments/initiate` - Make payment
5. `POST /bookings/:id/rate` - Rate vendor after completion

### Messaging Flow
1. `POST /messages/conversations` - Start chat
2. `POST /messages/send` - Send message
3. `GET /messages/messages/:conversationId` - Get history
4. `POST /messages/read` - Mark as read

### Reporting Flow
1. `POST /reports` - Generate report after event
2. `POST /reports/:eventId/feedback` - Submit feedback
3. `GET /reports/loyalty/points` - Check loyalty points
