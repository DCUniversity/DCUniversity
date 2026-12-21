import { defineConfig } from '@playwright/test';

// Browser tests (docs/specs/code/file-layout.md: tests/e2e). They start their own Vite server on
// port 5198, never the one used for `npm run dev` (5173). Vitest does not pick these files up:
// they are named *.spec.ts, and Vitest only runs *.test.ts(x).
export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '**/*.spec.ts',
  // The scan of the real lessons has its own command and config (npm run test:overflow).
  testIgnore: '**/scanContent.spec.ts',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:5198',
    viewport: { width: 1440, height: 810 },
    // Debug mode on, so the tests can open any deck (the deck lock has its own test, lock.spec.ts,
    // which starts with nothing saved).
    storageState: {
      cookies: [],
      origins: [{ origin: 'http://localhost:5198', localStorage: [{ name: 'dcu.debug', value: '1' }] }],
    },
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: {
    command: 'npx vite --port 5198 --strictPort --bypass-lock',
    url: 'http://localhost:5198',
    reuseExistingServer: false,
    // The small content of the browser tests, not the real lessons.
    env: { CONTENT_DIR: 'tests/e2e/content' },
  },
});
