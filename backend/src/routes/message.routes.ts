import { Router } from 'express';
import {
  createMessage,
  getMessages,
  markMessageAsRead,
  deleteMessage,
} from '../controllers/message.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createMessageSchema } from '../validators/portfolio.validator';

const router = Router();

// Public: Contact form submission
router.post('/', validateRequest(createMessageSchema), createMessage);

// Protected admin: Manage messages
router.get('/', authenticate, requireAdmin, getMessages);
router.patch('/:id/read', authenticate, requireAdmin, markMessageAsRead);
router.delete('/:id', authenticate, requireAdmin, deleteMessage);

export default router;
