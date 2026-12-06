import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['html', { open: 'never' }], ['list']],
  workers: process.env.CI ? 1 : 2,
  retries: process.env.CI ? 2 : 1,
  use: {
    baseURL: 'https://automationexercise.com',
    testIdAttribute: 'data-qa',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    { name: 'api', testMatch: 'api/**/*.spec.ts' },
    {
      name: 'chromium',
      testMatch: 'web/**/*.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testMatch: 'web/**/*.spec.ts',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});