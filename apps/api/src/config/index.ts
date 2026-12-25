import { appConfig } from './app.config.js';
import { databaseConfig } from './database.config.js';

export { appConfig, type AppConfig } from './app.config.js';
export { databaseConfig, type DatabaseConfig } from './database.config.js';
export { envSchema, validateEnv, type Env } from './env.validation.js';

export const appConfigs = [appConfig, databaseConfig];
