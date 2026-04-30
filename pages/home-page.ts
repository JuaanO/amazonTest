import { Locator, Page, expect } from "@playwright/test";
import { HelperBase } from "./helperBase";

export class HomePage extends HelperBase {
   constructor(page: Page) {
      super(page);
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