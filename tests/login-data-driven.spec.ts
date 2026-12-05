import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'csv-parse/sync';
import { expect, test } from '@playwright/test';
import { LoggedInPage } from '../pages/LoggedInPage';
import { PracticeLoginPage } from '../pages/PracticeLoginPage';

type LoginData = {
  Username: string;
  Password: string;
  Expected: 'Logged In Successfully' | 'Invalid credentials';
};

const csvPath = resolve(__dirname, '../test_data/loginData.csv');
const csvContent = readFileSync(csvPath, 'utf8');
const loginData = parse<LoginData>(csvContent, {
  columns: true,
  skip_empty_lines: true,
  trim: true,
});

test.describe('Login validation from CSV data', () => {
  test.afterEach(async ({}, testInfo) => {
    const result = testInfo.status === 'passed' ? 'PASS' : 'FAIL';
    console.log(`${result}: ${testInfo.title}`);
  });

  for (const data of loginData) {
    test(`${data.Username} - ${data.Expected}`, async ({ page }) => {
      const loginPage = new PracticeLoginPage(page);
      await loginPage.goto();
      await loginPage.login(data.Username, data.Password);

      if (data.Expected === 'Logged In Successfully') {
        const loggedInPage = new LoggedInPage(page);
        await expect(page).toHaveURL(/\/logged-in-successfully\/?$/);
        await expect(loggedInPage.successHeading).toBeVisible();
        await expect(loggedInPage.successMessage).toBeVisible();
      } else {
        await expect(loginPage.errorMessage).toBeVisible();
      }
    });
  }
});
