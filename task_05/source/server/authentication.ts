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

  if (
    typeof body !== 'object' ||
    body === null ||
    !('name' in body) ||
    !('email' in body) ||
    !('password' in body) ||
    typeof body.name !== 'string' ||
    typeof body.email !== 'string' ||
    typeof body.password !== 'string'
  ) {
    response.status(400).json({
      code: 'INVALID_REGISTRATION_DATA',
      message: 'Name, email and password are required.',
    });

    return;
  }

  const name = body.name.trim();
  const email = body.email.trim().toLowerCase();
  const password = body.password;

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
    response.status(400).json({
      code: 'INVALID_REGISTRATION_DATA',
      message: 'Enter a name, valid email and non-empty password.',
    });

    return;
  }

  try {
    const passwordHash = await hashPassword(password);

    await database.insert(users).values({
      name,
      email,
      passwordHash,
    });

    response.status(201).json({
      message: 'Registration successful.',
    });
  } catch (error) {
    if (isDuplicateEmailError(error)) {
      response.status(409).json({
        code: 'EMAIL_ALREADY_EXISTS',
        message: 'This email address is already registered.',
      });

      return;
    }

    console.error('Registration failed.');

    response.status(500).json({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Registration failed. Please try again later.',
    });
  }
});

// =============================================================================
// Registration error handling
// =============================================================================

function isDuplicateEmailError(error: unknown): boolean {
  const cause: unknown = error instanceof Error && error.cause !== undefined ? error.cause : error;

  return (
    typeof cause === 'object' &&
    cause !== null &&
    'code' in cause &&
    'constraint' in cause &&
    cause.code === '23505' &&
    cause.constraint === 'users_email_unique_index'
  );
}
