import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/home-page";
import { ProductPage } from "../pages/product-page";
import { CheckOutPage } from "../pages/checkout-page";
import { faker } from "@faker-js/faker";

test.beforeEach(async ({ page }) => {
   await page.goto("https://www.amazon.es/");
});

test.describe("Amazon.es", () => {
   test("Search and buy a iPhone 15 by loggin in with a account ", async ({
      page,
   }) => {
      const productToSearch: string = "Iphone 15";
      const homepage = new HomePage(page);
      const productpage = new ProductPage(page);
      const checkoutpage = new CheckOutPage(page);

      await homepage.searchProducts(productToSearch);
      await homepage.clickOnFirstProduct(productToSearch);


      await expect(page.locator("#productTitle")).toContainText("iPhone");
      await productpage.addToCart();
      // await productpage.addProtection("yes")
      await productpage.proceedToCheckOut();
      await checkoutpage.signOnAmazon("juanjose_@hotmail.es", "secretxxx!");
   });

   test("Search and buy a iPhone 15 with a new user in Amazon", async ({
      page,
   }) => {
      const email = faker.internet.email();
      const productToSearch: string = "Iphone 15";
      const homepage = new HomePage(page);
      const productpage = new ProductPage(page);
      const checkoutpage = new CheckOutPage(page);

      await homepage.searchProducts(productToSearch);
      await homepage.clickOnFirstProduct(productToSearch);

      await expect(page.locator("#productTitle")).toContainText("iPhone");
      await productpage.addToCart();
      await productpage.proceedToCheckOut();
      await checkoutpage.signOnAmazon(email, "secretxxx!");
      await checkoutpage.createAccountu();
   });
});
