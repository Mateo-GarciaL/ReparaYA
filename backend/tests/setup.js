// Jest test setup for backend
import { jest } from '@jest/globals';

// Set test environment
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/reparaya_test';
process.env.JWT_SECRET = 'test-secret';

// Mock external services
jest.mock('../src/services/email.service.js');
jest.mock('../src/services/s3.service.js');
jest.mock('../src/services/stripe.service.js');
jest.mock('../src/services/cloudwatch.service.js');
