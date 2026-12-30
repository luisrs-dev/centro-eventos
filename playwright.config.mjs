import { defineConfig } from "@playwright/test";
const port = 4382;
const url = "http://127.0.0.1:" + port;
export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL: url, channel: "chrome", javaScriptEnabled: false },
  webServer: {
    command: "node --env-file=.env dist/server/entry.mjs",
    url,
    env: { CACHE_SECONDS: "0", PORT: String(port), HOST: "127.0.0.1" },
    stdout: "pipe",
    timeout: 15000,
  },
});
