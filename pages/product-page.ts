import { Page } from "@playwright/test";
import { HelperBase } from "./helperBase";

export class ProductPage extends HelperBase {
   constructor(page: Page) {
      super(page);
   }

   async addToCart() {
      await this.buttonAddToCart.click();
   }
   async addProtection(option: string) {
      if (option === "yes") {
         await this.buttonToAddProtection.click();
      } else {
         await this.buttonNotToAddProtection.click();
      }
   }

   async proceedToCheckOut() {
      await this.buttonToCheckout.click();
   }
}
