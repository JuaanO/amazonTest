import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/home-page";

test("Search for a product", async ({ page }) => {
   const productToSearch: string = "Iphone 15";
   const hp = new HomePage(page);
   await hp.goto();
   await hp.searchProducts(productToSearch);
   await hp.clickOnFirstProduct(productToSearch);
   await expect(page.locator("#productTitle")).toContainText("iPhone");
});