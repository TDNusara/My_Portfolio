import { Router } from 'express';
import {
  getCertifications,
  createCertification,
  updateCertification,
  deleteCertification,
} from '../controllers/certification.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { createCertificationSchema, updateCertificationSchema } from '../validators/portfolio.validator';

const router = Router();

// Public routes
router.get('/', getCertifications);

// Protected admin routes
router.post('/', authenticate, requireAdmin, validateRequest(createCertificationSchema), createCertification);
router.put('/:id', authenticate, requireAdmin, validateRequest(updateCertificationSchema), updateCertification);
router.delete('/:id', authenticate, requireAdmin, deleteCertification);

export default router;
