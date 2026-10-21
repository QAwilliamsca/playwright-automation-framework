import * as fs from 'fs';
import * as path from 'path';

export interface Credentials {
  username: string;
  password: string;
}

export interface EnvConfig {
  name: string;
  uiBaseUrl: string;
  apiBaseUrl: string;
  users: { standard: Credentials; locked: Credentials };
  apiAdmin: Credentials;
}

/**
 * Loads config/<TEST_ENV>.json (default "test"). Both practice sites publish their
 * demo credentials, so they live in the config files; a real project would read secrets
 * from CI secrets or environment variables instead.
 */
export function loadEnv(): EnvConfig {
  const name = process.env.TEST_ENV ?? 'test';
  const file = path.join(__dirname, '..', 'config', `${name}.json`);
  if (!fs.existsSync(file)) {
    throw new Error(`No config for TEST_ENV="${name}". Expected ${file}`);
  }
  return JSON.parse(fs.readFileSync(file, 'utf8')) as EnvConfig;
}
