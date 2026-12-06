import { test, expect } from '@playwright/test';
import { RegisterPage } from '../../pages/register.page';
import { buildUser, User } from '../../utils/test-data';

let user: User;

test.afterEach(async ({ request }) => {
  if (!user) return;
  await request.delete('/api/deleteAccount', { form: { email: user.email, password: user.password } });
});

test('@smoke registrasi akun baru berhasil', async ({ page }) => {
  user = buildUser();
  const register = new RegisterPage(page);

  await register.open();
  await register.signup(user);
  await register.fillAccountDetails(user);
  await expect(page.getByTestId('account-created')).toBeVisible();

  await page.getByTestId('continue-button').click();
  await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();
});