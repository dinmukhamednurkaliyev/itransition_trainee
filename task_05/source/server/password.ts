import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

// =============================================================================
// Password hashing configuration
// =============================================================================

const passwordHashVersion = 'scrypt-v1';
const saltLength = 16;
const keyLength = 32;

const scryptOptions = {
  N: 2 ** 15,
  r: 8,
  p: 3,
  maxmem: 64 * 1024 * 1024,
} as const;

// =============================================================================
// Password hashing
// =============================================================================

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(saltLength);
  const key = await derivePasswordKey(password, salt);

  return `${passwordHashVersion}:${salt.toString('hex')}:${key.toString('hex')}`;
}

// =============================================================================
// Password verification
// =============================================================================

export async function verifyPassword(password: string, passwordHash: string): Promise<boolean> {
  const [version, saltHex, keyHex, ...remaining] = passwordHash.split(':');

  if (
    version !== passwordHashVersion ||
    remaining.length !== 0 ||
    !saltHex ||
    !keyHex ||
    !/^[a-f0-9]{32}$/.test(saltHex) ||
    !/^[a-f0-9]{64}$/.test(keyHex)
  ) {
    return false;
  }

  const salt = Buffer.from(saltHex, 'hex');
  const expectedKey = Buffer.from(keyHex, 'hex');
  const actualKey = await derivePasswordKey(password, salt);

  return timingSafeEqual(expectedKey, actualKey);
}

// =============================================================================
// Key derivation
// =============================================================================

function derivePasswordKey(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keyLength, scryptOptions, (error, key) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(key);
    });
  });
}
