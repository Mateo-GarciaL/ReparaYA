import { prisma } from '../config/database.js';

/**
 * Review repository
 */
export const reviewRepository = {
  /**
   * Create review
   */
  async create(data) {
    return prisma.review.create({
      data,
      include: {
        client: {
          select: {
            id: true,
            name: true,
            profilePhotoUrl: true
          }
        }
      }
    });
  },

  /**
   * Find review by reservation
   */
  async findByReservation(reservationId) {
    return prisma.review.findUnique({
      where: { reservationId }
    });
  },

  /**
   * Find reviews by contractor
   */
  async findByContractor(contractorId) {
    return prisma.review.findMany({
      where: {
        contractorUserId: contractorId,
        status: 'ACTIVE'
      },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            profilePhotoUrl: true
          }
        },
        service: {
          select: {
            id: true,
            title: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  },

  /**
   * Find reviews by service
   */
  async findByService(serviceId) {
    return prisma.review.findMany({
      where: {
        serviceId,
        status: 'ACTIVE'
      },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            profilePhotoUrl: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }
};
