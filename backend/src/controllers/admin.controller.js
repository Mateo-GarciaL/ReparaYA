import { asyncHandler } from '../utils/asyncHandler.js';
import { adminService } from '../services/admin.service.js';

/**
 * Admin controllers
 * Sprint 7: FR-020, FR-021, FR-022, FR-023
 */
export const adminController = {
  /**
   * FR-023: Get admin dashboard metrics
   * GET /api/admin/dashboard
   */
  getDashboard: asyncHandler(async (req, res) => {
    const metrics = await adminService.getDashboardMetrics();

    res.status(200).json({
      success: true,
      data: metrics
    });
  }),

  /**
   * FR-021: List users
   * GET /api/admin/users
   */
  listUsers: asyncHandler(async (req, res) => {
    const users = await adminService.listUsers(req.query);

    res.status(200).json({
      success: true,
      data: users
    });
  }),

  /**
   * FR-021: Block user
   * PATCH /api/admin/users/:id/block
   */
  blockUser: asyncHandler(async (req, res) => {
    const user = await adminService.blockUser(
      req.params.id,
      req.user.id,
      req.body.reason
    );

    res.status(200).json({
      success: true,
      message: 'User blocked successfully',
      data: user
    });
  }),

  /**
   * FR-020: List reviews for moderation
   * GET /api/admin/reviews
   */
  listReviews: asyncHandler(async (req, res) => {
    const reviews = await adminService.listReviews(req.query);

    res.status(200).json({
      success: true,
      data: reviews
    });
  }),

  /**
   * FR-020: Remove review
   * PATCH /api/admin/reviews/:id/remove
   */
  removeReview: asyncHandler(async (req, res) => {
    const review = await adminService.removeReview(
      req.params.id,
      req.user.id,
      req.body.reason
    );

    res.status(200).json({
      success: true,
      message: 'Review removed successfully',
      data: review
    });
  }),

  /**
   * FR-022: List disputes
   * GET /api/admin/disputes
   */
  listDisputes: asyncHandler(async (req, res) => {
    const disputes = await adminService.listDisputes(req.query);

    res.status(200).json({
      success: true,
      data: disputes
    });
  }),

  /**
   * FR-022: Resolve dispute
   * PATCH /api/admin/disputes/:id/resolve
   */
  resolveDispute: asyncHandler(async (req, res) => {
    const dispute = await adminService.resolveDispute(
      req.params.id,
      req.user.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Dispute resolved successfully',
      data: dispute
    });
  })
};
