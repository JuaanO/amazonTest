import { Page, Locator } from "@playwright/test";

export class HelperBase {
   readonly page: Page;

   // Home / search locators
   readonly buttonAccept: Locator;
   readonly searchProductLocator: Locator;
   readonly buttonContinueShopping: Locator;
   readonly buttonsearchProduct: Locator;

   // Auth / account locators
   readonly createAccount: Locator;
   readonly buttonContinue: Locator;
   readonly inputEmail: Locator;
   readonly inputName: Locator;
   readonly inputPassword: Locator;
   readonly inputRenterPassword: Locator;
   readonly buttonVerifyEmail: Locator;

   // Product / cart locators
   readonly buttonAddToCart: Locator;
   readonly buttonNotToAddProtection: Locator;
   readonly buttonToAddProtection: Locator;
   readonly buttonToCheckout: Locator;

   constructor(page: Page) {
      this.page = page;
      this.buttonAccept = this.buildAcceptButton();
      this.searchProductLocator = this.buildSearchProductLocator();
      this.buttonContinueShopping = this.buildContinueShoppingButton();
      this.buttonsearchProduct = this.buildSearchButton();

      this.createAccount = this.buildCreateAccountButton();
      this.buttonContinue = this.buildContinueButton();
      this.inputEmail = this.buildEmailInput();
      this.inputName = this.buildNameInput();
      this.inputPassword = this.buildPasswordInput();
      this.inputRenterPassword = this.buildReenterPasswordInput();
      this.buttonVerifyEmail = this.buildVerifyEmailButton();

      this.buttonAddToCart = this.buildAddToCartButton();
      this.buttonNotToAddProtection = this.buildNotToAddProtectionButton();
      this.buttonToAddProtection = this.buildAddProtectionButton();
      this.buttonToCheckout = this.buildCheckoutButton();
   }

   private buildAcceptButton(): Locator {
      return this.page.getByRole("button", { name: "Accept" });
   }

   private buildSearchProductLocator(): Locator {
      return this.page.getByRole("searchbox", { name: "Search Amazon.es" });
   }

   private buildContinueShoppingButton(): Locator {
      return this.page.getByRole("button", { name: "Seguir comprando" });
   }

   private buildSearchButton(): Locator {
      return this.page.getByRole("button", { name: "Go", exact: true });
   }

   private buildCreateAccountButton(): Locator {
      return this.page.getByRole("button", {
         name: "Proceed to create an account",
      });
   }

   private buildContinueButton(): Locator {
      return this.page.getByRole("button", { name: "Continue" });
   }

   private buildEmailInput(): Locator {
      return this.page.getByRole("textbox", {
         name: "Enter mobile number or email",
      });
   }

   private buildNameInput(): Locator {
      return this.page.getByRole("textbox", { name: "Your name" });
   }

   private buildPasswordInput(): Locator {
      return this.page.getByRole("textbox", {
         name: "Password (at least 6 characters)",
      });
   }

   private buildReenterPasswordInput(): Locator {
      return this.page.getByRole("textbox", { name: "Re-enter password" });
   }

   private buildVerifyEmailButton(): Locator {
      return this.page.getByRole("button", {
         name: "Continue Verify mobile number Verify e-mail",
      });
   }

   private buildAddToCartButton(): Locator {
      return this.page.getByRole("button", { name: "Add to basket" });
   }

   private buildNotToAddProtectionButton(): Locator {
      return this.page.getByRole("button", { name: "No, thank you" });
   }

   private buildAddProtectionButton(): Locator {
      return this.page.getByRole("button", { name: "Add protection" });
   }

   private buildCheckoutButton(): Locator {
      return this.page.getByRole("button", {
         name: "Proceed to Checkout (1 item) Check out Amazon Basket",
      });
   }
}
