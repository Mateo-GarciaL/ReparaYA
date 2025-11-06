import { asyncHandler } from '../utils/asyncHandler.js';
import { messageService } from '../services/message.service.js';

/**
 * Message controllers
 * Sprint 5: FR-015
 */
export const messageController = {
  /**
   * FR-015: Get messages for a reservation (hot/cold storage)
   * GET /api/messages/reservations/:reservationId?before=...
   */
  getMessages: asyncHandler(async (req, res) => {
    const { reservationId } = req.params;
    const { before } = req.query;

    const messages = await messageService.getMessages(
      reservationId,
      req.user.id,
      before
    );

    res.status(200).json({
      success: true,
      data: messages
    });
  }),

  /**
   * FR-015: Send message
   * POST /api/messages/reservations/:reservationId
   */
  sendMessage: asyncHandler(async (req, res) => {
    const { reservationId } = req.params;
    const { content } = req.body;

    const message = await messageService.sendMessage(
      reservationId,
      req.user.id,
      content
    );

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: message
    });
  })
};
