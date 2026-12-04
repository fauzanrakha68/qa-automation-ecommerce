import { Page } from '@playwright/test';
import { User, TEST_CARD } from '../utils/test-data';

export class CartPage {
  constructor(private page: Page) {}

  itemNames() { return this.page.locator('#cart_info_table .cart_description h4 a'); }

  async proceedToCheckout() { await this.page.getByText('Proceed To Checkout').click(); }
  async placeOrder() { await this.page.getByRole('link', { name: 'Place Order' }).click(); }

  async pay(user: User) {
    await this.page.getByTestId('name-on-card').fill(user.name);
    await this.page.getByTestId('card-number').fill(TEST_CARD.number);
    await this.page.getByTestId('cvc').fill(TEST_CARD.cvc);
    await this.page.getByTestId('expiry-month').fill(TEST_CARD.month);
    await this.page.getByTestId('expiry-year').fill(TEST_CARD.year);
    await this.page.getByTestId('pay-button').click();
  }
}