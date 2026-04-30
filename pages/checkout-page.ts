import { Page } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { HelperBase } from "./helperBase";

export class CheckOutPage extends HelperBase {
   constructor(page: Page) {
      super(page);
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
