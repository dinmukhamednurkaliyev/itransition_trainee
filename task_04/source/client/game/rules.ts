import type { GameMove, RoundResult } from './types';

export function getRoundResult(
  moves: readonly GameMove[],
  playerMoveId: string,
  computerMoveId: string,
): RoundResult {
  const moveCount = moves.length;

  if (moveCount < 3 || moveCount % 2 === 0) {
    throw new Error('The number of moves must be odd and at least three.');
  }

  const playerIndex = moves.findIndex((move) => move.id === playerMoveId);
  const computerIndex = moves.findIndex((move) => move.id === computerMoveId);

  if (playerIndex === -1 || computerIndex === -1) {
    throw new Error('The selected move does not exist.');
  }

  if (playerIndex === computerIndex) {
    return 'draw';
  }

  const distance = (playerIndex - computerIndex + moveCount) % moveCount;
  const half = (moveCount - 1) / 2;

  if (distance <= half) {
    return 'win';
  }

  return 'lose';
}
