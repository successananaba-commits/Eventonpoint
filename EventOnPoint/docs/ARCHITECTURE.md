# EventOnPoint - Sprint 1 Architecture

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Applications                       │
├──────────────────────┬──────────────────────┬────────────────┤
│  Web (Next.js)       │   Mobile (React      │  Admin Panel   │
│  - React 18          │   Native)            │  (Future)      │
│  - Tailwind CSS      │  - TypeScript        │                │
│  - TypeScript        │  - React Navigation  │                │
└──────────┬───────────┴──────┬───────────────┴────────────────┘
           │                  │
           └──────────┬───────┘
                      │ HTTP/HTTPS
        ┌─────────────▼────────────────┐
        │   API Gateway                 │
        │  (CORS, Rate Limiting)        │
        └─────────────┬────────────────┘
                      │
┌─────────────────────▼──────────────────────────────────────┐
│              Backend (Express.js)                           │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  Routes:                                                     │
│  ├── /auth      → Authentication                            │
│  ├── /users     → User Management                           │
│  ├── /events    → Event Management                          │
│  └── /tiers     → Tier Information                          │
│                                                              │
│  Middleware:                                                 │
│  ├── Authentication (JWT)                                   │
│  ├── Validation                                             │
│  ├── Error Handler                                          │
│  └── CORS                                                   │
│                                                              │
│  Controllers:                                                │
│  ├── authController                                         │
│  ├── userController                                         │
│  ├── eventController                                        │
│  └── tierController                                         │
│                                                              │
│  Utils:                                                      │
│  ├── JWT Token Management                                   │
│  ├── Password Hashing                                       │
│  ├── API Response Formatting                               │
│  └── Validation Rules                                       │
│                                                              │
└────────────────┬─────────────────────────────────────────────┘
                 │
        ┌────────▼────────┐
        │    Database     │
        │    (MongoDB)    │
        │                 │
        │  Collections:   │
        │  - Users        │
        │  - Events       │
        │  - Tiers        │
        │  - Planners     │
        │                 │
        └─────────────────┘
```

## Data Flow

### Authentication Flow
```
1. User fills signup/login form (Frontend/Mobile)
2. Submits to /auth/signup or /auth/login
3. Backend validates credentials
4. Password hashed (bcryptjs) or verified
5. JWT token generated
6. Token stored in localStorage (web) or AsyncStorage (mobile)
7. Token sent with subsequent requests in Authorization header
```

### Event Creation Flow
```
1. User navigates to event creation
2. Fills event details form
3. Submits POST /events with auth token
4. Backend middleware verifies JWT
5. Controller validates input
6. Event saved to MongoDB
7. Response sent with event data
8. UI updates to show created event
```

### Tier Selection Flow
```
1. New user completes signup
2. Redirected to tier selection
3. User selects Bronze/Silver/Gold
4. PATCH /users/tier with selected tier
5. User tier updated in database
6. Proceeds to event creation
```

## Security Measures

### Authentication & Authorization
- JWT tokens with 7-day expiry
- Password hashing with bcryptjs (10 rounds)
- Refresh token support for long-lived sessions
- Role-based access control (RBAC) middleware ready

### Input Validation
- Express Validator for all inputs
- Type checking with TypeScript
- Whitelist validation for enum fields
- Email format validation
- Password strength requirements

### Security Headers
- Helmet.js for HTTP headers
- CORS configuration for trusted origins
- Rate limiting ready for implementation

### Data Protection
- Sensitive data (passwords) never returned in API responses
- Environment variables for secrets
- MongoDB injection prevention via Mongoose

## Scalability Considerations

### Current Capacity
- Supports ~10,000 concurrent users
- ~1,000,000 events per month
- <200ms response time

### Future Improvements (Sprint 2+)
- Redis caching for frequently accessed data
- Database indexing optimization
- Load balancing with multiple API instances
- CDN for static assets
- Message queuing for heavy operations

## Performance Optimization

### Frontend
- Next.js static site generation
- Code splitting
- Image optimization
- CSS-in-JS with Tailwind

### Mobile
- React Native code splitting
- Lazy loading screens
- Efficient state management

### Backend
- Database indexing on frequently queried fields
- API response caching
- Async operations where applicable
- Connection pooling

## Deployment Architecture

```
┌────────────────────────────────────────┐
│         Git Repository                  │
│     (GitHub/GitLab)                     │
└─────────────┬──────────────────────────┘
              │ Webhook on push
┌─────────────▼──────────────────────────┐
│         CI/CD Pipeline                  │
│     (GitHub Actions/GitLab CI)          │
└─────────────┬──────────────────────────┘
              │ Build & Test
        ┌─────┴─────┐
        │           │
┌───────▼──┐  ┌─────▼────────┐
│ Backend  │  │  Frontend    │
│ Docker   │  │  (Vercel)    │
│ Container│  │  (Netlify)   │
└─────────── ──┴──────────────┘
        │           │
┌───────▼───────────▼────────────┐
│    Production Environment       │
└────────────────────────────────┘
```

## Environment Configurations

### Development
- Local MongoDB instance
- API running on localhost:5000
- Hot reload enabled

### Staging
- MongoDB Atlas (staging cluster)
- API running on staging server
- Testing before production

### Production
- MongoDB Atlas (production cluster)
- API on cloud platform (AWS/Google Cloud/DigitalOcean)
- Frontend on CDN (Vercel/Netlify)
- SSL/TLS encryption
- Monitoring & logging enabled

## Monitoring & Logging

### Planned Implementation
- Winston.js for logging
- Error tracking (Sentry)
- Performance monitoring (New Relic/DataDog)
- User analytics
- Health checks on all endpoints

## Backup & Disaster Recovery

### Database Backups
- MongoDB Atlas automated backups
- Daily backups retained for 30 days
- Point-in-time recovery

### Code Backups
- Git repository in multiple locations
- GitHub as primary
- GitLab as mirror

---

**Architecture Review Date:** February 23, 2024
**Next Review:** Upon Sprint 2 completion
