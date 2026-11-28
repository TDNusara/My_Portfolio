import { Router } from 'express';
import {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} from '../controllers/experience.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createExperienceSchema, updateExperienceSchema } from '../validators/portfolio.validator';

const router = Router();

// Public routes
router.get('/', getExperiences);

// Protected admin routes
router.post('/', authenticate, requireAdmin, validateRequest(createExperienceSchema), createExperience);
router.put('/:id', authenticate, requireAdmin, validateRequest(updateExperienceSchema), updateExperience);
router.delete('/:id', authenticate, requireAdmin, deleteExperience);

export default router;
