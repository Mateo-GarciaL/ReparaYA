import { prisma } from '../config/database.js';

/**
 * Message repository (cold storage)
 */
export const messageRepository = {
  /**
   * Create message
   */
  async create(data) {
    return prisma.message.create({
      data,
      include: {
        sender: {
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
   * Find messages by reservation
   */
  async findByReservation(reservationId, limit = 20, beforeTimestamp) {
    const where = { reservationId };

    if (beforeTimestamp) {
      where.createdAt = {
        lt: new Date(beforeTimestamp)
      };
    }

    return prisma.message.findMany({
      where,
      take: limit,
      orderBy: {
        createdAt: 'desc'
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            profilePhotoUrl: true
          }
        }
      }
    });
  }
};
