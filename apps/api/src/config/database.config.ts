import { registerAs, type ConfigType } from '@nestjs/config';

import { validateEnv } from './env.validation.js';

export const databaseConfig = registerAs('database', () => {
  const env = validateEnv(process.env);

  return {
    uri: env.MONGODB_URI,
  };
});

export type DatabaseConfig = ConfigType<typeof databaseConfig>;
