import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

const passwordHashVersion = 'scrypt-v1';
const saltLength = 16;
const keyLength = 32;

const scryptOptions = {
  N: 2 ** 15,
  r: 8,
  p: 3,
  maxmem: 64 * 1024 * 1024,
} as const;

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(saltLength);
  const key = await derivePasswordKey(password, salt);

  return `${passwordHashVersion}:${salt.toString('hex')}:${key.toString('hex')}`;
}

export async function verifyPassword(password: string, passwordHash: string): Promise<boolean> {
  const [version, saltHexadecimal, keyHexadecimal, ...remaining] = passwordHash.split(':');

  if (
    version !== passwordHashVersion ||
    remaining.length !== 0 ||
    !saltHexadecimal ||
    !keyHexadecimal ||
    !/^[a-f0-9]{32}$/.test(saltHexadecimal) ||
    !/^[a-f0-9]{64}$/.test(keyHexadecimal)
  ) {
    return false;
  }

  const salt = Buffer.from(saltHexadecimal, 'hex');
  const expectedKey = Buffer.from(keyHexadecimal, 'hex');
  const actualKey = await derivePasswordKey(password, salt);

  return timingSafeEqual(expectedKey, actualKey);
}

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
