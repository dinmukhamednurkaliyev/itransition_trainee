import { Router } from 'express';

// =============================================================================
// Authentication router
// =============================================================================

export const authenticationRouter = Router();

// =============================================================================
// Registration
// =============================================================================

authenticationRouter.post('/register', (request, response) => {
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

  response.status(501).json({
    message: 'Registration is not implemented.',
  });
});
