import { prisma } from '../config/database.js';
import { reservationRepository } from '../repositories/reservation.repository.js';
import { logger } from '../utils/logger.js';

/**
 * Webhook service
 * Sprint 4: FR-012
 */
export const webhookService = {
  /**
   * FR-012: Handle Stripe events
   */
  async handleStripeEvent(event) {
    // Idempotency: Check if event already processed
    const existingEvent = await prisma.stripeEvent.findUnique({
      where: { eventId: event.id }
    });

    if (existingEvent) {
      logger.info(`Stripe event ${event.id} already processed`);
      return;
    }

    // Store event for idempotency
    await prisma.stripeEvent.create({
      data: {
        eventId: event.id,
        eventType: event.type,
        processed: true
      }
    });

    // Handle different event types
    switch (event.type) {
      case 'checkout.session.completed':
        await this.handleCheckoutCompleted(event.data.object);
        break;

      case 'payment_intent.payment_failed':
        await this.handlePaymentFailed(event.data.object);
        break;

      case 'transfer.created':
        logger.info('Transfer created:', event.data.object.id);
        break;

      case 'payout.paid':
        logger.info('Payout paid:', event.data.object.id);
        break;

      default:
        logger.warn(`Unhandled Stripe event type: ${event.type}`);
    }
  },

  /**
   * Handle successful checkout (anticipo payment)
   */
  async handleCheckoutCompleted(session) {
    const { reservationId, clientId, paymentType } = session.metadata;

    logger.info(`Checkout completed for reservation ${reservationId}`);

    // Update reservation status to ON_ROUTE
    await reservationRepository.update(reservationId, {
      status: 'ON_ROUTE'
    });

    // Create payment record
    await prisma.payment.create({
      data: {
        reservationId,
        stripePaymentIntentId: session.payment_intent,
        type: paymentType,
        amount: session.amount_total / 100, // Convert from cents
        status: 'SUCCEEDED'
      }
    });

    // TODO: Send notification to contractor
    logger.info(`Reservation ${reservationId} status updated to ON_ROUTE`);
  },

  /**
   * Handle failed payment
   */
  async handlePaymentFailed(paymentIntent) {
    logger.error('Payment failed:', paymentIntent.id);
    // TODO: Notify client and update reservation status
  }
};
