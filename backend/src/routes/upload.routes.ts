import { Router } from 'express';
import { uploadImage } from '../controllers/upload.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';

const router = Router();

// Protected admin: Upload single image
router.post('/', authenticate, requireAdmin, upload.single('image'), uploadImage);

export default router;
