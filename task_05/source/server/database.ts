import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { databaseConfiguration } from './configuration.js';

// =============================================================================
// Database connection pool
// =============================================================================

const databasePool = new Pool({
  connectionString: databaseConfiguration.connectionString,
  connectionTimeoutMillis: 5000,
});

// =============================================================================
// Connection error handling
// =============================================================================

databasePool.on('error', (error) => {
  console.error('Unexpected database connection error:', error.message);
});

// =============================================================================
// Database access
// =============================================================================

export const database = drizzle({
  client: databasePool,
});
