import { Router } from 'express';

// =============================================================================
// Authentication router
// =============================================================================

export const authenticationRouter = Router();

// =============================================================================
// Registration
// =============================================================================

authenticationRouter.post('/register', (_request, response) => {
  response.status(501).json({
    message: 'Registration is not implemented.',
  });
});
