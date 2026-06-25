import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for the Artura3D MVP test suite.
 *
 * Design notes (see README for full rationale):
 * - baseURL points at the deployed MVP; override with BASE_URL env var to run
 *   against a local `npm run dev` instance instead.
 * - retries=1 locally / 2 in CI: the 3D canvas (react-three-fiber) and network-backed
 *   Supabase calls introduce timing variability, so a single automatic retry filters
 *   genuine flakiness from real regressions without masking persistent failures.
 * - trace 'on-first-retry' + screenshot/video on failure: gives us a Trace Viewer
 *   timeline for any flake without paying the recording cost on every green run.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],
  timeout: 30_000,
  expect: { timeout: 7_000 },
  use: {
    baseURL: process.env.BASE_URL ?? 'https://custom-fit-3d-design.lovable.app',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // Cross-browser (Firefox/WebKit) and mobile viewports are deliberately
    // out of scope for this time-boxed pass — see README "What we did NOT test".
  ],
});
