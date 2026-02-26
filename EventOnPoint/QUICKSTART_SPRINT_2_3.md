# EventOnPoint Quick Start Guide - Sprint 2 & 3 Features

## 🚀 Getting Started with New Features

### Prerequisites
- Node.js 16+ installed
- MongoDB connection string
- Basic understanding of REST API workflows

### Startup

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (in separate terminal)
cd frontend
npm install
npm run dev

# Mobile (in separate terminal)
cd mobile
npm install
npm start
```

---

## 📌 Feature Walkthroughs

### 1. Vendor Marketplace

**Use Case:** DIY event planner searching for vendors for their wedding

#### Backend Flow:
```javascript
// Search for MCs in Lagos, Gold tier
GET /api/vendors/search
  ?search=Lagos
  &category=MC
  &tier=Gold
  &minPrice=50000
  &maxPrice=150000

// Response includes vendor details, ratings, availability
```

#### Frontend Flow:
```typescript
// File: frontend/app/marketplace/page.tsx

1. User lands on /marketplace
2. See filtered vendor cards (search, category, tier)
3. Click vendor → /marketplace/vendor/[id]
4. View full details, reviews, portfolio
5. Click "Request Booking" → booking form
```

#### Mobile Flow:
```javascript
// File: mobile/src/screens/marketplace/VendorListScreen.tsx

1. Browse vendors with horizontal scroll categories
2. Tap vendor → VendorDetailScreen
3. Tap "Request Booking" → Modal form
4. Select event, date, cost → Submit
```

---

### 2. Booking System

**Use Case:** Track vendor bookings and payment milestones

#### Create Booking:
```bash
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "eventId": "event_123",
  "vendorId": "vendor_456",
  "bookedDate": "2024-03-15T14:00:00Z",
  "cost": 150000,
  "notes": "Confirm 500 guest capacity"
}

# Response creates auto-generated milestone payments:
# - 50% due 1 month before
# - 50% due on event day
```

#### Track Status:
```javascript
// Frontend: /bookings shows:
- Booking status (pending → confirmed → completed)
- Payment milestone progress
- Vendor contact info
- Rating form (when completed)

// Mobile: BookingListScreen tabs:
- All, Pending, Confirmed, Completed filters
```

---

### 3. Chat & Messaging

**Use Case:** Event planner negotiating details with vendor

#### Start Conversation:
```bash
POST /api/messages/conversations
Authorization: Bearer <token>

{
  "eventId": "event_123",
  "participants": ["user_456", "vendor_789"],
  "type": "user-vendor",
  "title": "Wedding Hall Booking"
}
```

#### Send Message:
```bash
POST /api/messages/send
Authorization: Bearer <token>

{
  "conversationId": "conv_123",
  "eventId": "event_123",
  "content": "Can we add a dance floor?"
}

# Message appears real-time in conversation thread
```

#### Frontend/Mobile:
```
/chat - List all conversations with unread badges
/chat/[conversationId] - Real-time message thread
  ├── Auto-scroll to newest messages
  ├── Read status indicators
  ├── Message timestamps
  └── Input field for composing
```

---

### 4. Payment Processing

**Use Case:** Vendor receives deposits through secure payment gateway

#### Multi-Provider Architecture:
```javascript
// Supported providers with integration status:
- Paystack    ↔ Ready for API integration
- Flutterwave ↔ Ready for API integration
- Opay        ↔ Ready for API integration
- Moniepoint  ↔ Ready for API integration
- Bank        ↔ Manual transfer option
```

#### Payment Flow:
```bash
# 1. Initiate payment
POST /api/payments/initiate
{
  "bookingId": "booking_123",
  "amount": 75000,
  "provider": "paystack",
  "paymentType": "milestone"
}

# Response includes:
{
  "authorizationUrl": "https://checkout.paystack.com/..."
}

# 2. User redirected to provider checkout
# 3. Backend receives webhook verification
# 4. Payment status updated

GET /api/payments
  → Shows all transactions with:
    ✓ Amount & provider
    ✓ Status (pending/processing/completed/failed/refunded)
    ✓ Transaction reference
    ✓ Milestone breakdown
```

#### Frontend:
```
/payments shows:
- Total paid summary
- Pending amount
- Transaction history with provider badges
- Refund option for cancellations
```

---

### 5. Event Reporting & Loyalty

**Use Case:** Post-event analysis and loyalty rewards

#### Generate Report:
```bash
POST /api/reports
Authorization: Bearer <token>

{ "eventId": "event_123" }

# Response includes:
{
  "budgetSummary": {
    "planned": 5000000,
    "actual": 4850000,
    "variance": 150000,          # Over/under budget
    "percentageUsed": 97
  },
  "vendorPerformance": [
    { "name": "MC Pro", "cost": 150000, "rating": 4.8 },
    { "name": "Catering Co", "cost": 1200000, "rating": 4.5 }
  ],
  "loyaltyPoints": 500           # Points earned
}
```

#### Feedback & Analytics:
```bash
POST /api/reports/:eventId/feedback

{
  "overallRating": 5,
  "recommendation": "highly_recommend",
  "suggestions": "Better parking arrangements"
}

GET /api/reports/loyalty/points
→ Total loyalty points: 2500
```

#### Frontend:
```
/reports shows:
- Event cards with budget visualization
- Loyalty points display
- Vendor performance breakdown

/reports/[eventId] shows:
- Detailed budget analysis
- Vendor ratings & reviews
- Timeline comparison (planned vs actual)
- Feedback form
```

---

## 🔄 Common Workflows

### Complete Booking Workflow

```
1. Search Vendors
   GET /vendors/search?category=MC&tier=Gold

2. View Details
   GET /vendors/:id

3. Create Booking
   POST /bookings
   → status: "pending"

4. Vendor Confirms
   PATCH /bookings/:id/status (status: "confirmed")

5. First Payment (50%)
   POST /payments/initiate
   → User completes checkout
   → status: "completed"

6. Second Payment (50%)
   POST /payments/initiate (due on event day)

7. Post-Event Rating
   POST /bookings/:id/rate
   → Vendor rating: 4.8/5

8. Generate Report
   POST /reports
   → Budget analysis, loyalty points
```

### Chat Collaboration Workflow

```
1. User creates event
   POST /events

2. After booking confirmed, start chat
   POST /messages/conversations (user-vendor)

3. Exchange messages about details
   POST /messages/send (back and forth)

4. View conversation history
   GET /messages/messages/:conversationId

5. Mark messages as read
   POST /messages/read
```

---

## 🧪 Testing the API

### 1. Setup Test User
```bash
# Signup
POST /auth/signup
{
  "firstName": "Test",
  "lastName": "User",
  "email": "test@example.com",
  "password": "password123",
  "role": "DIY",
  "tier": "Silver"
}

# Login
POST /auth/login
{
  "email": "test@example.com",
  "password": "password123"
}

# Get token from response
# Use in Authorization header for all requests
```

### 2. Create Test Event
```bash
POST /events
Authorization: Bearer <token>

{
  "title": "Test Wedding",
  "eventType": "wedding",
  "date": "2024-03-15",
  "location": "Lagos",
  "guestCount": 500,
  "budget": 5000000,
  "description": "Test event for vendor booking"
}
```

### 3. Test Vendor Search
```bash
GET /vendors/search?category=MC&tier=Gold&minPrice=50000&maxPrice=150000
Authorization: Bearer <token>
```

### 4. Create Booking
```bash
POST /bookings
Authorization: Bearer <token>

{
  "eventId": "<event_id_from_step_2>",
  "vendorId": "<vendor_id_from_step_3>",
  "bookedDate": "2024-03-15T14:00:00Z",
  "cost": 150000,
  "notes": "Test booking"
}
```

### 5. Start Chat
```bash
POST /messages/conversations
Authorization: Bearer <token>

{
  "eventId": "<event_id>",
  "participants": ["<user_id>", "<vendor_id>"],
  "type": "user-vendor"
}
```

### 6. Send Message
```bash
POST /messages/send
Authorization: Bearer <token>

{
  "conversationId": "<conv_id_from_step_5>",
  "eventId": "<event_id>",
  "content": "Hello! Can we confirm the details?"
}
```

---

## 📊 Architecture Highlights

### Database Design
```
Users (with role & tier)
  ├─ Events (created by user)
  │  ├─ Bookings (user × vendor)
  │  │  ├─ Payments (with milestones)
  │  │  └─ Ratings
  │  ├─ Conversations (with participants)
  │  │  └─ Messages (with read status)
  │  └─ Reports (post-event analytics)
  └─ Vendors (searchable, tier-gated)
```

### API Layer
```
Routes ← Controllers ← Models ← Database
  ↑         ↑
Validation Auth Middleware
```

### Frontend Architecture
```
Pages
  ├─ /marketplace      [Vendor search & details]
  ├─ /bookings         [Booking management]
  ├─ /chat             [Messaging hub]
  ├─ /payments         [Payment history]
  └─ /reports          [Analytics & loyalty]

Services
  ├─ lib/api.ts        [Axios with JWT interceptor]
  └─ lib/auth.tsx      [Auth context provider]
```

---

## 🔗 Integration Points (Ready for Expansion)

### Payment Provider Integration
```javascript
// File: backend/src/controllers/paymentController.ts
// Look for: "TODO: Integrate Paystack API"

// Current: Placeholder for provider API calls
// Next: Replace with actual Paystack/Flutterwave endpoints
```

### Real-time Chat (Socket.io Ready)
```javascript
// File: backend/src/controllers/messageController.ts
// Architecture supports real-time updates
// TODO: Integrate Socket.io for live messaging
```

### Email Notifications
```javascript
// Triggers ready for:
// - Booking requests
// - Payment confirmations
// - Message notifications
// - Report generation
```

---

## 🎯 Key Files to Understand

| File | Purpose |
|------|---------|
| `backend/src/routes/vendors.ts` | Vendor API endpoints |
| `backend/src/controllers/vendorController.ts` | Vendor business logic |
| `frontend/app/marketplace/page.tsx` | Vendor search UI |
| `mobile/src/screens/marketplace/VendorListScreen.tsx` | Mobile vendor browse |
| `backend/src/models/Booking.ts` | Booking database schema |
| `backend/src/controllers/bookingController.ts` | Booking operations |
| `frontend/app/bookings/page.tsx` | Booking list & management |
| `backend/src/controllers/messageController.ts` | Chat logic |
| `frontend/app/chat/[conversationId]/page.tsx` | Real-time chat UI |
| `backend/src/controllers/paymentController.ts` | Payment processing |
| `backend/src/controllers/reportController.ts` | Analytics & loyalty |

---

## 📞 Support

For issues or questions:
1. Check API documentation: `/docs/API_SPRINT_2_3.md`
2. Review controller implementations for business logic
3. Check middleware for auth/validation errors
4. Verify database connections and indexes

---

## ✅ Deployment Checklist

Before deploying to production:

- [ ] Set environment variables (DB_URL, JWT_SECRET, CORS_ORIGIN)
- [ ] Configure payment provider API keys
- [ ] Test all API endpoints with real data
- [ ] Review security headers and CORS settings
- [ ] Setup database backups and monitoring
- [ ] Configure error logging and alerts
- [ ] Load test with expected concurrent users
- [ ] Prepare documentation for API consumers

---

**Version:** 2.0 (Sprint 2 & 3 Complete)  
**Last Updated:** March 2024
