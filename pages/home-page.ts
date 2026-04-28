import { Locator, Page, expect } from "@playwright/test";

export class HomePage {
   readonly page: Page;
   readonly searchProductLocator: Locator;
   readonly buttonsearchProduct: Locator;
   readonly buttonAccept: Locator;
   readonly buttonContinueShopping: Locator;

   constructor(page: Page) {
      this.page = page;
      this.searchProductLocator = page.getByRole("searchbox", {
         name: "Search Amazon.es",
      });
      this.buttonsearchProduct = page.getByRole("button", {
         name: "Go",
         exact: true,
      });
      this.buttonAccept = page.getByRole("button", { name: "Accept" });
      this.buttonContinueShopping = page.getByRole("button", {
         name: "Seguir comprando",
      });
   }

   async goto() {
      await this.page.goto("https://www.amazon.es/");
   }

   async searchProducts(productName: string) {
      const exists = (await this.buttonContinueShopping.count()) > 0;
      if (!exists) {
         await this.buttonAccept.click();
         await this.searchProductLocator.fill(productName);
         await this.page.keyboard.press("Enter");
      } else {
         await this.buttonContinueShopping.click();
         await this.buttonAccept.click();
         await this.searchProductLocator.fill(productName);
         await this.page.keyboard.press("Enter");
      }
   }

   async clickOnFirstProduct(productToSearch: string) {
      await this.page
         .locator("a", { hasText: productToSearch })
         .first()
         .click();
   }
}