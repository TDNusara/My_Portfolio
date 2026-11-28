import { Router } from 'express';
import {
  getProjects,
  getProjectByIdOrSlug,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/project.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createProjectSchema, updateProjectSchema } from '../validators/project.validator';

const router = Router();

// Public routes
router.get('/', getProjects);
router.get('/:idOrSlug', getProjectByIdOrSlug);

// Protected admin routes
router.post('/', authenticate, requireAdmin, validateRequest(createProjectSchema), createProject);
router.put('/:id', authenticate, requireAdmin, validateRequest(updateProjectSchema), updateProject);
router.delete('/:id', authenticate, requireAdmin, deleteProject);

export default router;
