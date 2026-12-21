import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.PORT ?? 3210);
const launchOptions = { args: ['--ignore-gpu-blocklist', '--enable-gpu'] };

/** Usa o Google Chrome já instalado, sem baixar navegadores. */
export default defineConfig({
  testDir: './tests/universe',
  timeout: 60_000,
  expect: { timeout: 20_000 },
  workers: 2,
  fullyParallel: true,
  reporter: 'list',
  outputDir: './test-results',
  use: { baseURL: `http://localhost:${port}`, channel: 'chrome', trace: 'off', launchOptions },
  projects: [
    { name: 'logica', testMatch: 'logic.spec.ts' },
    { name: 'desktop', testMatch: 'flows.spec.ts', use: { viewport: { width: 1360, height: 850 } } },
    { name: 'celular', testMatch: 'mobile.spec.ts', use: { ...devices['Pixel 7'], channel: 'chrome' } }
  ],
  webServer: {
    command: process.env.UNIVERSE_SERVER === 'start' ? `npm run start -- -p ${port}` : `npm run dev -- -p ${port}`,
    url: `http://localhost:${port}/pt/universo`,
    reuseExistingServer: true,
    timeout: 120_000
  }
});
