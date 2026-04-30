import { test, expect } from "./fixtures";
import { faker } from "@faker-js/faker";

test.beforeEach(async ({ page }) => {
   await page.goto("https://www.amazon.es/");
});

test.describe("Amazon.es", () => {
   test("Search and buy a iPhone 15 by loggin in with a account ", async ({
      page,
      pages,
   }) => {
      const productToSearch: string = "Iphone 15";
      await pages.getHomePage().searchProducts(productToSearch);
      await pages.getHomePage().clickOnFirstProduct(productToSearch);
      await expect(page.locator("#productTitle")).toContainText("iPhone");
      await pages.getProductPage().addToCart();
      // await pages.getProductPage().addProtection("yes")
      await pages.getProductPage().proceedToCheckOut();
      await pages
         .getCheckoutPage()
         .signOnAmazon("juanjose_@hotmail.es", "secretxxx!");
   });

   test("Search and buy a iPhone 15 with a new user in Amazon", async ({
      page,
      pages,
   }) => {
      const email = faker.internet.email();
      const productToSearch: string = "Iphone 15";
      await pages.getHomePage().searchProducts(productToSearch);
      await pages.getHomePage().clickOnFirstProduct(productToSearch);
      await expect(page.locator("#productTitle")).toContainText("iPhone");
      await pages.getProductPage().addToCart();
      await pages.getProductPage().proceedToCheckOut();
      await pages.getCheckoutPage().signOnAmazon(email, "secretxxx!");
      await pages.getCheckoutPage().createAccountu();
   });
});
