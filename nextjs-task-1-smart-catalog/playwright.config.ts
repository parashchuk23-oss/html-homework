import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:35429";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL, browserName: "chromium" },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 35429",
    url: baseURL,
    timeout: 120_000,
  },
});
