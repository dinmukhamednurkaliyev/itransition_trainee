import { sql } from 'drizzle-orm';
import express from 'express';
import { authenticationRouter } from './authentication/authentication.js';
import { serverConfiguration } from './configuration.js';
import { database } from './database.js';

const application = express();

application.use(express.json());

application.get('/api/health', async (_request, response) => {
  try {
    await database.execute(sql`SELECT 1`);

    response.json({ status: 'ok' });
  } catch {
    response.status(503).json({ status: 'unavailable' });
  }
});

application.use('/api/auth', authenticationRouter);

const { host, port } = serverConfiguration;

application.listen(port, host, () => {
  console.log(`Server listening on http://${host}:${port}`);
});
