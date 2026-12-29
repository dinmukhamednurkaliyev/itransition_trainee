import type { Request, Response } from 'express';
import { clearSessionCookie, revokeSession } from './session.js';

// =============================================================================
// Sign-out operation
// =============================================================================

export async function signOut(request: Request, response: Response): Promise<void> {
  response.set('Cache-Control', 'no-store');

  try {
    await revokeSession(request);

    clearSessionCookie(response);

    response.status(200).json({
      message: 'Signed out successfully.',
    });
  } catch {
    console.error('Session revocation failed.');

    response.status(500).json({
      code: 'SIGN_OUT_FAILED',
      message: 'Unable to sign out. Please try again.',
    });
  }
}
