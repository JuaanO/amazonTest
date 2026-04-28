import { Locator, Page } from "@playwright/test";
import { faker } from "@faker-js/faker";

export class CheckOutPage {
   readonly page: Page;
   readonly createAccount: Locator;
   readonly buttonContinue: Locator;
   readonly inputEmail: Locator;
   readonly inputName: Locator;
   readonly inputPassword: Locator;
   readonly inputRenterPassword: Locator;
   readonly buttonVerifyEmail: Locator;

   constructor(page: Page) {
      this.page = page;
      this.createAccount = page.getByRole("button", {
         name: "Proceed to create an account",
      });
      this.buttonContinue = page.getByRole("button", { name: "Continue" });
      this.inputEmail = page.getByRole("textbox", {
         name: "Enter mobile number or email",
      });
      this.inputName = page.getByRole("textbox", { name: "Your name" });
      this.inputPassword = page.getByRole("textbox", {
         name: "Password (at least 6 characters)",
      });
      this.inputRenterPassword = page.getByRole("textbox", {
         name: "Re-enter password",
      });
      this.buttonVerifyEmail = page.getByRole("button", {
         name: "Continue Verify mobile number Verify e-mail",
      });
   }

   async signOnAmazon(username: string, password: string) {
      await this.inputEmail.fill(username);
      await this.buttonContinue.click();
   }

   async createAccountAmazon() {
      const email = faker.internet.email();
      const name = faker.person.firstName();
      const lastName = faker.person.lastName();
   }

   async proceedToCreateAccount() {
      await this.buttonContinue.click();
   }

   async createAccountu() {
      const name = faker.person.firstName();
      const password = faker.internet.password();
      const email = faker.internet.email();

      await this.createAccount.click();
      await this.inputName.fill(name);
      await this.inputPassword.fill(password);
      await this.inputRenterPassword.fill(password);
      await this.buttonVerifyEmail.click();
   }
}
