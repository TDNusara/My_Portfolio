import { Router } from 'express';
import { getSkills, createSkill, updateSkill, deleteSkill } from '../controllers/skill.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createSkillSchema, updateSkillSchema } from '../validators/portfolio.validator';

const router = Router();

// Public routes
router.get('/', getSkills);

// Protected admin routes
router.post('/', authenticate, requireAdmin, validateRequest(createSkillSchema), createSkill);
router.put('/:id', authenticate, requireAdmin, validateRequest(updateSkillSchema), updateSkill);
router.delete('/:id', authenticate, requireAdmin, deleteSkill);

export default router;
