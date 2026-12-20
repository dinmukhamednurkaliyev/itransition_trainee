import { ArrowLeft, ArrowRight, Equal, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '../appearance/components/Button';
import { images } from '../appearance/images/images';
import type { GameMove, RoundResult } from './types';
import styles from './RoundOutcome.module.css';

type RoundMoveProperties = {
  move: GameMove;
  label: string;
  result: RoundResult;
};

function RoundMove({ move, label, result }: RoundMoveProperties) {
  const { t: translate } = useTranslation();

  return (
    <div className={styles.card} data-result={result}>
      <p className={styles.label}>{label}</p>

      <img
        className={styles.image}
        src={move.image ?? images.moves.unknown}
        alt=""
      />

      <p className={styles.name}>{move.name}</p>

      <p className={styles.status}>
        {translate(`game.moveStatus.${result}`)}
      </p>
    </div>
  );
}

type RoundOutcomeProperties = {
  playerMove: GameMove;
  computerMove: GameMove;
  result: RoundResult;
  onPlayAgain: () => void;
};

export function RoundOutcome({
  playerMove,
  computerMove,
  result,
  onPlayAgain,
}: RoundOutcomeProperties) {
  const { t: translate } = useTranslation();

  const computerResult =
    result === 'win' ? 'lose' : result === 'lose' ? 'win' : 'draw';

  const winnerMove = result === 'win' ? playerMove : computerMove;
  const loserMove = result === 'win' ? computerMove : playerMove;

  return (
    <div className={styles.outcome}>
      <div className={styles.matchup}>
        <RoundMove
          move={playerMove}
          label={translate('game.playerMove')}
          result={result}
        />

        <div className={styles.versus} aria-hidden="true">
          <span>VS</span>

          {result === 'win' && <ArrowRight />}
          {result === 'lose' && <ArrowLeft />}
          {result === 'draw' && <Equal />}
        </div>

        <RoundMove
          move={computerMove}
          label={translate('game.computerMove')}
          result={computerResult}
        />
      </div>

      <div className={styles.explanation}>
        <p className={styles.explanationTitle}>
          {result === 'draw'
            ? translate('game.sameMove', {
                move: playerMove.name,
              })
            : translate('game.moveBeats', {
                winner: winnerMove.name,
                loser: loserMove.name,
              })}
        </p>

        <p className={styles.explanationDescription}>
          {translate('game.currentRules')}
        </p>
      </div>

      <Button
        variant="primary"
        className={styles.playAgain}
        onClick={onPlayAgain}
      >
        <RotateCcw aria-hidden="true" />
        {translate('game.playAgain')}
      </Button>
    </div>
  );
}
