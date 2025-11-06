import { ValidationError } from '../utils/errors.js';

/**
 * Middleware to validate request body/query/params using Joi schemas
 * @param {Object} schema - Joi validation schema
 * @param {String} source - Source to validate ('body', 'query', 'params')
 */
export const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(', ');
      throw new ValidationError(errorMessage);
    }

    // Replace request data with validated and sanitized data
    req[source] = value;
    next();
  };
};
