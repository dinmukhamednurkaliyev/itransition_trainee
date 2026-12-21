import { ArrowLeft, ArrowRight, Equal } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { images } from '../appearance/images/images';
import { getMoveName } from './types';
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

      <img className={styles.image} src={move.image ?? images.moves.unknown} alt="" />

      <p className={styles.name}>{getMoveName(move, translate)}</p>

      <p className={styles.status}>{translate(`game.moveStatus.${result}`)}</p>
    </div>
  );
}

type RoundOutcomeProperties = {
  playerMove: GameMove;
  computerMove: GameMove;
  result: RoundResult;
};

export function RoundOutcome({ playerMove, computerMove, result }: RoundOutcomeProperties) {
  const { t: translate } = useTranslation();

  const computerResult = result === 'win' ? 'lose' : result === 'lose' ? 'win' : 'draw';

  return (
    <div className={styles.outcome}>
      <div className={styles.matchup}>
        <RoundMove move={playerMove} label={translate('game.playerMove')} result={result} />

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
    </div>
  );
}
