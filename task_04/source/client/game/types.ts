import { images } from '../appearance/images/images';

export type RoundResult = 'win' | 'lose' | 'draw';

export type GameMove = {
  id: string;
  name: string;
  image: string | null;
};

export const defaultMoves: GameMove[] = [
  {
    id: 'rock',
    name: 'Rock',
    image: images.moves.rock,
  },
  {
    id: 'paper',
    name: 'Paper',
    image: images.moves.paper,
  },
  {
    id: 'scissors',
    name: 'Scissors',
    image: images.moves.scissors,
  },
];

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
