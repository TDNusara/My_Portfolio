import { Router } from 'express';
import {
  getAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement,
} from '../controllers/achievement.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createAchievementSchema, updateAchievementSchema } from '../validators/portfolio.validator';

const router = Router();

// Public routes
router.get('/', getAchievements);

// Protected admin routes
router.post('/', authenticate, requireAdmin, validateRequest(createAchievementSchema), createAchievement);
router.put('/:id', authenticate, requireAdmin, validateRequest(updateAchievementSchema), updateAchievement);
router.delete('/:id', authenticate, requireAdmin, deleteAchievement);

export default router;
