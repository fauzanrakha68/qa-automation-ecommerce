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

test('@regression total keranjang sesuai harga dikali kuantitas', async ({ page }) => {
  const quantity = 3;
  await page.goto('/product_details/1');
  await page.locator('#quantity').fill(String(quantity));
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'View Cart' }).click();

  const row = page.locator('#cart_info_table tbody tr').first();
  await expect(row.locator('.cart_quantity')).toHaveText(String(quantity));

  const toNumber = (text: string) => Number(text.replace('Rs.', '').trim());
  const price = toNumber(await row.locator('.cart_price p').innerText());
  const total = toNumber(await row.locator('.cart_total_price').innerText());
  expect(total).toBe(price * quantity);
});

test('@regression produk bisa dihapus dari keranjang', async ({ page }) => {
  await page.goto('/product_details/1');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'View Cart' }).click();

  const rows = page.locator('#cart_info_table tbody tr');
  await expect(rows).toHaveCount(1);

  await page.locator('.cart_quantity_delete').click();

  await expect(rows).toHaveCount(0);
});