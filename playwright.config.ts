import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // Location of automated test files
  testDir: "./tests",

  // Run independent tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI for stability
  workers: process.env.CI ? 1 : undefined,

  // HTML test report
  reporter: [
    [
      "html",
      {
        outputFolder: "playwright-report",
        open: "never",
      },
    ],
  ],

  // Shared settings for all tests
  use: {
    baseURL: "https://automationexercise.com",

    // Capture debugging information on failures
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  // Start with Chromium; add Firefox and WebKit later
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],

  // Where test execution artifacts are stored
  outputDir: "test-results/",
});
