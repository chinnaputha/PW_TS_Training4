import { expect, test } from '@playwright/test';

test('shows an error for invalid Shopify demo credentials', async ({ page }) => {
  await page.goto('https://sauce-demo.myshopify.com/account/login');

  await page.getByRole('textbox', { name: 'Email Address' }).fill('Admin@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Sign In' }).click();

  const shopSignInDialog = page.getByRole('dialog', { name: 'Sign in with Shop' });
  await expect(shopSignInDialog).toBeVisible();
  await shopSignInDialog.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('button', { name: 'Sign In' }).click({ force: true });

  await expect(page.getByText('Incorrect email or password.', { exact: true })).toBeVisible();
});
