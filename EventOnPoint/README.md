# EventOnPoint - Event Management Platform

## Sprint 1: MVP (Core Foundations)

EventOnPoint is a comprehensive event management platform with role-based workflows:
- **DIY**: Self-service event planning with tier-gated vendor access
- **Planner**: Professional event coordination services
- **Corporate**: Enterprise event management with custom packages

### Architecture

**Monorepo Structure:**
- `backend/` - Node.js/Express API with TypeScript
- `frontend/` - Next.js web application
- `mobile/` - React Native mobile app
- `shared/` - Shared types, utilities, and constants
- `docs/` - Documentation and database schemas

### Sprint 1 Features

✅ Authentication (sign-up, login, re-sign-up)
✅ Role selection (DIY, Planner, Corporate)
✅ Tier explanation (Bronze, Silver, Gold)
✅ Event details input
✅ Role-specific flows:
  - DIY: Upfront payment unlocks vendor list
  - Planner: Matched with aligned planner
  - Corporate: Package builder

✅ Responsive UI (Web + Mobile)
✅ Database schema setup

### Getting Started

See [Setup Guide](./docs/SETUP.md) for installation instructions.

### Tech Stack

**Frontend:**
- Next.js 14+ with TypeScript
- Tailwind CSS
- React Query / SWR
- Authentication: NextAuth.js

**Mobile:**
- React Native with TypeScript
- React Navigation
- Axios for API calls

**Backend:**
- Node.js with Express
- TypeScript
- PostgreSQL / MongoDB
- JWT Authentication
- Prisma ORM

**Deployment:**
- Docker containerization
- CI/CD integration ready
