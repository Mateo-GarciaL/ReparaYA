import express from 'express';
import { serviceController } from '../controllers/service.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import {
  createServiceSchema,
  updateServiceSchema,
  serviceScheduleSchema
} from '../validators/service.validators.js';

const router = express.Router();

// FR-005: List services with filters
router.get('/', serviceController.list);

// FR-006: Search services
router.get('/search', serviceController.search);

// FR-007: Get service detail
router.get('/:id', serviceController.getById);

// FR-008: Create service (Contractor only)
router.post(
  '/',
  authenticate,
  authorize('CONTRACTOR'),
  validate(createServiceSchema),
  serviceController.create
);

// FR-009: Update service (Owner only)
router.patch(
  '/:id',
  authenticate,
  authorize('CONTRACTOR'),
  validate(updateServiceSchema),
  serviceController.update
);

// FR-010: Manage service schedule (Owner only)
router.post(
  '/:id/schedule',
  authenticate,
  authorize('CONTRACTOR'),
  validate(serviceScheduleSchema),
  serviceController.updateSchedule
);

export default router;
