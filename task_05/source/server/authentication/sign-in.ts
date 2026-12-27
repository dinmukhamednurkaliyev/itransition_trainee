import type { Request, Response } from 'express';

// =============================================================================
// Sign-in validation result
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
// Sign-in
// =============================================================================

export function signIn(request: Request, response: Response): void {
  const validation = validateSignIn(request.body);

  if (!validation.valid) {
    response.status(400).json(validation.error);
    return;
  }

  response.status(501).json({
    message: 'Sign-in is not implemented.',
  });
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
