import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
   testDir: "./tests",
   fullyParallel: true,
   reporter: "html",

   use: {
      trace: "on-first-retry",
      actionTimeout: 5000,
      navigationTimeout: 5000,
      headless: false,
      launchOptions: {
         slowMo: 1000,
      },
   },
   projects: [
      {
         name: "chromium",
         use: { ...devices["Desktop Chrome"] },
      },
   ],
});
