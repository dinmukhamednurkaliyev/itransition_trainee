// =============================================================================
// Registration input
// =============================================================================

type RegistrationValidationResult =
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
// Registration validation
// =============================================================================

export function validateRegistration(body: unknown): RegistrationValidationResult {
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
