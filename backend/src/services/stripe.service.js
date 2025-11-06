import Stripe from 'stripe';
import { logger } from '../utils/logger.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/**
 * Stripe service for payments
 * Sprint 4: FR-011, FR-012
 * Sprint 6: FR-018
 */
export const stripeService = {
  /**
   * FR-011: Create Stripe Checkout Session for anticipo
   */
  async createCheckoutSession(reservationId, amount, clientId) {
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'mxn',
              product_data: {
                name: 'Advance Payment - ReparaYa Service'
              },
              unit_amount: Math.round(amount * 100) // Convert to cents
            },
            quantity: 1
          }
        ],
        mode: 'payment',
        success_url: `${process.env.FRONTEND_URL}/booking/success?reservation_id=${reservationId}`,
        cancel_url: `${process.env.FRONTEND_URL}/booking/cancel?reservation_id=${reservationId}`,
        metadata: {
          reservationId,
          clientId,
          paymentType: 'ANTICIPO'
        }
      });

      logger.info(`Stripe checkout session created: ${session.id}`);
      return session.url;
    } catch (error) {
      logger.error('Failed to create Stripe checkout session:', error);
      throw error;
    }
  },

  /**
   * FR-018: Create transfer to contractor (liquidación)
   */
  async transferToContractor(contractorStripeAccountId, amount, reservationId) {
    try {
      const transfer = await stripe.transfers.create({
        amount: Math.round(amount * 100),
        currency: 'mxn',
        destination: contractorStripeAccountId,
        metadata: {
          reservationId,
          paymentType: 'LIQUIDACION'
        }
      });

      logger.info(`Transfer created to contractor: ${transfer.id}`);
      return transfer;
    } catch (error) {
      logger.error('Failed to create transfer:', error);
      throw error;
    }
  }
};
