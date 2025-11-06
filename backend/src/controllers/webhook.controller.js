import { asyncHandler } from '../utils/asyncHandler.js';
import { webhookService } from '../services/webhook.service.js';
import Stripe from 'stripe';
import { logger } from '../utils/logger.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Webhook controllers
 * Sprint 4: FR-012
 */
export const webhookController = {
  /**
   * FR-012: Handle Stripe webhooks
   * POST /api/webhooks/stripe
   */
  handleStripe: asyncHandler(async (req, res) => {
    const signature = req.headers['stripe-signature'];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event;

    try {
      // Verify webhook signature
      event = stripe.webhooks.constructEvent(
        req.body,
        signature,
        webhookSecret
      );
    } catch (err) {
      logger.error('Stripe webhook signature verification failed:', err);
      return res.status(400).json({ error: 'Invalid signature' });
    }

    // Handle the event
    try {
      await webhookService.handleStripeEvent(event);
      res.status(200).json({ received: true });
    } catch (error) {
      logger.error('Failed to process webhook:', error);
      res.status(500).json({ error: 'Webhook processing failed' });
    }
  })
};
