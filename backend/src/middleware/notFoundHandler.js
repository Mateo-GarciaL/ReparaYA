import { NotFoundError } from '../utils/errors.js';

/**
 * 404 handler for undefined routes
 */
export const notFoundHandler = (req, res, next) => {
  next(new NotFoundError(`Route ${req.originalUrl}`));
};
