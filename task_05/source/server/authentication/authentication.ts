import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { getSessionUser, type SessionUser } from './session.js';
import { signIn } from './sign-in.js';
import { signUp } from './sign-up.js';

// =============================================================================
// Authentication context
// =============================================================================

export type AuthenticationLocals = {
  user: SessionUser;
};

// =============================================================================
// Authentication router
// =============================================================================

export const authenticationRouter = Router();

// =============================================================================
// Authentication middleware
// =============================================================================

export async function requireAuthentication(
  request: Request,
  response: Response<unknown, AuthenticationLocals>,
  next: NextFunction,
): Promise<void> {
  response.set('Cache-Control', 'no-store');

  try {
    const user = await getSessionUser(request);

    if (!user) {
      response.status(401).json({
        code: 'AUTHENTICATION_REQUIRED',
        message: 'Authentication is required.',
      });

      return;
    }

    response.locals.user = user;
  } catch {
    console.error('Session validation failed.');

    response.status(500).json({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Unable to validate the session.',
    });

    return;
  }

  next();
}

// =============================================================================
// Authentication routes
// =============================================================================

authenticationRouter.post('/sign-up', signUp);
authenticationRouter.post('/sign-in', signIn);

authenticationRouter.get(
  '/session',
  requireAuthentication,
  (_request, response: Response<unknown, AuthenticationLocals>) => {
    response.json({
      user: response.locals.user,
    });
  },
);
