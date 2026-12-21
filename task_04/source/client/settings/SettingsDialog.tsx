import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '../appearance/components/Button';
import { IconButton } from '../appearance/components/IconButton';
import type { Theme } from '../appearance/theme';
import { defaultMoves, generateMoveName } from '../game/types';
import type { GameMove } from '../game/types';
import { AppearanceSettings } from './AppearanceSettings';
import { GameMovesSettings } from './GameMovesSettings';
import styles from './SettingsDialog.module.css';

type SettingsDialogProperties = {
  moves: GameMove[];
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onApply: (moves: GameMove[]) => void;
  onClose: () => void;
};

export function SettingsDialog({
  moves,
  theme,
  onThemeChange,
  onApply,
  onClose,
}: SettingsDialogProperties) {
  const { t: translate } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const [draftMoves, setDraftMoves] = useState(moves);
  const nextMoveNumber = useRef(defaultMoves.length + 1);

  const isConfigurationValid =
    draftMoves.length >= 3 &&
    draftMoves.length % 2 !== 0 &&
    draftMoves.every((move) => move.name.trim() !== '');

  useEffect(() => {
    if (dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, []);

  function closeSettings() {
    dialog.current?.close();
  }

  function applySettings() {
    if (!isConfigurationValid) {
      return;
    }

    onApply(draftMoves);
    closeSettings();
  }

  function renameMove(moveId: string, newName: string) {
    setDraftMoves((currentMoves) =>
      currentMoves.map((move) => {
        if (move.id === moveId) {
          return { ...move, name: newName, nameTranslationKey: undefined };
        }

        return move;
      }),
    );
  }

  function updateMoveImage(moveId: string, newImage: string | null) {
    setDraftMoves((currentMoves) =>
      currentMoves.map((move) => {
        if (move.id === moveId) {
          return { ...move, image: newImage };
        }

        return move;
      }),
    );
  }

  function addMove() {
    const existingMoveIds = new Set(draftMoves.map((move) => move.id));

    while (existingMoveIds.has(`move-${nextMoveNumber.current}`)) {
      nextMoveNumber.current += 1;
    }

    const newMove = {
      id: `move-${nextMoveNumber.current}`,
      name: generateMoveName(),
      image: null,
    };

    nextMoveNumber.current += 1;

    setDraftMoves((currentMoves) => [...currentMoves, newMove]);
  }

  function removeMove(moveId: string) {
    setDraftMoves((currentMoves) => {
      if (currentMoves.length <= 3) {
        return currentMoves;
      }

      return currentMoves.filter((move) => move.id !== moveId);
    });
  }

  function reorderMoves(fromIndex: number, toIndex: number) {
    setDraftMoves((currentMoves) => {
      const reorderedMoves = [...currentMoves];
      const [movedMove] = reorderedMoves.splice(fromIndex, 1);

      if (!movedMove) {
        return currentMoves;
      }

      reorderedMoves.splice(toIndex, 0, movedMove);

      return reorderedMoves;
    });
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="settings-title"
      onClose={onClose}
    >
      <header className={styles.header}>
        <h2 id="settings-title" className={styles.title}>
          {translate('settings.title')}
        </h2>

        <IconButton icon={X} label={translate('settings.close')} onClick={closeSettings} />
      </header>

      <div className={styles.content}>
        <AppearanceSettings theme={theme} onThemeChange={onThemeChange} />

        <GameMovesSettings
          moves={draftMoves}
          onRename={renameMove}
          onImageChange={updateMoveImage}
          onAdd={addMove}
          onRemove={removeMove}
          onReorder={reorderMoves}
        />
      </div>

      <footer className={styles.footer}>
        <Button onClick={closeSettings}>{translate('settings.cancel')}</Button>

        <Button variant="primary" disabled={!isConfigurationValid} onClick={applySettings}>
          {translate('settings.apply')}
        </Button>
      </footer>
    </dialog>
  );
}
