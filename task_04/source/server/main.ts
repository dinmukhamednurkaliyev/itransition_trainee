import { createRound } from './rounds';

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

    if (url.pathname === '/' && request.method === 'GET') {
      return Response.json({ status: 'ok' });
    }

    return Response.json({ message: 'Not found.' }, { status: 404 });
  },
});

console.log(`Server is running at ${server.url}`);
