import { expect, test } from '@playwright/test';
import { LoggedInPage } from '../pages/LoggedInPage';
import { PracticeLoginPage } from '../pages/PracticeLoginPage';

test.describe('Practice Test Automation login', () => {
  test('logs in successfully and returns to the login page after logout', async ({ page }) => {
    const loginPage = new PracticeLoginPage(page);
    await loginPage.goto();
    await expect(loginPage.heading).toBeVisible();

    await loginPage.login('student', 'Password123');

    const loggedInPage = new LoggedInPage(page);
    await expect(page).toHaveURL(/\/logged-in-successfully\/?$/);
    await expect(loggedInPage.successHeading).toBeVisible();
    await expect(loggedInPage.successMessage).toBeVisible();
    await expect(loggedInPage.logoutLink).toBeVisible();

    await loggedInPage.logout();

    await expect(page).toHaveURL(/\/practice-test-login\/?$/);
    await expect(loginPage.heading).toBeVisible();
  });
});
