import { test, expect } from '@playwright/test';

test.describe('Products API', () => {
  test('@smoke GET productsList mengembalikan produk dengan bentuk data yang benar', async ({ request }) => {
    const res = await request.get('/api/productsList');
    const body = JSON.parse(await res.text());

    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
    expect(body.products[0]).toMatchObject({
      id: expect.any(Number),
      name: expect.any(String),
      price: expect.any(String),
      brand: expect.any(String),
    });
  });

  test('@regression POST productsList tidak didukung', async ({ request }) => {
    test.info().annotations.push({ type: 'issue', description: 'BUG-01: HTTP status 200, bukan 405' });
    const res = await request.post('/api/productsList');
    const body = JSON.parse(await res.text());
  
    expect(body.responseCode).toBe(405);
  });

  test('@regression searchProduct menemukan produk yang diambil dari daftar produk', async ({ request }) => {
    const list = JSON.parse(await (await request.get('/api/productsList')).text());
    const target = list.products[0];
    const keyword = target.name.split(' ')[0]; 

    const res = await request.post('/api/searchProduct', {
      form: { search_product: keyword },
    });
    const body = JSON.parse(await res.text());

    expect(body.products.map((p: { id: number }) => p.id)).toContain(target.id);
  });

  test('@regression verifyLogin menolak akun yang tidak terdaftar', async ({ request }) => {
    const res = await request.post('/api/verifyLogin', {
      form: { email: 'tidak.ada@example.com', password: 'salah' },
    });
    const body = JSON.parse(await res.text());

    expect(body.responseCode).toBe(404);
  });
});