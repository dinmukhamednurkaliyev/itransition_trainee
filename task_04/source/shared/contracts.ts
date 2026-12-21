export type CreateRoundRequest = {
  moveIds: readonly string[];
};

export type CompleteRoundRequest = {
  playerMoveId: string;
};

export type RoundPreparation = {
  roundId: string;
  commitment: string;
};

export type RoundReveal = {
  computerMoveId: string;
  secretKey: string;
};
