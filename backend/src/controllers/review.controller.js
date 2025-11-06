import { asyncHandler } from '../utils/asyncHandler.js';
import { reviewService } from '../services/review.service.js';

/**
 * Review controllers
 * Sprint 6: FR-017
 */
export const reviewController = {
  /**
   * FR-017: Create review
   * POST /api/reviews
   */
  create: asyncHandler(async (req, res) => {
    const review = await reviewService.create(req.user.id, req.body);

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      data: review
    });
  }),

  /**
   * Get reviews for a contractor
   * GET /api/reviews/contractor/:contractorId
   */
  getByContractor: asyncHandler(async (req, res) => {
    const reviews = await reviewService.getByContractor(req.params.contractorId);

    res.status(200).json({
      success: true,
      data: reviews
    });
  }),

  /**
   * Get reviews for a service
   * GET /api/reviews/service/:serviceId
   */
  getByService: asyncHandler(async (req, res) => {
    const reviews = await reviewService.getByService(req.params.serviceId);

    res.status(200).json({
      success: true,
      data: reviews
    });
  })
};
