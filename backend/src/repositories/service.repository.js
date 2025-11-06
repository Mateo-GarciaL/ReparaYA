import { prisma } from '../config/database.js';

/**
 * Service repository - Data access layer
 */
export const serviceRepository = {
  /**
   * List services with filters and pagination
   */
  async list(filters = {}, pagination = {}) {
    const { page = 1, limit = 20, sort = 'createdAt', order = 'desc' } = pagination;
    const skip = (page - 1) * limit;

    const where = { active: true };

    if (filters.categoryId) where.categoryId = filters.categoryId;
    if (filters.municipalityId) {
      // TODO: Filter by municipality coverage
    }
    if (filters.minPrice || filters.maxPrice) {
      where.basePrice = {};
      if (filters.minPrice) where.basePrice.gte = filters.minPrice;
      if (filters.maxPrice) where.basePrice.lte = filters.maxPrice;
    }

    const orderBy = {};
    orderBy[sort] = order;

    const [services, total] = await Promise.all([
      prisma.service.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          contractor: {
            select: {
              id: true,
              name: true,
              profilePhotoUrl: true
            }
          },
          category: true,
          photos: true
        }
      }),
      prisma.service.count({ where })
    ]);

    return {
      services,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  },

  /**
   * Full-text search on services
   */
  async search(query, pagination = {}) {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    // TODO: Implement full-text search using PostgreSQL tsvector
    // For now, use simple LIKE search
    const where = {
      active: true,
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } }
      ]
    };

    const [services, total] = await Promise.all([
      prisma.service.findMany({
        where,
        skip,
        take: limit,
        include: {
          contractor: {
            select: {
              id: true,
              name: true,
              profilePhotoUrl: true
            }
          },
          category: true,
          photos: true
        }
      }),
      prisma.service.count({ where })
    ]);

    return {
      services,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  },

  /**
   * Find service by ID
   */
  async findById(id) {
    return prisma.service.findUnique({
      where: { id },
      include: {
        contractor: {
          select: {
            id: true,
            name: true,
            profilePhotoUrl: true,
            contractorProfile: true
          }
        },
        category: true,
        photos: true,
        schedule: true
      }
    });
  },

  /**
   * Create service
   */
  async create(data, photoUrls = []) {
    return prisma.service.create({
      data: {
        ...data,
        photos: {
          create: photoUrls.map(url => ({ url }))
        }
      },
      include: {
        contractor: true,
        category: true,
        photos: true
      }
    });
  },

  /**
   * Update service
   */
  async update(id, data) {
    return prisma.service.update({
      where: { id },
      data,
      include: {
        contractor: true,
        category: true,
        photos: true
      }
    });
  },

  /**
   * Update service schedule
   */
  async updateSchedule(serviceId, scheduleData) {
    // Delete existing schedule
    await prisma.serviceSchedule.deleteMany({
      where: { serviceId }
    });

    // Create new schedule
    return prisma.serviceSchedule.createMany({
      data: scheduleData.map(slot => ({
        serviceId,
        ...slot
      }))
    });
  }
};
