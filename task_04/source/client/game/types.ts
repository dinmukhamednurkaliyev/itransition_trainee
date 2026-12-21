import type { TFunction } from 'i18next';

import { images } from '../appearance/images/images';

export type RoundResult = 'win' | 'lose' | 'draw';

export type GameMove = {
  id: string;
  name: string;
  nameTranslationKey?: 'moves.rock' | 'moves.paper' | 'moves.scissors';
  image: string | null;
};

export const defaultMoves: GameMove[] = [
  {
    id: crypto.randomUUID(),
    name: 'Rock',
    nameTranslationKey: 'moves.rock',
    image: images.moves.rock,
  },
  {
    id: crypto.randomUUID(),
    name: 'Paper',
    nameTranslationKey: 'moves.paper',
    image: images.moves.paper,
  },
  {
    id: crypto.randomUUID(),
    name: 'Scissors',
    nameTranslationKey: 'moves.scissors',
    image: images.moves.scissors,
  },
];

export function getMoveName(move: GameMove, translate: TFunction): string {
  return move.nameTranslationKey ? translate(move.nameTranslationKey) : move.name;
}

const moveNames = [
  'Fire',
  'Water',
  'Thunder',
  'Ice',
  'Crystal',
  'Shadow',
  'Wind',
  'Meteor',
  'Osiris',
  'Borg',
];

export function generateMoveName(): string {
  const randomIndex = Math.floor(Math.random() * moveNames.length);

  return moveNames[randomIndex];
}
