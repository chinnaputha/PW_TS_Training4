import { expect, test } from '@playwright/test';

// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts



test.describe('Product discovery', () => {
  test('@regressionSort inventory and inspect a product detail', async ({ page }) => {
    // 1. Sign in with standard_user / secret_sauce.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'View details for Sauce Labs Backpack' }).first(),
    ).toBeVisible();

    // 2. Select Price (low to high) from Sort products.
    await page.getByRole('combobox', { name: 'Sort products' }).selectOption({ label: 'Price (low to high)' });
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toHaveValue('lohi');
    const firstItem = page.locator('[data-test="inventory-item"]').first();
    await expect(firstItem).toContainText('Sauce Labs Onesie');
    await expect(firstItem).toContainText('$7.99');

    // 3. Open the Sauce Labs Onesie product using its product name or View details control.
    await page.getByRole('button', { name: 'View details for Sauce Labs Onesie' }).first().click();
    await expect(page).toHaveURL(/\/inventory-item\.html/);
    await expect(page.getByText('Sauce Labs Onesie', { exact: true })).toBeVisible();
    await expect(
      page.getByText(
        'Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won\'t unravel.',
        { exact: true },
      ),
    ).toBeVisible();
    await expect(page.getByText('$7.99', { exact: true })).toBeVisible();
    await expect(page.getByRole('main').getByRole('button', { name: 'Add to cart' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();

    // 4. Click Back to products.
    await page.getByRole('button', { name: 'Back to products' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toBeVisible();
  });
});
