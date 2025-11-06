import express from 'express';
import { reservationController } from '../controllers/reservation.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { createReservationSchema } from '../validators/reservation.validators.js';

const router = express.Router();

// FR-011: Create reservation and initiate payment
router.post(
  '/',
  authenticate,
  authorize('CLIENT'),
  validate(createReservationSchema),
  reservationController.create
);

// Get reservation details
router.get('/:id', authenticate, reservationController.getById);

// FR-014: Update reservation status (Contractor only)
router.patch('/:id/mark-on-site', authenticate, authorize('CONTRACTOR'), reservationController.markOnSite);
router.patch('/:id/mark-in-progress', authenticate, authorize('CONTRACTOR'), reservationController.markInProgress);
router.patch('/:id/mark-completed', authenticate, authorize('CONTRACTOR'), reservationController.markCompleted);

// FR-022: Open dispute
router.post('/:id/dispute', authenticate, reservationController.openDispute);

export default router;
