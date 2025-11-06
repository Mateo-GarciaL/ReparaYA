import { prisma } from '../config/database.js';

/**
 * Reservation repository
 */
export const reservationRepository = {
  /**
   * Create reservation
   */
  async create(data) {
    return prisma.reservation.create({
      data,
      include: {
        service: {
          include: {
            contractor: true
          }
        },
        client: true
      }
    });
  },

  /**
   * Find reservation by ID
   */
  async findById(id) {
    return prisma.reservation.findUnique({
      where: { id },
      include: {
        service: {
          include: {
            contractor: true,
            category: true
          }
        },
        client: true
      }
    });
  },

  /**
   * Update reservation
   */
  async update(id, data) {
    return prisma.reservation.update({
      where: { id },
      data,
      include: {
        service: {
          include: {
            contractor: true
          }
        },
        client: true
      }
    });
  },

  /**
   * Find reservations by user
   */
  async findByUser(userId, role) {
    const where = role === 'CLIENT'
      ? { clientUserId: userId }
      : { service: { contractorUserId: userId } };

    return prisma.reservation.findMany({
      where,
      include: {
        service: {
          include: {
            contractor: true
          }
        },
        client: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }
};
