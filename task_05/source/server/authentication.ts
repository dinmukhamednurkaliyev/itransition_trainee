import { Router } from 'express';
import { database } from './database.js';
import { hashPassword } from './password.js';
import { users } from './schema.js';

// =============================================================================
// Authentication router
// =============================================================================

export const authenticationRouter = Router();

// =============================================================================
// Registration
// =============================================================================

authenticationRouter.post('/register', async (request, response) => {
  const body: unknown = request.body;

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    response.status(400).json({
      code: 'INVALID_REQUEST_BODY',
      message: 'Request body must be a JSON object.',
    });

    return;
  }

  if (!('name' in body) || typeof body.name !== 'string' || body.name.trim() === '') {
    response.status(400).json({
      code: 'INVALID_NAME',
      message: 'Name is required.',
    });

    return;
  }

  if (
    !('email' in body) ||
    typeof body.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
  ) {
    response.status(400).json({
      code: 'INVALID_EMAIL',
      message: 'A valid email address is required.',
    });

    return;
  }

  if (!('password' in body) || typeof body.password !== 'string' || body.password.length === 0) {
    response.status(400).json({
      code: 'INVALID_PASSWORD',
      message: 'Password is required.',
    });

    return;
  }

  const name = body.name.trim();
  const email = body.email.trim().toLowerCase();
  const password = body.password;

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
});
