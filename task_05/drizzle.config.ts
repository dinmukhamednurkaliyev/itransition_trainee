import { defineConfig } from 'drizzle-kit';
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';

// =============================================================================
// Environment configuration
// =============================================================================

if (existsSync('.env')) {
  loadEnvFile('.env');
}

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl?.trim()) {
  throw new Error('Environment variable DATABASE_URL is required.');
}

// =============================================================================
// Drizzle Kit configuration
// =============================================================================

export default defineConfig({
  dialect: 'postgresql',
  schema: './source/server/schema.ts',
  out: './migrations',
  dbCredentials: {
    url: databaseUrl,
  },
});
