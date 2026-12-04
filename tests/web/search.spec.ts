import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/products.page';

test('@smoke search menemukan produk yang diambil dari daftar', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.open();

  const target = await products.getProductName(0);
  const keyword = target.split(' ')[0]; 

  await products.search(keyword);
  expect(await products.getAllProductNames()).toContain(target);
});

test('@regression search tanpa hasil menampilkan daftar kosong', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.open();
  await products.search(`zzz${Date.now()}`);
  await expect(products.productCards).toHaveCount(0);
});