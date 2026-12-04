import { Page } from '@playwright/test';
import { User } from '../utils/test-data';

export class RegisterPage {
  constructor(private page: Page) {}

  async open() { await this.page.goto('/login'); }

  async signup(user: User) {
    await this.page.getByTestId('signup-name').fill(user.name);
    await this.page.getByTestId('signup-email').fill(user.email);
    await this.page.getByTestId('signup-button').click();
  }

  async fillAccountDetails(user: User) {
    await this.page.locator('#id_gender1').check();
    await this.page.getByTestId('password').fill(user.password);
    await this.page.getByTestId('days').selectOption('10');
    await this.page.getByTestId('months').selectOption('5');
    await this.page.getByTestId('years').selectOption('1998');
    await this.page.getByTestId('first_name').fill(user.firstName);
    await this.page.getByTestId('last_name').fill(user.lastName);
    await this.page.getByTestId('address').fill(user.address);
    await this.page.getByTestId('country').selectOption(user.country);
    await this.page.getByTestId('state').fill(user.state);
    await this.page.getByTestId('city').fill(user.city);
    await this.page.getByTestId('zipcode').fill(user.zipcode);
    await this.page.getByTestId('mobile_number').fill(user.mobile);
    await this.page.getByTestId('create-account').click();
  }
}