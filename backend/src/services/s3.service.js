import AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../utils/logger.js';

// Configure AWS S3
const s3 = new AWS.S3({
  region: process.env.AWS_REGION || 'us-east-1'
});

/**
 * S3 service for file uploads
 * Sprint 1: FR-003, Sprint 3: FR-008
 */
export const s3Service = {
  /**
   * Upload profile photo to S3
   */
  async uploadProfilePhoto(userId, photoBuffer) {
    const bucket = process.env.S3_BUCKET_PROFILE_PHOTOS;
    const key = `profiles/${userId}/${uuidv4()}.jpg`;

    const params = {
      Bucket: bucket,
      Key: key,
      Body: photoBuffer,
      ContentType: 'image/jpeg',
      ACL: 'public-read'
    };

    try {
      await s3.upload(params).promise();
      const url = `https://${bucket}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
      logger.info(`Profile photo uploaded: ${url}`);
      return url;
    } catch (error) {
      logger.error('Failed to upload profile photo:', error);
      throw error;
    }
  },

  /**
   * Upload service photo to S3
   */
  async uploadServicePhoto(serviceId, photoBuffer) {
    const bucket = process.env.S3_BUCKET_SERVICE_PHOTOS;
    const key = `services/${serviceId}/${uuidv4()}.jpg`;

    const params = {
      Bucket: bucket,
      Key: key,
      Body: photoBuffer,
      ContentType: 'image/jpeg',
      ACL: 'public-read'
    };

    try {
      await s3.upload(params).promise();
      const url = `https://${bucket}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
      logger.info(`Service photo uploaded: ${url}`);
      return url;
    } catch (error) {
      logger.error('Failed to upload service photo:', error);
      throw error;
    }
  },

  /**
   * Delete photo from S3
   */
  async deletePhoto(photoUrl) {
    try {
      // Extract bucket and key from URL
      const url = new URL(photoUrl);
      const bucket = url.hostname.split('.')[0];
      const key = url.pathname.substring(1);

      await s3.deleteObject({ Bucket: bucket, Key: key }).promise();
      logger.info(`Photo deleted: ${photoUrl}`);
    } catch (error) {
      logger.error('Failed to delete photo:', error);
      throw error;
    }
  }
};
