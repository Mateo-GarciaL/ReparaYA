import { prisma } from '../config/database.js';
import { NotFoundError } from '../utils/errors.js';

/**
 * Admin service
 * Sprint 7: FR-020, FR-021, FR-022, FR-023
 */
export const adminService = {
  /**
   * FR-023: Get dashboard metrics
   */
  async getDashboardMetrics() {
    // TODO: Implement aggregate queries
    // - Total users (clients, contractors)
    // - Total services
    // - Reservations by status
    // - GMV (Gross Merchandise Value)
    // - Average rating
    // - etc.

    return {
      users: {
        total: 0,
        clients: 0,
        contractors: 0
      },
      services: {
        total: 0,
        active: 0
      },
      reservations: {
        total: 0,
        byStatus: {}
      },
      gmv: 0
    };
  },

  /**
   * FR-021: List users
   */
  async listUsers(query) {
    // TODO: Implement user listing with filters
    return [];
  },

  /**
   * FR-021: Block user
   */
  async blockUser(userId, adminId, reason) {
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) {
      throw new NotFoundError('User');
    }

    // Block user
    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        blocked: true,
        blockReason: reason
      }
    });

    // Deactivate all services by this user
    await prisma.service.updateMany({
      where: { contractorUserId: userId },
      data: { active: false }
    });

    // TODO: Log to admin_audit_log

    return updated;
  },

  /**
   * FR-020: List reviews
   */
  async listReviews(query) {
    // TODO: Implement review listing
    return [];
  },

  /**
   * FR-020: Remove review
   */
  async removeReview(reviewId, adminId, reason) {
    const review = await prisma.review.findUnique({ where: { id: reviewId } });

    if (!review) {
      throw new NotFoundError('Review');
    }

    const updated = await prisma.review.update({
      where: { id: reviewId },
      data: {
        status: 'REMOVED_BY_ADMIN',
        removedReason: reason
      }
    });

    // TODO: Recalculate contractor's rating_avg
    // TODO: Log to admin_audit_log

    return updated;
  },

  /**
   * FR-022: List disputes
   */
  async listDisputes(query) {
    // TODO: Implement dispute listing
    return [];
  },

  /**
   * FR-022: Resolve dispute
   */
  async resolveDispute(disputeId, adminId, data) {
    // TODO: Implement dispute resolution logic
    // - If UPHOLD_CLIENT: Process Stripe refund
    // - If UPHOLD_CONTRACTOR: Trigger liquidación
    // - Log to admin_audit_log
    // - Notify both parties
    throw new Error('Not implemented yet');
  }
};
