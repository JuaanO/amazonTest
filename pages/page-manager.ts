import { Page } from "@playwright/test";
import { HomePage } from "./home-page";
import { CheckOutPage } from "./checkout-page";
import { ProductPage } from "./product-page";

export class PageManager {
   private readonly page: Page;
   private readonly homePage : HomePage;
   constructor(page: Page) {
      this.page = page;
      this.homePage = new HomePage(this.page)
   }

}
