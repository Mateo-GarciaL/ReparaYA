import { asyncHandler } from '../utils/asyncHandler.js';
import { reservationService } from '../services/reservation.service.js';

/**
 * Reservation controllers
 * Sprint 4: FR-011
 * Sprint 5: FR-014
 */
export const reservationController = {
  /**
   * FR-011: Create reservation and initiate payment
   * POST /api/reservations
   */
  create: asyncHandler(async (req, res) => {
    const result = await reservationService.create(req.user.id, req.body);

    res.status(201).json({
      success: true,
      message: 'Reservation created successfully',
      data: result
    });
  }),

  /**
   * Get reservation by ID
   * GET /api/reservations/:id
   */
  getById: asyncHandler(async (req, res) => {
    const reservation = await reservationService.getById(
      req.params.id,
      req.user.id
    );

    res.status(200).json({
      success: true,
      data: reservation
    });
  }),

  /**
   * FR-014: Mark reservation as on-site
   * PATCH /api/reservations/:id/mark-on-site
   */
  markOnSite: asyncHandler(async (req, res) => {
    const reservation = await reservationService.updateStatus(
      req.params.id,
      req.user.id,
      'ON_SITE'
    );

    res.status(200).json({
      success: true,
      message: 'Reservation marked as on-site',
      data: reservation
    });
  }),

  /**
   * FR-014: Mark reservation as in-progress
   * PATCH /api/reservations/:id/mark-in-progress
   */
  markInProgress: asyncHandler(async (req, res) => {
    const reservation = await reservationService.updateStatus(
      req.params.id,
      req.user.id,
      'IN_PROGRESS'
    );

    res.status(200).json({
      success: true,
      message: 'Reservation marked as in-progress',
      data: reservation
    });
  }),

  /**
   * FR-014: Mark reservation as completed
   * PATCH /api/reservations/:id/mark-completed
   */
  markCompleted: asyncHandler(async (req, res) => {
    const reservation = await reservationService.updateStatus(
      req.params.id,
      req.user.id,
      'COMPLETED'
    );

    res.status(200).json({
      success: true,
      message: 'Reservation marked as completed',
      data: reservation
    });
  }),

  /**
   * FR-022: Open dispute
   * POST /api/reservations/:id/dispute
   */
  openDispute: asyncHandler(async (req, res) => {
    const dispute = await reservationService.openDispute(
      req.params.id,
      req.user.id,
      req.body
    );

    res.status(201).json({
      success: true,
      message: 'Dispute opened successfully',
      data: dispute
    });
  })
};
