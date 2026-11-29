import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests/e2e',
  globalSetup: './tests/e2e/global-setup.ts',
  timeout: 60000,
  expect: { timeout: 15000 },
  retries: 0,
  workers: 1,
  use: { baseURL: 'http://localhost:3000', navigationTimeout: 30000 },
  webServer: { command: 'npm run dev', url: 'http://localhost:3000', reuseExistingServer: true, timeout: 120000 },
})
