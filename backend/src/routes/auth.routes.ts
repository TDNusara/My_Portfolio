import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { login, getMe, updatePassword } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validate.middleware';
import { loginSchema, updatePasswordSchema } from '../validators/auth.validator';

const router = Router();

// Strict rate limit on login attempts to block brute-force attacks
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 8,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many failed login attempts. Please try again after 15 minutes.',
  },
});

router.post('/login', loginLimiter, validateRequest(loginSchema), login);
router.get('/me', authenticate, getMe);
router.put('/password', authenticate, validateRequest(updatePasswordSchema), updatePassword);

export default router;
