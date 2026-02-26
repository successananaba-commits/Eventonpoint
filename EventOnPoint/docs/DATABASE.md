# EventOnPoint - Database Schema

## Collections/Tables

### Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique, required),
  firstName: String (required),
  lastName: String (required),
  phone: String,
  password: String (hashed, required),
  role: Enum['DIY', 'Planner', 'Corporate'] (required),
  tier: Enum['Bronze', 'Silver', 'Gold'] (default: 'Bronze'),
  profileComplete: Boolean (default: false),
  profileImage: String,
  bio: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Events Collection
```javascript
{
  _id: ObjectId,
  userId: String (required, indexed),
  title: String (required),
  eventType: Enum['Wedding', 'Corporate', 'Birthday', 'Graduation', 'Concert', 'Conference', 'Other'],
  date: Date (required),
  location: String (required),
  guestCount: Number (required, min: 1),
  budget: Number (required, min: 0),
  description: String,
  status: Enum['draft', 'planning', 'confirmed', 'completed', 'cancelled'] (default: 'draft'),
  createdAt: Date,
  updatedAt: Date
}
```

### Tiers Collection
```javascript
{
  _id: ObjectId,
  name: Enum['Bronze', 'Silver', 'Gold'] (unique, required),
  description: String (required),
  maxGuests: Number (required),
  maxBudget: Number (required),
  vendorLimit: Number (required),
  features: Array[String],
  pricing: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Planners Collection (for Planner role)
```javascript
{
  _id: ObjectId,
  userId: String (unique, required),
  experienceYears: Number (required),
  specialties: Array[String],
  rating: Number (default: 0, min: 0, max: 5),
  totalEvents: Number (default: 0),
  availableTiers: Array[Enum['Bronze', 'Silver', 'Gold']],
  verified: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## Sprint 2 Schema Updates (Planned)

### Vendors Collection
```javascript
{
  _id: ObjectId,
  name: String,
  category: Enum['MC', 'Hall', 'Catering', 'Décor', 'Security'],
  tier: Array[Enum['Bronze', 'Silver', 'Gold']],
  rating: Number,
  availability: Array[Date],
  culturalPreferences: Array[String],
  priceRange: { min: Number, max: Number },
  createdAt: Date
}
```

### Bookings Collection
```javascript
{
  _id: ObjectId,
  eventId: String,
  vendorId: String,
  status: Enum['pending', 'confirmed', 'completed', 'cancelled'],
  bookedDate: Date,
  createdAt: Date
}
```

### Payments Collection
```javascript
{
  _id: ObjectId,
  userId: String,
  eventId: String,
  amount: Number,
  status: Enum['pending', 'completed', 'failed'],
  provider: Enum['paystack', 'flutterwave', 'opay', 'moniepoint'],
  transactionRef: String,
  createdAt: Date
}
```

### Chat Collection
```javascript
{
  _id: ObjectId,
  participants: Array[String],
  messages: Array[{
    sender: String,
    content: String,
    timestamp: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

## Indexes

```javascript
// Users
db.users.createIndex({ email: 1 })
db.users.createIndex({ role: 1 })

// Events
db.events.createIndex({ userId: 1 })
db.events.createIndex({ status: 1 })
db.events.createIndex({ date: 1 })

// Planners
db.planners.createIndex({ userId: 1 })
db.planners.createIndex({ verified: 1 })

// Sprint 2
db.vendors.createIndex({ category: 1 })
db.vendors.createIndex({ tier: 1 })
db.bookings.createIndex({ eventId: 1 })
db.bookings.createIndex({ vendorId: 1 })
db.payments.createIndex({ userId: 1 })
db.payments.createIndex({ eventId: 1 })
```

## Relationships

```
User (1) ──→ (Many) Events
User (1) ──→ (Many) Bookings (Sprint 2)
User (1) ──→ (1) Planner (if role='Planner')
Event (1) ──→ (Many) Bookings (Sprint 2)
Vendor (1) ──→ (Many) Bookings (Sprint 2)
Event (1) ──→ (Many) Payments (Sprint 2)
Chat (Many-to-Many) Participants
```

## Data Validation Rules

### Users
- Email: Valid email format, unique
- Password: Min 8 chars, must include uppercase, lowercase, number
- Phone: Optional, valid phone format
- First/Last Name: 2-50 characters

### Events
- Title: Required, max 255 characters
- Guest Count: Min 1
- Budget: Min 0
- Date: Must be future date
- Location: Required, max 255 characters

### Tiers
- Bronze: Max 100 guests, ₦500K budget, 5 vendors
- Silver: Max 500 guests, ₦2M budget, 15 vendors
- Gold: Max 2000 guests, ₦10M budget, 30 vendors

## Migration Strategy

1. **Phase 1 (Sprint 1)**: Users, Events, Tiers, Planners
2. **Phase 2 (Sprint 2)**: Vendors, Bookings, Payments, Chat
3. **Phase 3 (Sprint 3)**: Reviews, Loyalty Points, Reports

## Backup & Recovery

```bash
# Backup MongoDB
mongodump --uri "mongodb://localhost:27017/eventonpoint"

# Restore MongoDB
mongorestore --uri "mongodb://localhost:27017/eventonpoint" dump/
```
