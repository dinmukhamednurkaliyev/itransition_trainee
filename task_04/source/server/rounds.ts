import { randomUUID } from 'node:crypto';

import type { RoundPreparation, RoundReveal } from '../shared/contracts';
import { prepareRound } from './fair-play';

const roundLifetime = 5 * 60 * 1000;
const roundCleanupInterval = 60 * 1000;

type PreparedRound = ReturnType<typeof prepareRound> & {
  moveIds: readonly string[];
  expiresAt: number;
};

const preparedRounds = new Map<string, PreparedRound>();

export function createRound(moveIds: readonly string[]): RoundPreparation {
  const roundId = randomUUID();
  const preparedRound = prepareRound(moveIds);

  preparedRounds.set(roundId, {
    ...preparedRound,
    moveIds: [...moveIds],
    expiresAt: Date.now() + roundLifetime,
  });

  return {
    roundId,
    commitment: preparedRound.commitment,
  };
}

export function completeRound(roundId: string, playerMoveId: string): RoundReveal | null {
  const preparedRound = preparedRounds.get(roundId);

  if (!preparedRound) {
    return null;
  }

  if (preparedRound.expiresAt <= Date.now()) {
    preparedRounds.delete(roundId);

    return null;
  }

  if (!preparedRound.moveIds.includes(playerMoveId)) {
    throw new RangeError('The selected move does not exist.');
  }

  preparedRounds.delete(roundId);

  return {
    computerMoveId: preparedRound.computerMoveId,
    secretKey: preparedRound.secretKey,
  };
}

function removeExpiredRounds() {
  const currentTime = Date.now();

  for (const [roundId, preparedRound] of preparedRounds) {
    if (preparedRound.expiresAt <= currentTime) {
      preparedRounds.delete(roundId);
    }
  }
}

setInterval(removeExpiredRounds, roundCleanupInterval).unref();
