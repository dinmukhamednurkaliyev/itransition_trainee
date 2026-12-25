import express from 'express';
import { serverConfiguration } from './configuration.js';

// =============================================================================
// Application
// =============================================================================

const app = express();

// =============================================================================
// Health endpoint
// =============================================================================

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});

// =============================================================================
// Server startup
// =============================================================================

const { host, port } = serverConfiguration;

app.listen(port, host, () => {
  console.log(`Server listening on http://${host}:${port}`);
});
