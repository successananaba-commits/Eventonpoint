import { Router } from 'express';
import { body } from 'express-validator';
import {
  generateReport,
  getReport,
  submitFeedback,
  getReports,
  getLoyaltyPoints,
} from '../controllers/reportController';
import { authMiddleware } from '../middleware/auth';
import { validationMiddleware } from '../middleware/validation';

const router = Router();

router.use(authMiddleware);

router.post(
  '/',
  [
    body('eventId').notEmpty(),
  ],
  validationMiddleware,
  generateReport
);

router.get('/', getReports);

router.get('/events/:eventId', getReport);

router.post(
  '/:eventId/feedback',
  [
    body('overallRating').isInt({ min: 1, max: 5 }),
  ],
  validationMiddleware,
  submitFeedback
);

router.get('/loyalty/points', getLoyaltyPoints);

export default router;
