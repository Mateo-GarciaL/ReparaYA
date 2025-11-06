import AWS from 'aws-sdk';
import { logger } from '../utils/logger.js';

// Configure AWS CloudWatch
const cloudwatch = new AWS.CloudWatch({
  region: process.env.AWS_REGION || 'us-east-1'
});

/**
 * CloudWatch Metrics Service
 * For custom business and performance metrics (NFR)
 */
export const cloudwatchService = {
  /**
   * Put custom metric to CloudWatch
   */
  async putMetric(metricName, value, unit = 'Count') {
    const params = {
      Namespace: 'ReparaYa',
      MetricData: [
        {
          MetricName: metricName,
          Value: value,
          Unit: unit,
          Timestamp: new Date()
        }
      ]
    };

    try {
      await cloudwatch.putMetricData(params).promise();
      logger.debug(`Metric sent to CloudWatch: ${metricName} = ${value}`);
    } catch (error) {
      logger.error('Failed to send metric to CloudWatch:', error);
    }
  },

  /**
   * Track user registration
   */
  async trackUserRegistration(role) {
    await this.putMetric('user.registration.success', 1);
    await this.putMetric(`user.registration.${role.toLowerCase()}`, 1);
  },

  /**
   * Track booking creation
   */
  async trackBookingCreated(amount) {
    await this.putMetric('booking.created', 1);
    await this.putMetric('booking.gmv', amount, 'None');
  },

  /**
   * Track search latency
   */
  async trackSearchLatency(latencyMs) {
    await this.putMetric('search.latency.p95', latencyMs, 'Milliseconds');
  },

  /**
   * Track service detail latency
   */
  async trackServiceDetailLatency(latencyMs) {
    await this.putMetric('service.detail.latency.p95', latencyMs, 'Milliseconds');
  },

  /**
   * Track error rate
   */
  async trackError(errorType) {
    await this.putMetric('error.count', 1);
    await this.putMetric(`error.${errorType}`, 1);
  }
};
