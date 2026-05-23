import { defineConfig, devices } from "@playwright/test";
import path from "path";

const rootDir = path.resolve(__dirname, "../..");

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  timeout: 60_000,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        channel: process.env.CI ? undefined : "chrome",
      },
    },
  ],
  webServer: [
    {
      command: "npm run dev -w @diy/api",
      url: "http://127.0.0.1:4000/api/v1/health",
      cwd: rootDir,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: { ...process.env, ENABLE_TEST_ROUTES: "true" },
    },
    {
      command: "npm run dev -w @diy/web",
      url: "http://127.0.0.1:3000",
      cwd: rootDir,
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
      env: { ...process.env, API_URL: "http://127.0.0.1:4000" },
    },
  ],
});
