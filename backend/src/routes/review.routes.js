import express from 'express';
import { reviewController } from '../controllers/review.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { createReviewSchema } from '../validators/review.validators.js';

const router = express.Router();

// FR-017: Create review (Client only)
router.post('/', authenticate, authorize('CLIENT'), validate(createReviewSchema), reviewController.create);

// Get reviews for a contractor
router.get('/contractor/:contractorId', reviewController.getByContractor);

// Get reviews for a service
router.get('/service/:serviceId', reviewController.getByService);

export default router;
