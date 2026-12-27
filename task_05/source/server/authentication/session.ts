import { and, eq } from 'drizzle-orm';
import type { Response } from 'express';
import { createHash, randomBytes } from 'node:crypto';
import { database } from '../database.js';
import { sessions, users } from '../schema.js';

// =============================================================================
// Session configuration
// =============================================================================

const sessionTokenLength = 32;
const sessionLifetime = 7 * 24 * 60 * 60 * 1000;
const sessionCookieName = 'user_management_session';

// =============================================================================
// Session data
// =============================================================================

type CreatedSession = {
  token: string;
  expiresAt: Date;
};

// =============================================================================
// Session creation
// =============================================================================

export async function createSession(userId: string): Promise<CreatedSession | null> {
  const token = randomBytes(sessionTokenLength).toString('base64url');
  const tokenHash = hashSessionToken(token);

  return database.transaction(async (transaction) => {
    const now = new Date();
    const expiresAt = new Date(now.getTime() + sessionLifetime);

    const [user] = await transaction
      .update(users)
      .set({
        lastLoginAt: now,
      })
      .where(and(eq(users.id, userId), eq(users.isBlocked, false)))
      .returning({
        id: users.id,
      });

    if (!user) {
      return null;
    }

    await transaction.insert(sessions).values({
      tokenHash,
      userId,
      expiresAt,
    });

    return {
      token,
      expiresAt,
    };
  });
}

// =============================================================================
// Session cookie
// =============================================================================

export function setSessionCookie(response: Response, session: CreatedSession): void {
  response.cookie(sessionCookieName, session.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api',
    expires: session.expiresAt,
  });
}

// =============================================================================
// Session token hashing
// =============================================================================

function hashSessionToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
