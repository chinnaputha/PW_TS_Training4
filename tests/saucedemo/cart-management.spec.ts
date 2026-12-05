import { expect, test } from '@playwright/test';

// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

test.describe('Cart management', () => {
  test('@sanity Add products to the cart and remove an item', async ({ page }) => {
    // 1. Sign in with standard_user / secret_sauce and open the inventory page.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    console.log('Inventory page URL:', page.url()); 
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // 2. Click Add to cart for Sauce Labs Onesie and Sauce Labs Bike Light.
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();

    // 3. Open the Cart.
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Onesie' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Bike Light' })).toBeVisible();
    await expect(page.getByText('$7.99', { exact: true })).toBeVisible();
    await expect(page.getByText('$9.99', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();

    // 4. Remove Sauce Labs Onesie.
    await page.locator('[data-test="remove-sauce-labs-onesie"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 1 items' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Onesie' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Bike Light' })).toBeVisible();

    // 5. Click Continue Shopping.
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});
