import { completeRound, createRound } from './rounds';

async function handleCreateRound(request: Request) {
  let requestBody: unknown;

  try {
    requestBody = await request.json();
  } catch {
    return Response.json({ message: 'Invalid JSON body.' }, { status: 400 });
  }

  if (typeof requestBody !== 'object' || requestBody === null || !('moveIds' in requestBody)) {
    return Response.json({ message: 'Move identifiers are required.' }, { status: 400 });
  }

  const moveIds = requestBody.moveIds;

  if (
    !Array.isArray(moveIds) ||
    moveIds.length < 3 ||
    moveIds.length % 2 === 0 ||
    !moveIds.every((moveId) => typeof moveId === 'string' && moveId.trim() !== '') ||
    new Set(moveIds).size !== moveIds.length
  ) {
    return Response.json({ message: 'Invalid move identifiers.' }, { status: 400 });
  }

  const round = createRound(moveIds);

  return Response.json(round, { status: 201 });
}

async function handleCompleteRound(request: Request, roundId: string) {
  let requestBody: unknown;

  try {
    requestBody = await request.json();
  } catch {
    return Response.json({ message: 'Invalid JSON body.' }, { status: 400 });
  }

  if (typeof requestBody !== 'object' || requestBody === null || !('playerMoveId' in requestBody)) {
    return Response.json({ message: 'Player move identifier is required.' }, { status: 400 });
  }

  const playerMoveId = requestBody.playerMoveId;

  if (typeof playerMoveId !== 'string' || playerMoveId.trim() === '') {
    return Response.json({ message: 'Invalid player move identifier.' }, { status: 400 });
  }

  try {
    const round = completeRound(roundId, playerMoveId);

    if (!round) {
      return Response.json({ message: 'Round not found or expired.' }, { status: 404 });
    }

    return Response.json(round);
  } catch (error) {
    if (error instanceof RangeError) {
      return Response.json({ message: error.message }, { status: 400 });
    }

    throw error;
  }
}

const server = Bun.serve({
  port: 3000,

  fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === '/api/rounds') {
      if (request.method !== 'POST') {
        return Response.json(
          { message: 'Method not allowed.' },
          {
            status: 405,
            headers: { Allow: 'POST' },
          },
        );
      }

      return handleCreateRound(request);
    }

    const completeRoundMatch = url.pathname.match(/^\/api\/rounds\/([^/]+)\/complete$/);

    if (completeRoundMatch) {
      if (request.method !== 'POST') {
        return Response.json(
          { message: 'Method not allowed.' },
          {
            status: 405,
            headers: { Allow: 'POST' },
          },
        );
      }

      const roundId = completeRoundMatch[1];

      return handleCompleteRound(request, roundId);
    }

    if (url.pathname === '/' && request.method === 'GET') {
      return Response.json({ status: 'ok' });
    }

    return Response.json({ message: 'Not found.' }, { status: 404 });
  },
});

console.log(`Server is running at ${server.url}`);
