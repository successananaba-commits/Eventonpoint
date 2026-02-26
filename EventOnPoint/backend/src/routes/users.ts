import { Router } from 'express';
import { body } from 'express-validator';
import {
  getProfile,
  updateProfile,
  updateRole,
  updateTier,
} from '../controllers/userController';
import { authMiddleware } from '../middleware/auth';
import { validationMiddleware } from '../middleware/validation';

const router = Router();

router.use(authMiddleware);

router.get('/profile', getProfile);

router.patch(
  '/profile',
  [
    body('firstName').optional().trim().escape(),
    body('lastName').optional().trim().escape(),
    body('phone').optional().trim(),
    body('bio').optional().trim().escape(),
  ],
  validationMiddleware,
  updateProfile
);

router.patch(
  '/role',
  [
    body('role').isIn(['DIY', 'Planner', 'Corporate']),
  ],
  validationMiddleware,
  updateRole
);

router.patch(
  '/tier',
  [
    body('tier').isIn(['Bronze', 'Silver', 'Gold']),
  ],
  validationMiddleware,
  updateTier
);

export default router;
