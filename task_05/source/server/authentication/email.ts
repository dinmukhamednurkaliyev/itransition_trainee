import { and, eq, gt, isNull } from 'drizzle-orm';
import type { Request, Response } from 'express';
import { createHash } from 'node:crypto';
import { database } from '../database.js';
import { emailVerificationTokens, users } from '../schema.js';

// =============================================================================
// Email verification
// =============================================================================

/**
 * Consumes a valid one-time token and confirms the email in one transaction.
 * Preserves the account's blocking status and last login time.
 */
export async function verifyEmail(request: Request, response: Response): Promise<void> {
  response.set('Cache-Control', 'no-store');

  const token = validateVerificationToken(request.body);

  if (!token) {
    response.status(400).json({
      code: 'INVALID_VERIFICATION_TOKEN',
      message: 'The email verification token is invalid.',
    });

    return;
  }

  try {
    const tokenHash = hashVerificationToken(token);

    const verified = await database.transaction(async (transaction) => {
      const now = new Date();

      const [verificationToken] = await transaction
        .delete(emailVerificationTokens)
        .where(
          and(
            eq(emailVerificationTokens.tokenHash, tokenHash),
            gt(emailVerificationTokens.expiresAt, now),
          ),
        )
        .returning({
          userId: emailVerificationTokens.userId,
        });

      if (!verificationToken) {
        return false;
      }

      await transaction
        .update(users)
        .set({
          emailVerifiedAt: now,
        })
        .where(and(eq(users.id, verificationToken.userId), isNull(users.emailVerifiedAt)));

      return true;
    });

    if (!verified) {
      response.status(400).json({
        code: 'INVALID_VERIFICATION_TOKEN',
        message: 'The email verification link is invalid, expired, or already used.',
      });

      return;
    }

    response.status(200).json({
      message: 'Email address verified successfully.',
    });
  } catch {
    console.error('Email verification failed.');

    response.status(500).json({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Unable to verify the email address. Please try again.',
    });
  }
}

// =============================================================================
// Token validation
// =============================================================================

function validateVerificationToken(body: unknown): string | null {
  if (
    typeof body !== 'object' ||
    body === null ||
    Array.isArray(body) ||
    !('token' in body) ||
    typeof body.token !== 'string' ||
    !/^[A-Za-z0-9_-]{43}$/.test(body.token)
  ) {
    return null;
  }

  return body.token;
}

// =============================================================================
// Token hashing
// =============================================================================

function hashVerificationToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
