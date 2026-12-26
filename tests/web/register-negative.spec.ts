import { test, expect } from '../../fixtures/user.fixture';
import { RegisterPage } from '../../pages/register.page';

test('@regression registrasi ditolak jika email sudah terdaftar', async ({ page, user }) => {
  const register = new RegisterPage(page);
  await register.open();
  await register.signup(user);
  await expect(page.getByText('Email Address already exist!')).toBeVisible();
});

test('@regression registrasi ditolak jika field wajib kosong', async ({ page }) => {
  const register = new RegisterPage(page);
  await register.open();

  await page.getByTestId('signup-button').click();

  const nameIsValid = await page.getByTestId('signup-name')
    .evaluate((el: HTMLInputElement) => el.validity.valid);
  expect(nameIsValid).toBe(false);
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByTestId('signup-button')).toBeVisible();
});