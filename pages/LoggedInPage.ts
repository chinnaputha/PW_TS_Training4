import { type Locator, type Page } from '@playwright/test';

export class LoggedInPage {
  readonly successHeading: Locator;
  readonly successMessage: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.successHeading = page.getByRole('heading', { name: 'Logged In Successfully' });
    this.successMessage = page.getByText(
      'Congratulations student. You successfully logged in!',
      { exact: true },
    );
    this.logoutLink = page.getByRole('link', { name: 'Log out' });
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
