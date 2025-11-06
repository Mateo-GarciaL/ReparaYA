import { prisma } from '../config/database.js';

/**
 * User repository - Data access layer
 */
export const userRepository = {
  /**
   * Find user by ID
   */
  async findById(id, includeContractorProfile = false) {
    return prisma.user.findUnique({
      where: { id },
      include: {
        contractorProfile: includeContractorProfile
      }
    });
  },

  /**
   * Find user by email
   */
  async findByEmail(email) {
    return prisma.user.findUnique({
      where: { email }
    });
  },

  /**
   * Find user by verification token
   */
  async findByVerificationToken(token) {
    return prisma.user.findFirst({
      where: { verificationToken: token }
    });
  },

  /**
   * Create new user
   */
  async create(data) {
    return prisma.user.create({
      data,
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        createdAt: true
      }
    });
  },

  /**
   * Update user
   */
  async update(id, data) {
    return prisma.user.update({
      where: { id },
      data
    });
  },

  /**
   * List users with pagination (for admin)
   */
  async list(filters = {}, pagination = {}) {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const where = {};
    if (filters.role) where.role = filters.role;
    if (filters.blocked !== undefined) where.blocked = filters.blocked;

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          role: true,
          blocked: true,
          emailVerified: true,
          createdAt: true
        }
      }),
      prisma.user.count({ where })
    ]);

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }
};
