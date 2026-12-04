import { test, expect } from '../../fixtures/user.fixture';
import { LoginPage } from '../../pages/login.page';
import { ProductsPage } from '../../pages/products.page';
import { CartPage } from '../../pages/cart.page';

test('@regression checkout berhasil untuk user yang login', async ({ page, user }) => {
  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await login.open();
  await login.login(user.email, user.password);

  await products.open();
  const name = await products.getProductName(0);
  await products.addToCart(0);
  await page.getByRole('link', { name: 'View Cart' }).click();
  await expect(cart.itemNames()).toHaveText([name]);

  await cart.proceedToCheckout();
  await cart.placeOrder();
  await cart.pay(user);
  await expect(page.getByTestId('order-placed')).toBeVisible();
});