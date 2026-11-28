import { Router } from 'express';
import {
  getEducations,
  createEducation,
  updateEducation,
  deleteEducation,
} from '../controllers/education.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createEducationSchema, updateEducationSchema } from '../validators/portfolio.validator';

const router = Router();

// Public routes
router.get('/', getEducations);

// Protected admin routes
router.post('/', authenticate, requireAdmin, validateRequest(createEducationSchema), createEducation);
router.put('/:id', authenticate, requireAdmin, validateRequest(updateEducationSchema), updateEducation);
router.delete('/:id', authenticate, requireAdmin, deleteEducation);

export default router;
