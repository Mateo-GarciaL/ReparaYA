import { asyncHandler } from '../utils/asyncHandler.js';
import { prisma } from '../config/database.js';
import { redis } from '../config/redis.js';

/**
 * Health check endpoint for ALB and monitoring
 */
export const healthController = {
  check: asyncHandler(async (req, res) => {
    const health = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      checks: {}
    };

    // Database check
    try {
      await prisma.$queryRaw`SELECT 1`;
      health.checks.database = 'ok';
    } catch (error) {
      health.checks.database = 'error';
      health.status = 'unhealthy';
    }

    // Redis check
    try {
      await redis.ping();
      health.checks.redis = 'ok';
    } catch (error) {
      health.checks.redis = 'error';
      health.status = 'degraded';
    }

    const statusCode = health.status === 'healthy' ? 200 : 503;
    res.status(statusCode).json(health);
  })
};
