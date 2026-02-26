import { Router } from 'express';
import { body } from 'express-validator';
import {
  sendMessage,
  getMessages,
  createConversation,
  getConversations,
  markAsRead,
} from '../controllers/messageController';
import { authMiddleware } from '../middleware/auth';
import { validationMiddleware } from '../middleware/validation';

const router = Router();

router.use(authMiddleware);

router.post(
  '/send',
  [
    body('eventId').notEmpty(),
    body('conversationId').notEmpty(),
    body('content').notEmpty().trim(),
  ],
  validationMiddleware,
  sendMessage
);

router.get('/messages/:conversationId', getMessages);

router.post(
  '/conversations',
  [
    body('eventId').notEmpty(),
    body('participants').isArray(),
    body('type').isIn(['user-planner', 'user-vendor', 'user-vendor-planner', 'group']),
  ],
  validationMiddleware,
  createConversation
);

router.get('/conversations', getConversations);

router.post('/read', markAsRead);

export default router;
