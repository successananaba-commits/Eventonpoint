import { Router } from 'express';
import { body } from 'express-validator';
import {
  initiatePayment,
  verifyPayment,
  getPayments,
  createMilestonePayment,
  refundPayment,
} from '../controllers/paymentController';
import { authMiddleware } from '../middleware/auth';
import { validationMiddleware } from '../middleware/validation';

const router = Router();

router.use(authMiddleware);

router.post(
  '/initiate',
  [
    body('eventId').notEmpty(),
    body('amount').isFloat({ min: 0 }),
    body('provider').isIn(['paystack', 'flutterwave', 'opay', 'moniepoint', 'bank_transfer']),
  ],
  validationMiddleware,
  initiatePayment
);

router.post('/verify', verifyPayment);

router.get('/', getPayments);

router.post('/milestone', createMilestonePayment);

router.post('/:paymentId/refund', refundPayment);

export default router;
