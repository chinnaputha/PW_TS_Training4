import { expect, test } from '@playwright/test';

test('logs in to Premium Banking and logs out', async ({ page }) => {
  const loginUrl = 'https://www.qapractice.com/practice-login-form';

  await page.goto(loginUrl);
  await page.getByRole('textbox', { name: 'Enter your email' }).fill('user@premiumbank.com');
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('Bank@123');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(
    page.getByRole('alert').filter({ hasText: 'Login Successful! Welcome to Premium Banking.' }),
  ).toBeVisible();

  const logoutButton = page.getByRole('button', { name: 'Back To Practice UI Automation Examples ➡️' });
  await expect(logoutButton).toBeVisible();
  await logoutButton.click();

  await expect(page).toHaveURL(/qapractice/); 
});