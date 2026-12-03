import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests/e2e',
  globalSetup: './tests/e2e/global-setup.ts',
  globalTeardown: './tests/e2e/global-teardown.ts',
  timeout: 120000,
  expect: { timeout: 20000 },
  retries: 0,
  workers: 1,
  use: { baseURL: 'http://localhost:3000', navigationTimeout: 60000 },
  webServer: { command: 'npm run dev', url: 'http://localhost:3000', reuseExistingServer: true, timeout: 120000 },
})
