import { logger } from '../utils/logger.js';
import { AppError } from '../utils/errors.js';

/**
 * Global error handling middleware
 */
export const errorHandler = (err, req, res, next) => {
  const requestId = req.requestId;

  // Default error values
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Log error with request context
  logger.error({
    requestId,
    error: {
      message: err.message,
      stack: err.stack,
      statusCode
    },
    path: req.path,
    method: req.method
  });

  // Don't leak error details in production
  if (process.env.NODE_ENV === 'production' && !err.isOperational) {
    message = 'An unexpected error occurred';
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      requestId,
      ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
    }
  });
};
