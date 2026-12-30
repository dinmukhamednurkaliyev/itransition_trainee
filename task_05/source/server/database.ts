import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { databaseConfiguration } from './configuration.js';

const databasePool = new Pool({
  connectionString: databaseConfiguration.connectionString,
  connectionTimeoutMillis: 5000,
});

databasePool.on('error', (error) => {
  console.error('Unexpected database connection error:', error.message);
});

export const database = drizzle({
  client: databasePool,
});
