import express from 'express';
import { adminController } from '../controllers/admin.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require ADMIN role
router.use(authenticate, authorize('ADMIN'));

// FR-023: Dashboard
router.get('/dashboard', adminController.getDashboard);

// FR-021: User management
router.get('/users', adminController.listUsers);
router.patch('/users/:id/block', adminController.blockUser);

// FR-020: Review moderation
router.get('/reviews', adminController.listReviews);
router.patch('/reviews/:id/remove', adminController.removeReview);

// FR-022: Dispute resolution
router.get('/disputes', adminController.listDisputes);
router.patch('/disputes/:id/resolve', adminController.resolveDispute);

export default router;
