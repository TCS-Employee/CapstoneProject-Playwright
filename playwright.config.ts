import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,

  use: {
    browserName: 'chromium',   // ✅ ONLY Chromium (Chrome-like)
    headless: false,           // visible browser for explanation/demo
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  },

  projects: [
    {
      name: 'Chromium',
      use: { browserName: 'chromium' }
    }
  ],

  reporter: [['html', { open: 'never' }]],
});
