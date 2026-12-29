import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { verifyEmail } from './email.js';
import { getSessionUser, type SessionUser } from './session.js';
import { signIn } from './sign-in.js';
import { signOut } from './sign-out.js';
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

/**
 * Resolves the current user for each protected request and exposes it to subsequent handlers.
 * Rejects requests without an accessible account before invoking the next handler.
 */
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
// CSRF protection
// =============================================================================

/**
 * Requires a non-simple header on browser mutations.
 * Relies on a restrictive cross-origin policy and does not replace authentication.
 */
export function requireCsrfProtection(
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (request.get('X-CSRF-Protection') !== '1') {
    response.status(403).json({
      code: 'CSRF_PROTECTION_REQUIRED',
      message: 'The request could not be verified.',
    });

    return;
  }

  next();
}

// =============================================================================
// Authentication routes
// =============================================================================

authenticationRouter.post('/sign-up', signUp);
authenticationRouter.post('/sign-in', requireCsrfProtection, signIn);
authenticationRouter.post('/sign-out', requireCsrfProtection, signOut);
authenticationRouter.post('/verify-email', requireCsrfProtection, verifyEmail);

authenticationRouter.get(
  '/session',
  requireAuthentication,
  (_request, response: Response<unknown, AuthenticationLocals>) => {
    response.json({
      user: response.locals.user,
    });
  },
);
