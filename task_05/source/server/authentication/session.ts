import { and, eq, gt } from 'drizzle-orm';
import type { CookieOptions, Request, Response } from 'express';
import { createHash, randomBytes } from 'node:crypto';
import { database } from '../database.js';
import { sessions, users } from '../schema.js';

// =============================================================================
// Session configuration
// =============================================================================

const sessionTokenLength = 32;
const sessionLifetime = 7 * 24 * 60 * 60 * 1000;
const sessionCookieName = 'user_management_session';

const sessionCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api',
};

// =============================================================================
// Session data
// =============================================================================

type CreatedSession = {
  token: string;
  expiresAt: Date;
};

export type SessionUser = Pick<
  typeof users.$inferSelect,
  'id' | 'name' | 'email' | 'emailVerifiedAt'
>;

// =============================================================================
// Session creation
// =============================================================================

/**
 * Creates a session and records the successful sign-in in one transaction.
 * Returns null if the account no longer exists or is blocked.
 */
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
// Session validation
// =============================================================================

/**
 * Resolves the current user only if the session is valid and the account is accessible.
 * Does not extend the session or change the last login time.
 */
export async function getSessionUser(request: Request): Promise<SessionUser | null> {
  const token = readSessionToken(request);

  if (!token) {
    return null;
  }

  const tokenHash = hashSessionToken(token);

  const [user] = await database
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      emailVerifiedAt: users.emailVerifiedAt,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(
      and(
        eq(sessions.tokenHash, tokenHash),
        gt(sessions.expiresAt, new Date()),
        eq(users.isBlocked, false),
      ),
    )
    .limit(1);

  return user ?? null;
}

// =============================================================================
// Session revocation
// =============================================================================

/**
 * Revokes only the session identified by the request cookie.
 * Repeated calls are safe even when the session no longer exists.
 */
export async function revokeSession(request: Request): Promise<void> {
  const token = readSessionToken(request);

  if (!token) {
    return;
  }

  await database.delete(sessions).where(eq(sessions.tokenHash, hashSessionToken(token)));
}

// =============================================================================
// Session cookie
// =============================================================================

export function setSessionCookie(response: Response, session: CreatedSession): void {
  response.cookie(sessionCookieName, session.token, {
    ...sessionCookieOptions,
    expires: session.expiresAt,
  });
}

export function clearSessionCookie(response: Response): void {
  response.clearCookie(sessionCookieName, sessionCookieOptions);
}

// =============================================================================
// Token extraction
// =============================================================================

function readSessionToken(request: Request): string | null {
  const cookieHeader = request.headers.cookie;

  if (!cookieHeader) {
    return null;
  }

  const prefix = `${sessionCookieName}=`;

  const matchingCookies = cookieHeader
    .split(';')
    .map((cookie) => cookie.trim())
    .filter((cookie) => cookie.startsWith(prefix));

  const [sessionCookie] = matchingCookies;

  if (matchingCookies.length !== 1 || !sessionCookie) {
    return null;
  }

  const token = sessionCookie.slice(prefix.length);

  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) {
    return null;
  }

  return token;
}

// =============================================================================
// Token hashing
// =============================================================================

function hashSessionToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
