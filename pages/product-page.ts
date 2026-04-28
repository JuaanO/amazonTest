import { Locator, Page } from "@playwright/test";

export class ProductPage {
   readonly page: Page;
   readonly buttonAddToCart: Locator;
   readonly buttonNotToAddProtection: Locator;
   readonly buttonToAddProtection: Locator;
   readonly buttonToCheckout: Locator;

   constructor(page: Page) {
      this.page = page;
      this.buttonAddToCart = page.getByRole("button", {
         name: "Add to basket",
      });
      this.buttonNotToAddProtection = page.getByRole("button", {
         name: "No, thank you",
      });
      this.buttonToAddProtection = page.getByRole("button", {
         name: "Add protection",
      });
      this.buttonToCheckout = page.getByRole("button", {
         name: "Proceed to Checkout (1 item) Check out Amazon Basket",
      });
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
