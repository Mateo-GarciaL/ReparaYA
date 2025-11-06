import { userRepository } from '../repositories/user.repository.js';
import { s3Service } from './s3.service.js';
import { NotFoundError } from '../utils/errors.js';

/**
 * User service
 * Sprint 1: FR-003, FR-004
 */
export const userService = {
  /**
   * FR-003: Get user profile
   */
  async getProfile(userId) {
    const user = await userRepository.findById(userId, true);

    if (!user) {
      throw new NotFoundError('User');
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      role: user.role,
      profilePhotoUrl: user.profilePhotoUrl,
      emailVerified: user.emailVerified,
      contractorProfile: user.contractorProfile
    };
  },

  /**
   * FR-003: Update user profile
   */
  async updateProfile(userId, data) {
    const { name, phone, profilePhoto } = data;

    const updateData = {};
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;

    // Handle profile photo upload if provided
    if (profilePhoto) {
      const photoUrl = await s3Service.uploadProfilePhoto(userId, profilePhoto);
      updateData.profilePhotoUrl = photoUrl;
    }

    const user = await userRepository.update(userId, updateData);

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone,
      profilePhotoUrl: user.profilePhotoUrl
    };
  },

  /**
   * FR-004: Get contractor profile
   */
  async getContractorProfile(userId) {
    const user = await userRepository.findById(userId, true);

    if (!user) {
      throw new NotFoundError('User');
    }

    return user.contractorProfile || null;
  },

  /**
   * FR-004: Update contractor profile
   */
  async updateContractorProfile(userId, data) {
    // TODO: Implement contractor profile update logic
    // This will be implemented in Sprint 1 with Prisma schema
    throw new Error('Not implemented yet');
  }
};
