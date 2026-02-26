import { Router } from 'express';
import { body } from 'express-validator';
import {
  createEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent,
} from '../controllers/eventController';
import { authMiddleware } from '../middleware/auth';
import { validationMiddleware } from '../middleware/validation';

const router = Router();

router.use(authMiddleware);

router.post(
  '/',
  [
    body('title').notEmpty().trim().escape(),
    body('eventType').isIn(['Wedding', 'Corporate', 'Birthday', 'Graduation', 'Concert', 'Conference', 'Other']),
    body('date').isISO8601(),
    body('location').notEmpty().trim(),
    body('guestCount').isInt({ min: 1 }),
    body('budget').isFloat({ min: 0 }),
  ],
  validationMiddleware,
  createEvent
);

router.get('/', getEvents);

router.get('/:id', getEvent);

router.patch('/:id', updateEvent);

router.delete('/:id', deleteEvent);

export default router;
