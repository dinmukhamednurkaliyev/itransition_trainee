import { useTranslation } from 'react-i18next';

import { Button } from '../appearance/components/Button';
import { images } from '../appearance/images/images';
import { getMoveName } from './types';
import type { GameMove } from './types';
import styles from './MoveCard.module.css';

type MoveCardProperties = {
  move: GameMove;
  onSelect: (move: GameMove) => void;
};

export function MoveCard({ move, onSelect }: MoveCardProperties) {
  const { t: translate } = useTranslation();

  return (
    <Button className={styles.card} onClick={() => onSelect(move)}>
      <img className={styles.image} src={move.image ?? images.moves.unknown} alt="" />

      {getMoveName(move, translate)}
    </Button>
  );
}
