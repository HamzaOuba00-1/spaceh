import { defineConfig, devices } from '@playwright/test';

// Two builds are served: the real site, and the same site built with test projects
// (SPACEH_FIXTURES=1) so the index layout is exercised. Commands use only `npx` and `&&`,
// which work in PowerShell, cmd and POSIX shells alike.
const servers = [
  { name: 'site', port: 4173, outDir: 'dist', env: {} },
  { name: 'fixtures', port: 4174, outDir: '.fixtures-dist', env: { SPACEH_FIXTURES: '1' } },
] as const;

export const BASE_URLS = Object.fromEntries(
  servers.map((s) => [s.name, `http://localhost:${s.port}`]),
) as Record<(typeof servers)[number]['name'], string>;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: servers.map((s) => ({
    command: `npx vite build --outDir ${s.outDir} --emptyOutDir && npx vite preview --outDir ${s.outDir} --port ${s.port} --strictPort`,
    url: `http://localhost:${s.port}`,
    env: s.env,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  })),
});
