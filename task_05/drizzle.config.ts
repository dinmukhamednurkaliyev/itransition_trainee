import { defineConfig } from 'drizzle-kit';
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';

if (existsSync('.env')) {
  loadEnvFile('.env');
}

const databaseConnectionString = process.env.DATABASE_URL;

if (!databaseConnectionString?.trim()) {
  throw new Error('Environment variable DATABASE_URL is required.');
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './source/server/schema.ts',
  out: './migrations',
  dbCredentials: {
    url: databaseConnectionString,
  },
});
