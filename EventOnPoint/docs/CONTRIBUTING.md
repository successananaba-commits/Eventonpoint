# EventOnPoint - Contributing Guide

## Development Workflow

### 1. Setup Your Environment

```bash
# Clone the repository
git clone <repository-url>
cd EventOnPoint

# Install all dependencies
cd backend && npm install
cd ../frontend && npm install
cd ../mobile && npm install
```

### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

**Branch naming conventions:**
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `refactor/` - Code refactoring
- `test/` - Test additions

### 3. Development Guidelines

#### Code Style
- Use TypeScript for all new code
- Follow ESLint rules
- Format with Prettier
- 2-space indentation

#### Naming Conventions
- camelCase for variables and functions
- PascalCase for components and classes
- UPPER_SNAKE_CASE for constants
- Descriptive, meaningful names

#### Comments & Documentation
- Document complex logic
- JSDoc comments for functions
- Update README when needed
- Add inline comments for "why", not "what"

### 4. Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# Test coverage must be >80%
npm test -- --coverage
```

### 5. Commit Guidelines

```bash
git commit -m "type: description"
```

**Commit types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `perf:` - Performance improvement
- `test:` - Test additions
- `chore:` - Maintenance

**Example:**
```bash
git commit -m "feat: add tier selection onboarding page"
git commit -m "fix: resolve authentication token expiry issue"
git commit -m "docs: update API documentation"
```

### 6. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub with:
- Clear title
- Description of changes
- Link to related issues
- Screenshots (if UI changes)

### 7. Code Review Process

- Minimum 2 approvals required
- All CI checks must pass
- No merge conflicts
- Squash commits before merge

## Sprint Workflow

### Sprint Planning (Monday)
1. Review previous sprint
2. Identify items for current sprint
3. Assign tickets to team members
4. Set acceptance criteria

### During Sprint (Daily)
1. Daily standup (15 min)
2. Update task status
3. Report blockers
4. Review code daily

### Sprint Review (Friday)
1. Demo completed features
2. Gather feedback
3. Update backlog

### Sprint Retrospective
1. What went well?
2. What could improve?
3. Action items for next sprint

## Project Structure Guidelines

### When Adding New Features

```
backend/
├── src/
│   ├── models/NewModel.ts          # Add database model
│   ├── controllers/newController.ts # Add business logic
│   ├── routes/new.ts               # Add routes
│   └── middleware/newMiddleware.ts # If needed

frontend/
├── app/[feature]/page.tsx          # Add page
├── components/NewComponent.tsx     # Add component
└── lib/useNewHook.ts              # Add custom hook

mobile/
├── src/screens/NewScreen.tsx       # Add screen
└── src/components/NewComponent.tsx # Add component
```

### Database Changes

1. Create migration file in `backend/migrations/`
2. Update models in `backend/src/models/`
3. Update types in `shared/types/index.ts`
4. Update constants in `shared/constants/index.ts`

## Common Tasks

### Adding a New API Endpoint

1. **Create Routes** (`backend/src/routes/new.ts`)
```typescript
import { Router } from 'express';
import { yourController } from '../controllers/yourController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
router.post('/', authMiddleware, yourController);
export default router;
```

2. **Create Controller** (`backend/src/controllers/yourController.ts`)
```typescript
export const yourController = async (req, res) => {
  try {
    // Your logic
    res.json(successResponse(data, 'Success'));
  } catch (error) {
    handleError(res, error);
  }
};
```

3. **Register Route** in `backend/src/index.ts`
```typescript
import newRoutes from './routes/new';
app.use('/api/new', newRoutes);
```

### Adding a Frontend Component

1. Create component: `frontend/components/MyComponent.tsx`
2. Use TypeScript for strong typing
3. Export as default
4. Add to parent component

```typescript
'use client';

import React from 'react';

interface MyComponentProps {
  title: string;
  onClick: () => void;
}

export default function MyComponent({ title, onClick }: MyComponentProps) {
  return <button onClick={onClick}>{title}</button>;
}
```

### Adding a Mobile Screen

1. Create screen in proper folder
2. Use React Native components
3. Type-safe with TypeScript
4. Add to navigation

```typescript
import React from 'react';
import { View, Text } from 'react-native';

export default function MyScreen() {
  return (
    <View>
      <Text>My Screen</Text>
    </View>
  );
}
```

## Troubleshooting

### Issues & Fixes

**Port already in use:**
```bash
# Kill process on port
lsof -ti:5000 | xargs kill -9
```

**MongoDB connection failed:**
```bash
# Check MongoDB service
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Node modules issues:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs/)
- [React Native Documentation](https://reactnative.dev/docs/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)

## Questions?

- Create an issue in the repository
- Ask in team Slack/Discord
- Check existing documentation

---

Thank you for contributing to EventOnPoint! 🚀
