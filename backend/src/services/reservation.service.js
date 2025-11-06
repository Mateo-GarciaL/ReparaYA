import { reservationRepository } from '../repositories/reservation.repository.js';
import { pricingService } from './pricing.service.js';
import { stripeService } from './stripe.service.js';
import { NotFoundError, AuthorizationError, ValidationError } from '../utils/errors.js';

/**
 * Reservation service
 * Sprint 4 & 5: FR-011, FR-014
 */
export const reservationService = {
  /**
   * FR-011: Create reservation and initiate Stripe checkout
   */
  async create(clientId, data) {
    const { serviceId, addressId, startAt, notes } = data;

    // TODO: Validate service exists and is available at requested time

    // Calculate pricing (B, B', P, anticipo, liquidacion)
    const pricing = await pricingService.calculatePrices(serviceId, addressId);

    // Create reservation
    const reservation = await reservationRepository.create({
      clientUserId: clientId,
      serviceId,
      addressId,
      startAt: new Date(startAt),
      notes,
      status: 'CREATED',
      ...pricing
    });

    // Create Stripe Checkout Session for anticipo
    const checkoutUrl = await stripeService.createCheckoutSession(
      reservation.id,
      pricing.anticipoAmount,
      clientId
    );

    return {
      reservationId: reservation.id,
      checkoutUrl,
      pricing
    };
  },

  /**
   * Get reservation by ID
   */
  async getById(reservationId, userId) {
    const reservation = await reservationRepository.findById(reservationId);

    if (!reservation) {
      throw new NotFoundError('Reservation');
    }

    // Check authorization (client or contractor)
    const isClient = reservation.clientUserId === userId;
    const isContractor = reservation.service.contractorUserId === userId;

    if (!isClient && !isContractor) {
      throw new AuthorizationError('You can only view your own reservations');
    }

    return reservation;
  },

  /**
   * FR-014: Update reservation status (with state machine)
   */
  async updateStatus(reservationId, contractorId, newStatus) {
    const reservation = await reservationRepository.findById(reservationId);

    if (!reservation) {
      throw new NotFoundError('Reservation');
    }

    // Check contractor ownership
    if (reservation.service.contractorUserId !== contractorId) {
      throw new AuthorizationError('Only the contractor can update status');
    }

    // Validate state transition (FR-013)
    const validTransitions = {
      ON_ROUTE: ['ON_SITE'],
      ON_SITE: ['IN_PROGRESS'],
      IN_PROGRESS: ['COMPLETED']
    };

    const allowedStates = validTransitions[reservation.status];
    if (!allowedStates || !allowedStates.includes(newStatus)) {
      throw new ValidationError(
        `Cannot transition from ${reservation.status} to ${newStatus}`
      );
    }

    // Update status
    const updated = await reservationRepository.update(reservationId, {
      status: newStatus
    });

    // TODO: Send notification to client

    // TODO: If completed, schedule liquidación (FR-018)

    return updated;
  },

  /**
   * FR-022: Open dispute
   */
  async openDispute(reservationId, userId, data) {
    // TODO: Implement dispute logic
    throw new Error('Not implemented yet');
  }
};
