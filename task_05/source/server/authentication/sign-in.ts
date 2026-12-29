import { sql } from 'drizzle-orm';
import type { Request, Response } from 'express';
import { database } from '../database.js';
import { verifyPassword } from '../password.js';
import { users } from '../schema.js';
import { createSession, setSessionCookie } from './session.js';

// =============================================================================
// Sign-in contract
// =============================================================================

type SignInValidationResult =
  | {
      valid: true;
      data: {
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
// Sign-in operation
// =============================================================================

export async function signIn(request: Request, response: Response): Promise<void> {
  const validation = validateSignIn(request.body);

  if (!validation.valid) {
    response.status(400).json(validation.error);
    return;
  }

  const { email, password } = validation.data;

  try {
    const [user] = await database
      .select({
        id: users.id,
        passwordHash: users.passwordHash,
        isBlocked: users.isBlocked,
      })
      .from(users)
      .where(sql`lower(${users.email}) = ${email}`)
      .limit(1);

    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      response.status(401).json({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid email address or password.',
      });

      return;
    }

    if (user.isBlocked) {
      response.status(403).json({
        code: 'ACCOUNT_BLOCKED',
        message: 'Your account has been blocked.',
      });

      return;
    }

    const session = await createSession(user.id);

    if (!session) {
      response.status(403).json({
        code: 'ACCOUNT_UNAVAILABLE',
        message: 'Your account is no longer available.',
      });

      return;
    }

    setSessionCookie(response, session);

    response.status(200).json({
      message: 'Signed in successfully.',
    });
  } catch (error) {
    const cause: unknown = error instanceof Error ? (error.cause ?? error) : error;

    console.error('Sign-in failed:', {
      code:
        cause instanceof Error && 'code' in cause && typeof cause.code === 'string'
          ? cause.code
          : 'UNKNOWN_ERROR',
    });

    response.status(500).json({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Unable to sign in.',
    });
  }
}

// =============================================================================
// Sign-in validation
// =============================================================================

function validateSignIn(body: unknown): SignInValidationResult {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return {
      valid: false,
      error: {
        code: 'INVALID_REQUEST_BODY',
        message: 'Request body must be a JSON object.',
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
      email: body.email.trim().toLowerCase(),
      password: body.password,
    },
  };
}
