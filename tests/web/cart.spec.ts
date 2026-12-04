import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/products.page';

test('@smoke produk yang ditambahkan muncul di keranjang', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.open();

  const name = await products.getProductName(0); 
  await products.addToCart(0);
  await page.getByRole('link', { name: 'View Cart' }).click();

  await expect(page.locator('#cart_info_table')).toContainText(name);
});