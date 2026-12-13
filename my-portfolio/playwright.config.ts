import { defineConfig, devices } from "@playwright/test";

const sahteSupabaseUrl = "https://ornek.invalid"; // Gerçek .env yerine sahte adres.
const sahteSupabaseAnahtar = "sahte-anahtar"; // Gerçek .env yerine sahte anahtar.

const ciOrtaminda = !!process.env.CI;
const kanal = ciOrtaminda ? undefined : "chrome";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: ciOrtaminda,
  retries: 0,
  workers: ciOrtaminda ? 2 : undefined,
  reporter: ciOrtaminda
    ? [["list"], ["html", { open: "never" }]]
    : [["list"]],
  timeout: 30_000,
  use: {
    baseURL: "http://localhost:4173",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        ...(kanal ? { channel: kanal } : {}),
      },
    },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --port 4173 --strictPort",
    url: "http://localhost:4173",
    reuseExistingServer: false,
    timeout: 120_000,
    stdout: "ignore",
    stderr: "pipe",
    env: {
      VITE_SUPABASE_URL: sahteSupabaseUrl,
      VITE_SUPABASE_ANON_KEY: sahteSupabaseAnahtar,
    },
  },
});
