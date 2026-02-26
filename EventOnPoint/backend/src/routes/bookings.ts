import { Router } from 'express';
import { body } from 'express-validator';
import {
  createBooking,
  getBookings,
  getBooking,
  updateBookingStatus,
  rateBooking,
} from '../controllers/bookingController';
import { authMiddleware } from '../middleware/auth';
import { validationMiddleware } from '../middleware/validation';

const router = Router();

router.use(authMiddleware);

router.post(
  '/',
  [
    body('eventId').notEmpty(),
    body('vendorId').notEmpty(),
    body('bookedDate').isISO8601(),
    body('cost').isFloat({ min: 0 }),
  ],
  validationMiddleware,
  createBooking
);

router.get('/', getBookings);

router.get('/:id', getBooking);

router.patch('/:id/status', updateBookingStatus);

router.post('/:id/rate', rateBooking);

export default router;
