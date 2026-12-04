import { test, expect } from '../../fixtures/user.fixture';
import { LoginPage } from '../../pages/login.page';
import { MESSAGES } from '../../utils/test-data';

test('@smoke login berhasil dengan akun valid', async ({ page, user }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login(user.email, user.password);
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();
});

test('@regression login gagal dengan password salah', async ({ page, user }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login(user.email, `${user.password}-salah`);
  await expect(page.getByText(MESSAGES.invalidLogin)).toBeVisible();
});

test('@regression logout mengembalikan ke halaman login', async ({ page, user }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login(user.email, user.password);
  await page.getByRole('link', { name: 'Logout' }).click();
  await expect(page).toHaveURL(/\/login/);
});