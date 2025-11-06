import Joi from 'joi';

/**
 * FR-017: Create review validation
 */
export const createReviewSchema = Joi.object({
  reservationId: Joi.string().uuid().required(),
  stars: Joi.number().integer().min(1).max(5).required(),
  comment: Joi.string().max(500).optional().allow('')
});
