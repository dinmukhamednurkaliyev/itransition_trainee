import { RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { RoundPreparation, RoundReveal } from '../../shared/contracts';
import { Button } from '../appearance/components/Button';
import { completeRound, createRound } from './api';
import { FairPlay } from './FairPlay';
import { MoveCard } from './MoveCard';
import { RoundOutcome } from './RoundOutcome';
import { getRoundResult } from './rules';
import { getMoveName } from './types';
import type { GameMove, RoundResult } from './types';
import styles from './Game.module.css';

type GameProperties = {
  moves: GameMove[];
};

type GameState =
  | { status: 'preparing' }
  | { status: 'ready'; preparation: RoundPreparation }
  | { status: 'completing'; preparation: RoundPreparation }
  | {
      status: 'completed';
      preparation: RoundPreparation;
      reveal: RoundReveal;
      playerMove: GameMove;
      computerMove: GameMove;
      result: RoundResult;
    }
  | { status: 'error' };

export function Game({ moves }: GameProperties) {
  const { t: translate } = useTranslation();
  const [state, setState] = useState<GameState>({ status: 'preparing' });
  const [roundVersion, setRoundVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const moveIds = moves.map((move) => move.id);

    createRound(moveIds, controller.signal)
      .then((preparation) => {
        if (!controller.signal.aborted) {
          setState({
            status: 'ready',
            preparation,
          });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setState({ status: 'error' });
        }
      });

    return () => controller.abort();
  }, [moves, roundVersion]);

  async function playRound(playerMove: GameMove) {
    if (state.status !== 'ready') {
      return;
    }

    const preparation = state.preparation;

    setState({
      status: 'completing',
      preparation,
    });

    try {
      const reveal = await completeRound(preparation.roundId, playerMove.id);
      const computerMove = moves.find((move) => move.id === reveal.computerMoveId);

      if (!computerMove) {
        throw new Error('Computer move does not exist.');
      }

      const result = getRoundResult(moves, playerMove.id, computerMove.id);

      setState({
        status: 'completed',
        preparation,
        reveal,
        playerMove,
        computerMove,
        result,
      });
    } catch {
      setState({ status: 'error' });
    }
  }

  function startNextRound() {
    setState({ status: 'preparing' });
    setRoundVersion((currentVersion) => currentVersion + 1);
  }

  let heading = translate('game.preparingRound');

  if (state.status === 'ready') {
    heading = translate('game.chooseMove');
  } else if (state.status === 'completing') {
    heading = translate('game.completingRound');
  } else if (state.status === 'completed') {
    heading = translate(`game.result.${state.result}`);
  } else if (state.status === 'error') {
    heading = translate('game.roundError');
  }

  return (
    <section className={styles.game}>
      <div className={styles.heading}>
        <p className={styles.mode}>{translate('game.mode')}</p>

        <h2
          className={styles.title}
          data-result={state.status === 'completed' ? state.result : undefined}
          aria-live="polite"
        >
          {heading}
        </h2>
      </div>

      {state.status === 'completed' && (
        <RoundOutcome
          playerMove={state.playerMove}
          computerMove={state.computerMove}
          result={state.result}
        />
      )}

      {state.status === 'ready' && (
        <div className={styles.moves}>
          {moves.map((move) => (
            <MoveCard
              key={move.id}
              move={move}
              onSelect={(selectedMove) => {
                void playRound(selectedMove);
              }}
            />
          ))}
        </div>
      )}

      {'preparation' in state && (
        <FairPlay
          key={state.preparation.roundId}
          preparation={state.preparation}
          reveal={state.status === 'completed' ? state.reveal : undefined}
          computerMoveName={
            state.status === 'completed' ? getMoveName(state.computerMove, translate) : undefined
          }
        />
      )}

      {state.status === 'completed' && (
        <Button variant="primary" className={styles.playAgain} onClick={startNextRound}>
          <RotateCcw aria-hidden="true" />
          {translate('game.playAgain')}
        </Button>
      )}

      {state.status === 'error' && (
        <Button variant="primary" onClick={startNextRound}>
          {translate('game.retry')}
        </Button>
      )}
    </section>
  );
}
