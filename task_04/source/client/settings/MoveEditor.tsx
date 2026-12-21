import { useSortable } from '@dnd-kit/react/sortable';
import { GripVertical, ImagePlus, Trash2, X } from 'lucide-react';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { IconButton } from '../appearance/components/IconButton';
import { TextInput } from '../appearance/components/TextInput';
import { images } from '../appearance/images/images';
import { defaultMoves, getMoveName } from '../game/types';
import type { GameMove } from '../game/types';
import styles from './MoveEditor.module.css';

type MoveEditorProperties = {
  move: GameMove;
  index: number;
  canRemove: boolean;
  onRename: (moveId: string, name: string) => void;
  onImageChange: (moveId: string, image: string | null) => void;
  onRemove: (moveId: string) => void;
};

export function MoveEditor({
  move,
  index,
  canRemove,
  onRename,
  onImageChange,
  onRemove,
}: MoveEditorProperties) {
  const { t: translate } = useTranslation();
  const moveName = getMoveName(move, translate);
  const fileInput = useRef<HTMLInputElement>(null);
  const dragHandle = useRef<HTMLButtonElement>(null);

  const { ref } = useSortable({
    id: move.id,
    index,
    handle: dragHandle,
  });

  const defaultImage =
    defaultMoves.find((defaultMove) => defaultMove.id === move.id)?.image ?? null;

  const hasCustomImage = move.image !== null && move.image !== defaultImage;

  function uploadImage(file: File) {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImageChange(move.id, reader.result);
      }
    };

    reader.readAsDataURL(file);
  }

  return (
    <div ref={ref} className={styles.editor}>
      <IconButton
        ref={dragHandle}
        icon={GripVertical}
        label={`${translate('settings.reorderMove')}: ${moveName}`}
        className={styles.dragHandle}
      />

      <div className={styles.preview}>
        <img className={styles.image} src={move.image ?? images.moves.unknown} alt="" />

        {hasCustomImage && (
          <IconButton
            icon={X}
            label={`${translate('settings.removeImage')}: ${moveName}`}
            tone="danger"
            size="compact"
            className={styles.removeImage}
            onClick={() => onImageChange(move.id, defaultImage)}
          />
        )}
      </div>

      <TextInput
        className={styles.name}
        aria-label={`${translate('settings.moveName')} ${index + 1}`}
        value={moveName}
        onChange={(event) => onRename(move.id, event.target.value)}
      />

      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];

          if (file) {
            uploadImage(file);
          }

          event.currentTarget.value = '';
        }}
      />

      <IconButton
        icon={ImagePlus}
        label={`${translate('settings.moveImage')}: ${moveName}`}
        onClick={() => fileInput.current?.click()}
      />

      <IconButton
        icon={Trash2}
        label={`${translate('settings.removeMove')}: ${moveName}`}
        tone="danger"
        disabled={!canRemove}
        onClick={() => onRemove(move.id)}
      />
    </div>
  );
}
