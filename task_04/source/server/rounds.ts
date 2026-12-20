import { randomUUID } from 'node:crypto';

import { prepareRound } from './fair-play';

type PreparedRound = ReturnType<typeof prepareRound>;

const preparedRounds = new Map<string, PreparedRound>();

export function createRound(moveIds: readonly string[]) {
  const roundId = randomUUID();
  const preparedRound = prepareRound(moveIds);

  preparedRounds.set(roundId, preparedRound);

  return {
    roundId,
    commitment: preparedRound.commitment,
  };
}
