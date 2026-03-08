import { defineConfig, devices, type PlaywrightTestConfig } from '@playwright/test';

// Configuration to enable/disable Chrome/Chromium
// Set to false to disable execution in Chrome/Chromium
const chromiumEnabled = true;

const config: PlaywrightTestConfig = {
  testDir: './tests',
  fullyParallel: false, // Disabled to avoid execution issues
  forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 1, // Run one test at a time
  timeout: 60000, // Global timeout of 60 seconds

  reporter: [
    ['list']
  ],

  use: {
    baseURL: 'https://www.netdocuments.com',
    trace: 'on-first-retry',
    screenshot: 'on',  // Capture screenshots for all tests (not just failures)
    video: 'retain-on-failure',
    actionTimeout: 15000, // Timeout for actions
    navigationTimeout: 30000, // Timeout for navigation
  },

  projects: chromiumEnabled ? [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ] : [],
};

export default config;