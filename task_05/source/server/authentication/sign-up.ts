import type { Request, Response } from 'express';
import { database } from '../database.js';
import { hashPassword } from '../password.js';
import { users } from '../schema.js';

// =============================================================================
// Sign-up contract
// =============================================================================

type SignUpValidationResult =
  | {
      valid: true;
      data: {
        name: string;
        email: string;
        password: string;
      };
    }
  | {
      valid: false;
      error: {
        code: string;
        message: string;
      };
    };

// =============================================================================
// Sign-up operation
// =============================================================================

export async function signUp(request: Request, response: Response): Promise<void> {
  const validation = validateSignUp(request.body);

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

// =============================================================================
// Sign-up validation
// =============================================================================

function validateSignUp(body: unknown): SignUpValidationResult {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return {
      valid: false,
      error: {
        code: 'INVALID_REQUEST_BODY',
        message: 'Request body must be a JSON object.',
      },
    };
  }

  if (!('name' in body) || typeof body.name !== 'string' || body.name.trim() === '') {
    return {
      valid: false,
      error: {
        code: 'INVALID_NAME',
        message: 'Name is required.',
      },
    };
  }

  if (
    !('email' in body) ||
    typeof body.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
  ) {
    return {
      valid: false,
      error: {
        code: 'INVALID_EMAIL',
        message: 'A valid email address is required.',
      },
    };
  }

  if (!('password' in body) || typeof body.password !== 'string' || body.password.length === 0) {
    return {
      valid: false,
      error: {
        code: 'INVALID_PASSWORD',
        message: 'Password is required.',
      },
    };
  }

  return {
    valid: true,
    data: {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      password: body.password,
    },
  };
}
