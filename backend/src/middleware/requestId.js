import { v4 as uuidv4 } from 'uuid';

/**
 * Middleware to add X-Request-ID to all requests for tracing
 */
export const requestIdMiddleware = (req, res, next) => {
  const requestId = req.headers['x-request-id'] || uuidv4();
  req.requestId = requestId;
  res.setHeader('X-Request-ID', requestId);
  next();
};
