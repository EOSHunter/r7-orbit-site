import { defineConfig } from '@playwright/test';

// E2E_PORT lets two checkouts test at once: with a server already on the port, Playwright reuses it (and so tests its dist/).
const PORT = Number(process.env.E2E_PORT ?? 4399);

// Tests run against the built site served by `npm run preview` (run `npm run build` first).
// The test browser is Chromium's headless shell, which on Linux rounds the width of every letter to a whole pixel. Chrome itself, a phone
// and the shell on Windows do not, so on GitHub's machine some titles broke into other lines than a reader sees.
const launchOptions = { args: ['--font-render-hinting=none'] };

export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'retain-on-failure',
    launchOptions,
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${PORT}`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
