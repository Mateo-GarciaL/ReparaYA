import express from 'express';
import { authController } from '../controllers/auth.controller.js';
import { validate } from '../middleware/validation.js';
import { registerSchema, loginSchema } from '../validators/auth.validators.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

// Rate limiting for login attempts
const loginLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_LOGIN_WINDOW_MS) || 60000,
  max: parseInt(process.env.RATE_LIMIT_LOGIN_MAX) || 5,
  message: 'Too many login attempts, please try again later'
});

// FR-001: User Registration
router.post('/register', validate(registerSchema), authController.register);

// FR-002: User Login
router.post('/login', loginLimiter, validate(loginSchema), authController.login);

// FR-001: Email Verification
router.get('/verify-email', authController.verifyEmail);

export default router;
