import { Router } from 'express';
import { login, logout, me } from '../controllers/authController.js';
import { loginValidator } from '../validators/authValidators.js';
import { validate } from '../middleware/validate.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.post('/login', authLimiter, loginValidator, validate, login);
router.post('/logout', protect, adminOnly, logout);
router.get('/me', protect, adminOnly, me);

export default router;
