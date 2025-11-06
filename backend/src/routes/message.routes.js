import express from 'express';
import { messageController } from '../controllers/message.controller.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { sendMessageSchema } from '../validators/message.validators.js';

const router = express.Router();

// FR-015: Get messages for a reservation (hot/cold storage)
router.get('/reservations/:reservationId', authenticate, messageController.getMessages);

// FR-015: Send message
router.post('/reservations/:reservationId', authenticate, validate(sendMessageSchema), messageController.sendMessage);

export default router;
