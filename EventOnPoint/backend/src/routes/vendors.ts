import { Router } from 'express';
import { body } from 'express-validator';
import {
  createVendor,
  getVendors,
  getVendor,
  updateVendor,
  deleteVendor,
  searchVendors,
} from '../controllers/vendorController';
import { authMiddleware } from '../middleware/auth';
import { validationMiddleware } from '../middleware/validation';

const router = Router();

// Public endpoint (no auth required)
router.get('/search', searchVendors);

router.use(authMiddleware);

router.post(
  '/',
  [
    body('name').notEmpty().trim(),
    body('category').isIn(['MC', 'Hall', 'Catering', 'Décor', 'Security', 'Photography', 'Music', 'Transportation']),
    body('tier').isArray(),
    body('priceRange.min').isFloat({ min: 0 }),
    body('priceRange.max').isFloat({ min: 0 }),
  ],
  validationMiddleware,
  createVendor
);

router.get('/', getVendors);

router.get('/:id', getVendor);

router.patch('/:id', updateVendor);

router.delete('/:id', deleteVendor);

export default router;
