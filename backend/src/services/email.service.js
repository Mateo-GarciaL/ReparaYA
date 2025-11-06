import AWS from 'aws-sdk';
import { logger } from '../utils/logger.js';

// Configure AWS SES
const ses = new AWS.SES({
  region: process.env.AWS_REGION || 'us-east-1'
});

/**
 * Email service using AWS SES
 * Sprint 1: FR-001, FR-016
 */
export const emailService = {
  /**
   * Send email verification link
   */
  async sendVerificationEmail(email, token) {
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;

    const params = {
      Source: process.env.SES_FROM_EMAIL,
      Destination: {
        ToAddresses: [email]
      },
      Message: {
        Subject: {
          Data: 'Verify your ReparaYa account'
        },
        Body: {
          Html: {
            Data: `
              <h1>Welcome to ReparaYa!</h1>
              <p>Please click the link below to verify your email address:</p>
              <a href="${verificationUrl}">Verify Email</a>
              <p>This link will expire in 24 hours.</p>
            `
          }
        }
      }
    };

    try {
      await ses.sendEmail(params).promise();
      logger.info(`Verification email sent to ${email}`);
    } catch (error) {
      logger.error('Failed to send verification email:', error);
      throw error;
    }
  },

  /**
   * Send generic transactional email
   */
  async sendEmail(to, subject, htmlBody) {
    const params = {
      Source: process.env.SES_FROM_EMAIL,
      Destination: {
        ToAddresses: Array.isArray(to) ? to : [to]
      },
      Message: {
        Subject: { Data: subject },
        Body: {
          Html: { Data: htmlBody }
        }
      }
    };

    try {
      await ses.sendEmail(params).promise();
      logger.info(`Email sent to ${to}`);
    } catch (error) {
      logger.error('Failed to send email:', error);
      throw error;
    }
  }
};
