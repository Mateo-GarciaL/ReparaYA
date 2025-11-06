import { messageRepository } from '../repositories/message.repository.js';
import { reservationRepository } from '../repositories/reservation.repository.js';
import { redis } from '../config/redis.js';
import { NotFoundError, AuthorizationError } from '../utils/errors.js';

/**
 * Message service with hot/cold storage pattern
 * Sprint 5: FR-015
 */
export const messageService = {
  /**
   * FR-015: Get messages (hot storage from Redis, cold from PostgreSQL)
   */
  async getMessages(reservationId, userId, beforeTimestamp) {
    // Verify reservation exists and user is participant
    const reservation = await reservationRepository.findById(reservationId);

    if (!reservation) {
      throw new NotFoundError('Reservation');
    }

    const isParticipant =
      reservation.clientUserId === userId ||
      reservation.service.contractorUserId === userId;

    if (!isParticipant) {
      throw new AuthorizationError('You can only view messages for your own reservations');
    }

    // If no pagination, fetch from hot storage (Redis)
    if (!beforeTimestamp) {
      const hotMessages = await this.getHotMessages(reservationId);

      if (hotMessages && hotMessages.length > 0) {
        return hotMessages;
      }

      // Fallback to cold storage if hot is empty
      return this.getColdMessages(reservationId, 10);
    }

    // If paginating, fetch from cold storage (PostgreSQL)
    return this.getColdMessages(reservationId, 20, beforeTimestamp);
  },

  /**
   * Get hot messages from Redis
   */
  async getHotMessages(reservationId) {
    const key = `chat:${reservationId}`;

    try {
      const messages = await redis.lrange(key, 0, 9); // Get last 10 messages
      return messages.map(msg => JSON.parse(msg));
    } catch (error) {
      return null;
    }
  },

  /**
   * Get cold messages from PostgreSQL
   */
  async getColdMessages(reservationId, limit = 20, beforeTimestamp) {
    return messageRepository.findByReservation(reservationId, limit, beforeTimestamp);
  },

  /**
   * FR-015: Send message (write to both hot and cold storage)
   */
  async sendMessage(reservationId, userId, content) {
    // Verify reservation and participation
    const reservation = await reservationRepository.findById(reservationId);

    if (!reservation) {
      throw new NotFoundError('Reservation');
    }

    const isParticipant =
      reservation.clientUserId === userId ||
      reservation.service.contractorUserId === userId;

    if (!isParticipant) {
      throw new AuthorizationError('You can only send messages for your own reservations');
    }

    // Write to cold storage (PostgreSQL)
    const message = await messageRepository.create({
      reservationId,
      senderUserId: userId,
      content
    });

    // Write to hot storage (Redis)
    await this.pushToHotStorage(reservationId, message);

    // TODO: Send real-time notification (SSE/WebSocket)
    // TODO: Send email notification if user offline

    return message;
  },

  /**
   * Push message to Redis hot storage
   */
  async pushToHotStorage(reservationId, message) {
    const key = `chat:${reservationId}`;
    const ttlDays = parseInt(process.env.REDIS_TTL_DAYS) || 7;

    try {
      // Add message to list
      await redis.lpush(key, JSON.stringify(message));

      // Keep only last 20 messages
      await redis.ltrim(key, 0, 19);

      // Set TTL
      await redis.expire(key, ttlDays * 24 * 60 * 60);
    } catch (error) {
      // Don't fail if Redis is down, data is in PostgreSQL
      console.error('Failed to push to Redis:', error);
    }
  }
};
