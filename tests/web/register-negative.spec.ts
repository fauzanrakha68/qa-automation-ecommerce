import { test, expect } from '../../fixtures/user.fixture';
import { RegisterPage } from '../../pages/register.page';

test('@regression registrasi ditolak jika email sudah terdaftar', async ({ page, user }) => {
  const register = new RegisterPage(page);
  await register.open();
  await register.signup(user);
  await expect(page.getByText('Email Address already exist!')).toBeVisible();
});