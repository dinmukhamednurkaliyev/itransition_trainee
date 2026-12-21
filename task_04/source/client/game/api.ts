import type {
  CompleteRoundRequest,
  CreateRoundRequest,
  RoundPreparation,
  RoundReveal,
} from '../../shared/contracts';

async function postJson<ResponseData>(
  path: string,
  body: object,
  signal?: AbortSignal,
): Promise<ResponseData> {
  const response = await fetch(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    signal,
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

export function createRound(
  moveIds: readonly string[],
  signal?: AbortSignal,
): Promise<RoundPreparation> {
  const body: CreateRoundRequest = {
    moveIds,
  };

  return postJson<RoundPreparation>('/api/rounds', body, signal);
}

export function completeRound(roundId: string, playerMoveId: string): Promise<RoundReveal> {
  const body: CompleteRoundRequest = {
    playerMoveId,
  };

  return postJson<RoundReveal>(`/api/rounds/${roundId}/complete`, body);
}
