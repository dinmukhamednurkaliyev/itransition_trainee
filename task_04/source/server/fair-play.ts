import { createHmac, randomBytes, randomInt } from 'node:crypto';

export function prepareRound(moveIds: readonly string[]) {
  if (moveIds.length < 3 || moveIds.length % 2 === 0) {
    throw new Error('The number of moves must be odd and at least three.');
  }

  const computerMoveId = moveIds[randomInt(moveIds.length)];
  const secretKey = randomBytes(32);

  const commitment = createHmac('sha256', secretKey).update(computerMoveId).digest('hex');

  return {
    computerMoveId,
    secretKey: secretKey.toString('hex'),
    commitment,
  };
}
