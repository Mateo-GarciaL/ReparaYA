import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { userRepository } from '../repositories/user.repository.js';
import { emailService } from './email.service.js';
import {
  ValidationError,
  AuthenticationError,
  ConflictError
} from '../utils/errors.js';

/**
 * Authentication service
 * Sprint 1: FR-001, FR-002
 */
export const authService = {
  /**
   * FR-001: Register new user
   */
  async register(data) {
    const { email, password, name, phone, role } = data;

    // Check if user already exists
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw new ConflictError('Email already registered');
    }

    // Hash password
    const bcryptCost = parseInt(process.env.BCRYPT_COST_FACTOR) || 12;
    const passwordHash = await bcrypt.hash(password, bcryptCost);

    // Generate verification token
    const verificationToken = uuidv4();

    // Create user
    const user = await userRepository.create({
      email,
      passwordHash,
      name,
      phone,
      role: role || 'CLIENT',
      verificationToken,
      emailVerified: false
    });

    // Send verification email
    await emailService.sendVerificationEmail(user.email, verificationToken);

    return {
      userId: user.id,
      email: user.email,
      name: user.name
    };
  },

  /**
   * FR-002: User login
   */
  async login(data) {
    const { email, password } = data;

    // Find user
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new AuthenticationError('Invalid credentials');
    }

    // Check if blocked
    if (user.blocked) {
      throw new AuthenticationError('Account has been blocked');
    }

    // Verify password
    const passwordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatch) {
      throw new AuthenticationError('Invalid credentials');
    }

    // Generate JWT tokens
    const accessToken = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRY || '24h' }
    );

    const refreshToken = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRY || '7d' }
    );

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        emailVerified: user.emailVerified
      },
      accessToken,
      refreshToken
    };
  },

  /**
   * FR-001: Verify email address
   */
  async verifyEmail(token) {
    if (!token) {
      throw new ValidationError('Verification token is required');
    }

    const user = await userRepository.findByVerificationToken(token);
    if (!user) {
      throw new ValidationError('Invalid or expired verification token');
    }

    await userRepository.update(user.id, {
      emailVerified: true,
      verificationToken: null
    });

    return true;
  }
};
