import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    browserName: 'chromium',
    headless: true,
  },
  testDir: './tests',
  reporter: [['list']],
});
