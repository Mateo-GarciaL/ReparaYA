import Joi from 'joi';

/**
 * FR-003: Update profile validation
 */
export const updateProfileSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
  profilePhoto: Joi.string().optional() // Base64 or file path
});

/**
 * FR-004: Update contractor profile validation
 */
export const updateContractorProfileSchema = Joi.object({
  about: Joi.string().min(50).max(500).optional(),
  acceptsOutside: Joi.boolean().optional(),
  outsideMarkupPercent: Joi.number().valid(0, 5, 10, 15, 20).optional(),
  coverage: Joi.array().items(Joi.string()).min(1).optional()
});
