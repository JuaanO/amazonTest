import { test as base, expect } from "@playwright/test";
import { PageManager } from "../pages/page-manager";

type AppFixtures = {
   pages: PageManager;
};

export const test = base.extend<AppFixtures>({
   pages: async ({ page }, use) => {
      await use(new PageManager(page));
   },
});

export { expect };
