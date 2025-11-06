import express from 'express';
import { webhookController } from '../controllers/webhook.controller.js';

const router = express.Router();

// FR-012: Stripe webhook endpoint
router.post('/stripe', webhookController.handleStripe);

export default router;
