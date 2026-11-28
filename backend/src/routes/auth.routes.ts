import { Router } from 'express';
import { login, getMe, updatePassword } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { loginSchema, updatePasswordSchema } from '../validators/auth.validator';

const router = Router();

router.post('/login', validateRequest(loginSchema), login);
router.get('/me', authenticate, getMe);
router.put('/password', authenticate, validateRequest(updatePasswordSchema), updatePassword);

export default router;
