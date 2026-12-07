import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  reporter: "list",
  outputDir: "playwright-artifacts/test-results",
  use: { baseURL: process.env.TEST_BASE_URL || "http://127.0.0.1:4321/", headless: false },
  projects: [
    { name: "mobile", use: { viewport: { width: 390, height: 844 } } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
});