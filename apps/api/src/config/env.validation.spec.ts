import { describe, expect, it } from 'vitest';

import { validateEnv } from './env.validation.js';

describe('validateEnv', () => {
  it('returns coerced values and defaults for valid env config', () => {
    const result = validateEnv({
      MONGODB_URI: 'mongodb://localhost:27017/test-db',
    });

    expect(result).toEqual({
      NODE_ENV: 'development',
      PORT: 3000,
      CORS_ORIGIN: 'http://localhost:5173',
      MONGODB_URI: 'mongodb://localhost:27017/test-db',
    });
  });

  it('coerces PORT from string to number', () => {
    const result = validateEnv({
      NODE_ENV: 'production',
      PORT: '8080',
      CORS_ORIGIN: 'https://example.com',
      MONGODB_URI: 'mongodb://localhost:27017/prod-db',
    });

    expect(result.PORT).toBe(8080);
    expect(result.NODE_ENV).toBe('production');
    expect(result.CORS_ORIGIN).toBe('https://example.com');
  });

  it('throws when MONGODB_URI is missing or empty', () => {
    expect(() => validateEnv({ MONGODB_URI: '' })).toThrow(/Invalid environment variables/);
    expect(() => validateEnv({})).toThrow(/Invalid environment variables/);
  });

  it('throws when PORT is not a valid positive integer', () => {
    expect(() =>
      validateEnv({
        PORT: 'abc',
        MONGODB_URI: 'mongodb://localhost:27017/test-db',
      }),
    ).toThrow(/Invalid environment variables/);

    expect(() =>
      validateEnv({
        PORT: '0',
        MONGODB_URI: 'mongodb://localhost:27017/test-db',
      }),
    ).toThrow(/Invalid environment variables/);
  });
});
