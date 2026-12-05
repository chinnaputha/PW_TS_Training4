import { expect, test } from '@playwright/test';

// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

test.describe('Authentication', () => {
  test('@smoke Standard user can sign in to the storefront', async ({ page, browser }) => {
    // 1. Open https://www.saucedemo.com/ in a fresh browser context.
    await page.goto('https://www.saucedemo.com/');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Enter standard_user in Username and secret_sauce in Password, then click Login.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'View details for Sauce Labs Backpack' }).first(),
    ).toBeVisible();

    // 3. As a negative check, use a fresh context and enter locked_out_user with secret_sauce.
    const lockedOutContext = await browser.newContext();
    try {
      const lockedOutPage = await lockedOutContext.newPage();
      await lockedOutPage.goto('https://www.saucedemo.com/');
      await lockedOutPage.getByRole('textbox', { name: 'Username' }).fill('locked_out_user');
      await lockedOutPage.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
      await lockedOutPage.getByRole('button', { name: 'Login' }).click();
      await expect(lockedOutPage).toHaveURL('https://www.saucedemo.com/');
      await expect(lockedOutPage.getByRole('alert')).toHaveText(
        'Epic sadface: Sorry, this user has been locked out.',
      );
    } finally {
      await lockedOutContext.close();
    }
  });
});
