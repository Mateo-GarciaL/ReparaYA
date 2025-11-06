import Joi from 'joi';

/**
 * FR-011: Create reservation validation
 */
export const createReservationSchema = Joi.object({
  serviceId: Joi.string().uuid().required(),
  addressId: Joi.string().uuid().required(),
  startAt: Joi.date().iso().greater('now').required(),
  notes: Joi.string().max(500).optional()
});
