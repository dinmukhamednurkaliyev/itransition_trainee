import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { MoveCard } from './MoveCard';
import { RoundOutcome } from './RoundOutcome';
import { getRoundResult } from './rules';
import type { GameMove, RoundResult } from './types';
import styles from './Game.module.css';

type GameProperties = {
  moves: GameMove[];
};

type CompletedRound = {
  playerMove: GameMove;
  computerMove: GameMove;
  result: RoundResult;
};

export function Game({ moves }: GameProperties) {
  const { t: translate } = useTranslation();
  const [round, setRound] = useState<CompletedRound | null>(null);

  function playRound(playerMove: GameMove) {
    const randomIndex = Math.floor(Math.random() * moves.length);
    const computerMove = moves[randomIndex];

    const result = getRoundResult(moves, playerMove.id, computerMove.id);

    setRound({
      playerMove,
      computerMove,
      result,
    });
  }

  function startNextRound() {
    setRound(null);
  }

  return (
    <section className={styles.game}>
      <div className={styles.heading}>
        <p className={styles.mode}>{translate('game.mode')}</p>

        <h2
          className={styles.title}
          data-result={round?.result}
          aria-live="polite"
        >
          {round === null
            ? translate('game.chooseMove')
            : translate(`game.result.${round.result}`)}
        </h2>
      </div>

      {round === null ? (
        <div className={styles.moves}>
          {moves.map((move) => (
            <MoveCard
              key={move.id}
              move={move}
              onSelect={playRound}
            />
          ))}
        </div>
      ) : (
        <RoundOutcome
          playerMove={round.playerMove}
          computerMove={round.computerMove}
          result={round.result}
          onPlayAgain={startNextRound}
        />
      )}
    </section>
  );
}
