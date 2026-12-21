import type { RoundPreparation, RoundReveal } from '../../shared/contracts';

function hexToBytes(hex: string) {
  if (hex.length !== 64 || !/^[0-9a-f]+$/i.test(hex)) {
    throw new Error('Invalid secret key.');
  }

  const bytes = new Uint8Array(hex.length / 2);

  for (let index = 0; index < bytes.length; index++) {
    const position = index * 2;

    bytes[index] = Number.parseInt(hex.slice(position, position + 2), 16);
  }

  return bytes;
}

function bytesToHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function calculateCommitment(
  computerMoveId: string,
  secretKey: string,
): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    hexToBytes(secretKey),
    {
      name: 'HMAC',
      hash: 'SHA-256',
    },
    false,
    ['sign'],
  );

  const message = new TextEncoder().encode(computerMoveId);
  const signature = await crypto.subtle.sign('HMAC', key, message);

  return bytesToHex(signature);
}

export async function verifyRoundCommitment(preparation: RoundPreparation, reveal: RoundReveal) {
  const calculatedCommitment = await calculateCommitment(reveal.computerMoveId, reveal.secretKey);

  return {
    calculatedCommitment,
    isValid: calculatedCommitment === preparation.commitment,
  };
}
