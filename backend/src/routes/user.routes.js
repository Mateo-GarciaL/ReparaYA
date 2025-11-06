import express from 'express';
import { userController } from '../controllers/user.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { updateProfileSchema, updateContractorProfileSchema } from '../validators/user.validators.js';

const router = express.Router();

// FR-003: Get current user profile
router.get('/me', authenticate, userController.getProfile);

// FR-003: Update user profile
router.patch('/me', authenticate, validate(updateProfileSchema), userController.updateProfile);

// FR-004: Get contractor profile
router.get('/me/contractor', authenticate, authorize('CONTRACTOR'), userController.getContractorProfile);

// FR-004: Update contractor profile
router.patch('/me/contractor', authenticate, authorize('CONTRACTOR'), validate(updateContractorProfileSchema), userController.updateContractorProfile);

export default router;
