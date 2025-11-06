import Joi from 'joi';

/**
 * FR-015: Send message validation
 */
export const sendMessageSchema = Joi.object({
  content: Joi.string().min(1).max(1000).required()
});
