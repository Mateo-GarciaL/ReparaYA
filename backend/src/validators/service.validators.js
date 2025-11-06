import Joi from 'joi';

/**
 * FR-008: Create service validation
 */
export const createServiceSchema = Joi.object({
  title: Joi.string().min(10).max(100).required(),
  description: Joi.string().min(50).max(1000).required(),
  basePrice: Joi.number().positive().required(),
  categoryId: Joi.string().uuid().required(),
  estimatedHours: Joi.number().min(0.5).max(12).required(),
  photos: Joi.array().items(Joi.string()).max(5).optional()
});

/**
 * FR-009: Update service validation
 */
export const updateServiceSchema = Joi.object({
  title: Joi.string().min(10).max(100).optional(),
  description: Joi.string().min(50).max(1000).optional(),
  basePrice: Joi.number().positive().optional(),
  estimatedHours: Joi.number().min(0.5).max(12).optional(),
  active: Joi.boolean().optional(),
  photos: Joi.array().items(Joi.string()).max(5).optional()
});

/**
 * FR-010: Service schedule validation
 */
export const serviceScheduleSchema = Joi.object({
  schedule: Joi.array()
    .items(
      Joi.object({
        dayOfWeek: Joi.number().min(0).max(6).required(),
        startTime: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/).required(),
        endTime: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/).required()
      })
    )
    .required()
});
