import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://www.amazon.fr');
  }

  async acceptCookies() {
    const acceptButton = this.page.getByLabel('Accept');
    if (await acceptButton.isVisible()) {
      await acceptButton.click();
    }
  }

  async search(term: string) {
    await this.page.getByPlaceholder('Search Amazon.fr').fill(term);
    await this.page.getByRole('button', { name: 'Go', exact: true }).click();
  }
}