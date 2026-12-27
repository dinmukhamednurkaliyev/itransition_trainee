import type { Request, Response } from 'express';
import { database } from '../database.js';
import { hashPassword } from '../password.js';
import { users } from '../schema.js';
import { validateRegistration } from './validation.js';

// =============================================================================
// Registration
// =============================================================================

export async function register(request: Request, response: Response): Promise<void> {
  const validation = validateRegistration(request.body);

  if (!validation.valid) {
    response.status(400).json(validation.error);
    return;
  }

  const { name, email, password } = validation.data;

  try {
    const passwordHash = await hashPassword(password);

    await database.insert(users).values({
      name,
      email,
      passwordHash,
    });

    response.status(201).json({
      message: 'Registration completed successfully.',
    });
  } catch (error) {
    const cause: unknown = error instanceof Error ? (error.cause ?? error) : error;

    if (
      cause instanceof Error &&
      'code' in cause &&
      cause.code === '23505' &&
      'constraint' in cause &&
      cause.constraint === 'users_email_unique_index'
    ) {
      response.status(409).json({
        code: 'EMAIL_ALREADY_EXISTS',
        message: 'This email address is already registered.',
      });

      return;
    }

    console.error('Registration failed:', {
      code:
        cause instanceof Error && 'code' in cause && typeof cause.code === 'string'
          ? cause.code
          : 'UNKNOWN_ERROR',
    });

    response.status(500).json({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Unable to complete registration.',
    });
  }
}
