import { asyncHandler } from '../utils/asyncHandler.js';
import { userService } from '../services/user.service.js';

/**
 * User profile controllers
 * Sprint 1: FR-003, FR-004
 */
export const userController = {
  /**
   * FR-003: Get current user profile
   * GET /api/users/me
   */
  getProfile: asyncHandler(async (req, res) => {
    const user = await userService.getProfile(req.user.id);

    res.status(200).json({
      success: true,
      data: user
    });
  }),

  /**
   * FR-003: Update user profile
   * PATCH /api/users/me
   */
  updateProfile: asyncHandler(async (req, res) => {
    const user = await userService.updateProfile(req.user.id, req.body);

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
  }),

  /**
   * FR-004: Get contractor profile
   * GET /api/users/me/contractor
   */
  getContractorProfile: asyncHandler(async (req, res) => {
    const profile = await userService.getContractorProfile(req.user.id);

    res.status(200).json({
      success: true,
      data: profile
    });
  }),

  /**
   * FR-004: Update contractor profile
   * PATCH /api/users/me/contractor
   */
  updateContractorProfile: asyncHandler(async (req, res) => {
    const profile = await userService.updateContractorProfile(req.user.id, req.body);

    res.status(200).json({
      success: true,
      message: 'Contractor profile updated successfully',
      data: profile
    });
  })
};
