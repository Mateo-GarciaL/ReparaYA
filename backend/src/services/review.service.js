import { reviewRepository } from '../repositories/review.repository.js';
import { reservationRepository } from '../repositories/reservation.repository.js';
import { ValidationError, NotFoundError, ConflictError } from '../utils/errors.js';

/**
 * Review service
 * Sprint 6: FR-017
 */
export const reviewService = {
  /**
   * FR-017: Create review
   */
  async create(clientId, data) {
    const { reservationId, stars, comment } = data;

    // Verify reservation exists
    const reservation = await reservationRepository.findById(reservationId);

    if (!reservation) {
      throw new NotFoundError('Reservation');
    }

    // Verify client owns the reservation
    if (reservation.clientUserId !== clientId) {
      throw new ValidationError('You can only review your own reservations');
    }

    // Verify reservation is completed
    if (reservation.status !== 'COMPLETED') {
      throw new ValidationError('You can only review completed reservations');
    }

    // Check if review already exists
    const existingReview = await reviewRepository.findByReservation(reservationId);
    if (existingReview) {
      throw new ConflictError('Review already exists for this reservation');
    }

    // Create review
    const review = await reviewRepository.create({
      reservationId,
      clientUserId: clientId,
      contractorUserId: reservation.service.contractorUserId,
      serviceId: reservation.serviceId,
      stars,
      comment,
      status: 'ACTIVE'
    });

    // TODO: Trigger background job to recalculate contractor's rating_avg

    // TODO: Send notification to contractor

    return review;
  },

  /**
   * Get reviews for a contractor
   */
  async getByContractor(contractorId) {
    return reviewRepository.findByContractor(contractorId);
  },

  /**
   * Get reviews for a service
   */
  async getByService(serviceId) {
    return reviewRepository.findByService(serviceId);
  }
};
