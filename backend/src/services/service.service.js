import { serviceRepository } from '../repositories/service.repository.js';
import { s3Service } from './s3.service.js';
import { NotFoundError, AuthorizationError, ValidationError } from '../utils/errors.js';

/**
 * Service business logic
 * Sprint 2 & 3: FR-005 through FR-010
 */
export const serviceService = {
  /**
   * FR-005: List services with filters
   */
  async list(query) {
    const filters = {
      categoryId: query.category,
      municipalityId: query.municipality,
      minPrice: query.minPrice ? parseFloat(query.minPrice) : undefined,
      maxPrice: query.maxPrice ? parseFloat(query.maxPrice) : undefined
    };

    const pagination = {
      page: query.page ? parseInt(query.page) : 1,
      limit: Math.min(parseInt(query.limit) || 20, 50),
      sort: query.sort || 'createdAt',
      order: query.order || 'desc'
    };

    return await serviceRepository.list(filters, pagination);
  },

  /**
   * FR-006: Search services
   */
  async search(query) {
    const searchQuery = query.q;

    if (!searchQuery || searchQuery.length < 3) {
      throw new ValidationError('Search query must be at least 3 characters');
    }

    const pagination = {
      page: query.page ? parseInt(query.page) : 1,
      limit: Math.min(parseInt(query.limit) || 20, 50)
    };

    return await serviceRepository.search(searchQuery, pagination);
  },

  /**
   * FR-007: Get service by ID
   */
  async getById(serviceId) {
    const service = await serviceRepository.findById(serviceId);

    if (!service) {
      throw new NotFoundError('Service');
    }

    return service;
  },

  /**
   * FR-008: Create new service
   */
  async create(contractorId, data) {
    const { title, description, basePrice, categoryId, estimatedHours, photos } = data;

    // Upload photos to S3 if provided
    let photoUrls = [];
    if (photos && photos.length > 0) {
      // Validate photo count
      if (photos.length > 5) {
        throw new ValidationError('Maximum 5 photos allowed');
      }

      // TODO: Upload photos to S3 (implement after service creation)
      // photoUrls = await Promise.all(photos.map(photo => s3Service.uploadServicePhoto(serviceId, photo)));
    }

    const serviceData = {
      title,
      description,
      basePrice,
      categoryId,
      estimatedHours,
      contractorUserId: contractorId,
      active: true
    };

    const service = await serviceRepository.create(serviceData, photoUrls);

    return service;
  },

  /**
   * FR-009: Update service
   */
  async update(serviceId, contractorId, data) {
    const service = await serviceRepository.findById(serviceId);

    if (!service) {
      throw new NotFoundError('Service');
    }

    // Check ownership
    if (service.contractorUserId !== contractorId) {
      throw new AuthorizationError('You can only edit your own services');
    }

    // TODO: Check if service has pending reservations (FR-009 requirement)

    const updatedService = await serviceRepository.update(serviceId, data);

    return updatedService;
  },

  /**
   * FR-010: Update service schedule
   */
  async updateSchedule(serviceId, contractorId, scheduleData) {
    const service = await serviceRepository.findById(serviceId);

    if (!service) {
      throw new NotFoundError('Service');
    }

    // Check ownership
    if (service.contractorUserId !== contractorId) {
      throw new AuthorizationError('You can only edit your own service schedule');
    }

    // Validate schedule format
    // TODO: Add schedule validation logic

    const schedule = await serviceRepository.updateSchedule(serviceId, scheduleData);

    return schedule;
  }
};
