import { defineConfig, devices } from '@playwright/test';
import { loadEnv } from './utils/env';

const env = loadEnv();

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'ui-chromium',
      testDir: './tests/ui',
      // saucedemo.com marks its elements with data-test, not Playwright's default data-testid
      use: { ...devices['Desktop Chrome'], baseURL: env.uiBaseUrl, testIdAttribute: 'data-test' },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: env.apiBaseUrl },
    },
  ],
});
