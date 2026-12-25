import { registerAs, type ConfigType } from '@nestjs/config';

import { validateEnv } from './env.validation.js';

export const appConfig = registerAs('app', () => {
  const env = validateEnv(process.env);

  return {
    nodeEnv: env.NODE_ENV,
    port: env.PORT,
    corsOrigin: env.CORS_ORIGIN,
  };
});

export type AppConfig = ConfigType<typeof appConfig>;
