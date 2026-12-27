import { sql } from 'drizzle-orm';
import express from 'express';
import { authenticationRouter } from './authentication/authentication-router.js';
import { serverConfiguration } from './configuration.js';
import { database } from './database.js';

// =============================================================================
// Application
// =============================================================================

const app = express();

// =============================================================================
// Middleware
// =============================================================================

app.use(express.json());

// =============================================================================
// Health endpoint
// =============================================================================

app.get('/api/health', async (_request, response) => {
  try {
    await database.execute(sql`SELECT 1`);

    response.json({ status: 'ok' });
  } catch {
    response.status(503).json({ status: 'unavailable' });
  }
});

// =============================================================================
// Application routes
// =============================================================================

app.use('/api/auth', authenticationRouter);

// =============================================================================
// Server startup
// =============================================================================

const { host, port } = serverConfiguration;

app.listen(port, host, () => {
  console.log(`Server listening on http://${host}:${port}`);
});
