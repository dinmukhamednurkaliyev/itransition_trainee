// =============================================================================
// Server configuration
// =============================================================================

export const serverConfiguration = {
  host: process.env.HOST ?? '127.0.0.1',
  port: parsePort(process.env.PORT ?? '3000'),
} as const;

// =============================================================================
// Database configuration
// =============================================================================

export const databaseConfiguration = {
  connectionString: requireEnvironmentVariable('DATABASE_URL'),
} as const;

// =============================================================================
// Configuration validation
// =============================================================================

function parsePort(value: string): number {
  const port = Number(value);

  if (!/^\d+$/.test(value) || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
  }

  return port;
}

function requireEnvironmentVariable(name: string): string {
  const value = process.env[name];

  if (value === undefined || value.trim() === '') {
    throw new Error(`Environment variable ${name} is required.`);
  }

  return value;
}
