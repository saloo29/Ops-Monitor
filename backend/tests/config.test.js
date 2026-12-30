import { describe, expect, it } from 'vitest';
import { getConfig } from '../src/config.js';

const validEnvironment = {
  DATABASE_URL: 'postgresql://postgres:password@db:5432/ops_monitor_db?schema=public',
  DATABASE_URL_TEST: 'postgresql://postgres:password@db:5432/ops_monitor_test?schema=public',
  JWT_SECRET: 'a'.repeat(32),
  FRONTEND_ORIGIN: 'http://localhost:3000,http://localhost:3001',
  PORT: '3000',
  NODE_ENV: 'test',
};

describe('backend configuration', () => {
  it('parses valid configuration and defaults the port', () => {
    const { PORT, ...environmentWithoutPort } = validEnvironment;
    const config = getConfig(environmentWithoutPort);

    expect(config.port).toBe(3000);
    expect(config.databaseUrl).toBe(validEnvironment.DATABASE_URL);
  });

  it('rejects a missing or short JWT secret without exposing its value', () => {
    expect(() => getConfig({
      ...validEnvironment,
      JWT_SECRET: 'short-secret',
    })).toThrow(/JWT_SECRET: must be at least 32 characters/);
  });

});
