import { Router } from 'express';
import { body } from 'express-validator';
import { signup, login, logout } from '../controllers/authController';
import { validationMiddleware } from '../middleware/validation';

const router = Router();

router.post(
  '/signup',
  [
    body('email').isEmail().normalizeEmail(),
    body('firstName').notEmpty().trim().escape(),
    body('lastName').notEmpty().trim().escape(),
    body('password').isLength({ min: 8 }),
    body('role').isIn(['DIY', 'Planner', 'Corporate']),
  ],
  validationMiddleware,
  signup
);

router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ],
  validationMiddleware,
  login
);

router.post('/logout', logout);

export default router;
