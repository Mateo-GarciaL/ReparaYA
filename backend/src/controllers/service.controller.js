import { asyncHandler } from '../utils/asyncHandler.js';
import { serviceService } from '../services/service.service.js';

/**
 * Service controllers
 * Sprint 2: FR-005, FR-006, FR-007
 * Sprint 3: FR-008, FR-009, FR-010
 */
export const serviceController = {
  /**
   * FR-005: List services with filters and pagination
   * GET /api/services?category=...&municipality=...&page=1&limit=20
   */
  list: asyncHandler(async (req, res) => {
    const result = await serviceService.list(req.query);

    res.status(200).json({
      success: true,
      data: result.services,
      pagination: result.pagination
    });
  }),

  /**
   * FR-006: Search services
   * GET /api/services/search?q=plomero
   */
  search: asyncHandler(async (req, res) => {
    const result = await serviceService.search(req.query);

    res.status(200).json({
      success: true,
      data: result.services,
      pagination: result.pagination
    });
  }),

  /**
   * FR-007: Get service detail
   * GET /api/services/:id
   */
  getById: asyncHandler(async (req, res) => {
    const service = await serviceService.getById(req.params.id);

    res.status(200).json({
      success: true,
      data: service
    });
  }),

  /**
   * FR-008: Create new service (Contractor only)
   * POST /api/services
   */
  create: asyncHandler(async (req, res) => {
    const service = await serviceService.create(req.user.id, req.body);

    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      data: service
    });
  }),

  /**
   * FR-009: Update service (Owner only)
   * PATCH /api/services/:id
   */
  update: asyncHandler(async (req, res) => {
    const service = await serviceService.update(
      req.params.id,
      req.user.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Service updated successfully',
      data: service
    });
  }),

  /**
   * FR-010: Update service schedule (Owner only)
   * POST /api/services/:id/schedule
   */
  updateSchedule: asyncHandler(async (req, res) => {
    const schedule = await serviceService.updateSchedule(
      req.params.id,
      req.user.id,
      req.body.schedule
    );

    res.status(200).json({
      success: true,
      message: 'Schedule updated successfully',
      data: schedule
    });
  })
};
