import { PointerSensor, PointerActivationConstraints } from '@dnd-kit/dom';
import { DragDropProvider } from '@dnd-kit/react';
import { isSortable } from '@dnd-kit/react/sortable';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '../appearance/components/Button';
import type { GameMove } from '../game/types';
import { MoveEditor } from './MoveEditor';
import styles from './GameMovesSettings.module.css';

type GameMovesSettingsProperties = {
  moves: GameMove[];
  onRename: (moveId: string, name: string) => void;
  onImageChange: (moveId: string, image: string | null) => void;
  onAdd: () => void;
  onRemove: (moveId: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
};

export function GameMovesSettings({
  moves,
  onRename,
  onImageChange,
  onAdd,
  onRemove,
  onReorder,
}: GameMovesSettingsProperties) {
  const { t: translate } = useTranslation();

  return (
    <section className={styles.section} aria-labelledby="settings-game-moves-title">
      <header className={styles.heading}>
        <h3 id="settings-game-moves-title" className={styles.title}>
          {translate('settings.gameMoves')}
        </h3>

        <p className={styles.description}>{translate('settings.gameMovesDescription')}</p>
      </header>

      <DragDropProvider
        sensors={(defaults) => [
          ...defaults.filter((sensor) => sensor !== PointerSensor),
          PointerSensor.configure({
            activationConstraints: [
              new PointerActivationConstraints.Distance({
                value: 5,
              }),
            ],
          }),
        ]}
        onDragEnd={(event) => {
          if (event.canceled) {
            return;
          }

          const { source } = event.operation;

          if (isSortable(source)) {
            const { initialIndex, index } = source;

            if (initialIndex !== index) {
              onReorder(initialIndex, index);
            }
          }
        }}
      >
        {moves.map((move, index) => (
          <MoveEditor
            key={move.id}
            move={move}
            index={index}
            canRemove={moves.length > 3}
            onRename={onRename}
            onImageChange={onImageChange}
            onRemove={onRemove}
          />
        ))}
      </DragDropProvider>

      <Button variant="primary" onClick={onAdd}>
        <Plus aria-hidden="true" />
        {translate('settings.addMove')}
      </Button>
    </section>
  );
}
