# EventOnPoint - Setup Guide

## Project Structure

```
EventOnPoint/
├── backend/              # Node.js/Express API
├── frontend/             # Next.js Web App
├── mobile/              # React Native Mobile App
├── shared/              # Shared Types & Utils
└── docs/                # Documentation
```

## Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB (local or Atlas)
- Git

## Quick Start

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your configuration
# DATABASE_URL=mongodb://localhost:27017/eventonpoint
# JWT_SECRET=your-secret-key

# Seed database with tier data
npm run seed

# Start development server
npm run dev
```

Server will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.local.example .env.local

# Start development server
npm run dev
```

Web app will run on `http://localhost:3000`

### 3. Mobile Setup

```bash
cd mobile

# Install dependencies
npm install

# For Android
npm run android

# For iOS
npm run ios
```

## API Endpoints - Sprint 1

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout

### Users
- `GET /api/users/profile` - Get user profile
- `PATCH /api/users/profile` - Update profile
- `PATCH /api/users/role` - Update user role
- `PATCH /api/users/tier` - Update user tier

### Events
- `POST /api/events` - Create event
- `GET /api/events` - Get user's events
- `GET /api/events/:id` - Get event details
- `PATCH /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Tiers
- `GET /api/tiers` - Get all tiers
- `GET /api/tiers/:id` - Get tier details

## Database Schema

See [DATABASE.md](./DATABASE.md) for complete schema documentation.

## Testing

### Backend
```bash
cd backend
npm test
```

### Frontend
```bash
cd frontend
npm test
```

## Deployment

### Backend (Docker)
```bash
cd backend
docker build -t eventonpoint-api .
docker run -p 5000:5000 eventonpoint-api
```

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy 'dist' folder
```

## Environment Variables

### Backend (.env)
```
PORT=5000
DATABASE_URL=mongodb://localhost:27017/eventonpoint
JWT_SECRET=your-jwt-secret
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Development Workflow

1. **Authentication**: Users sign up with email/password and select role
2. **Onboarding**: Users select tier (Bronze/Silver/Gold) and enter event details
3. **Dashboard**: Users see their profile and event summary
4. **Follow Sprint 2 & 3**: Add marketplace, collaboration, and reporting

## Sprint 1 Features Implemented

✅ User Authentication (Sign-up, Login)
✅ Role Selection (DIY, Planner, Corporate)
✅ Tier System (Bronze, Silver, Gold)
✅ Event Management (Create, Read, Update, Delete)
✅ Responsive Web UI (Next.js + Tailwind)
✅ Mobile UI (React Native)
✅ Database Schema (MongoDB)

## Next Steps (Sprint 2)

- [ ] Vendor Marketplace
- [ ] Vendor Profiles & Ratings
- [ ] Booking Calendar
- [ ] Chat System
- [ ] Payment Integration (Paystack, Flutterwave)
- [ ] Budget Tracker

## Support

For issues and questions, reach out to the development team.

## License

Proprietary - EventOnPoint 2024
