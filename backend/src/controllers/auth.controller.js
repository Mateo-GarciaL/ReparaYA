import { asyncHandler } from '../utils/asyncHandler.js';
import { authService } from '../services/auth.service.js';

/**
 * Authentication controllers
 * Sprint 1: FR-001, FR-002
 */
export const authController = {
  /**
   * FR-001: Register new user
   * POST /api/auth/register
   */
  register: asyncHandler(async (req, res) => {
    const result = await authService.register(req.body);

    res.status(201).json({
      success: true,
      message: 'Registration successful. Please check your email to verify your account.',
      data: result
    });
  }),

  /**
   * FR-002: User login
   * POST /api/auth/login
   */
  login: asyncHandler(async (req, res) => {
    const result = await authService.login(req.body);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result
    });
  }),

  /**
   * FR-001: Verify email address
   * GET /api/auth/verify-email?token=xxx
   */
  verifyEmail: asyncHandler(async (req, res) => {
    const { token } = req.query;
    await authService.verifyEmail(token);

    res.status(200).json({
      success: true,
      message: 'Email verified successfully'
    });
  })
};
