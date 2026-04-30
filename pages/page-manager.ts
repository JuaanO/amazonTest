import { Page } from "@playwright/test";
import { HomePage } from "./home-page";
import { CheckOutPage } from "./checkout-page";
import { ProductPage } from "./product-page";

export class PageManager {
   private readonly page: Page;
   private homePage?: HomePage;
   private productPage?: ProductPage;
   private checkoutPage?: CheckOutPage;

   constructor(page: Page) {
      this.page = page;
   }

   getHomePage(): HomePage {
      if (!this.homePage) {
         this.homePage = new HomePage(this.page);
      }
      return this.homePage;
   }

   getProductPage(): ProductPage {
      if (!this.productPage) {
         this.productPage = new ProductPage(this.page);
      }
      return this.productPage;
   }

   getCheckoutPage(): CheckOutPage {
      if (!this.checkoutPage) {
         this.checkoutPage = new CheckOutPage(this.page);
      }
      return this.checkoutPage;
   }
}
