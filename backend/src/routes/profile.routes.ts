import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/profile.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { updateProfileSchema } from '../validators/profile.validator';

const router = Router();

// Public route to view developer profile
router.get('/', getProfile);

// Protected admin route to update developer profile
router.put('/', authenticate, requireAdmin, validateRequest(updateProfileSchema), updateProfile);

export default router;
