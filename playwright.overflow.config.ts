import { defineConfig } from '@playwright/test';

// The overflow scan of the real lessons (docs/specs/code/overflow-check.md), run by
// `npm run test:overflow`. Its own server on port 5199, never the one of `npm run dev` (5173) nor
// the one of the other browser tests (5198). CONTENT_DIR can point to another content folder.
export default defineConfig({
  testDir: 'tests/e2e/overflow',
  testMatch: 'scanContent.spec.ts',
  fullyParallel: true,
  workers: 4,
  outputDir: 'test-results/overflow-browser', // Playwright empties this one; the report folder stays
  timeout: 10 * 60 * 1000,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5199',
    viewport: { width: 1440, height: 810 },
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: {
    command: 'npx vite --port 5199 --strictPort --bypass-lock',
    url: 'http://localhost:5199',
    reuseExistingServer: false,
    env: { CONTENT_DIR: process.env.CONTENT_DIR ?? 'content' },
  },
});
