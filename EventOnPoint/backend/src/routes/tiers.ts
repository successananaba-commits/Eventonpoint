import { Router } from 'express';
import { getTiers, getTier } from '../controllers/tierController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/', getTiers);

router.get('/:id', getTier);

export default router;
