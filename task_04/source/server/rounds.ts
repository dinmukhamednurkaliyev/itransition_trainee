import { randomUUID } from 'node:crypto';

import { prepareRound } from './fair-play';

type PreparedRound = ReturnType<typeof prepareRound> & {
  moveIds: readonly string[];
};

const preparedRounds = new Map<string, PreparedRound>();

export function createRound(moveIds: readonly string[]) {
  const roundId = randomUUID();
  const preparedRound = prepareRound(moveIds);

  preparedRounds.set(roundId, {
    ...preparedRound,
    moveIds: [...moveIds],
  });

  return {
    roundId,
    commitment: preparedRound.commitment,
  };
}

export function completeRound(roundId: string, playerMoveId: string) {
  const preparedRound = preparedRounds.get(roundId);

  if (!preparedRound) {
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
