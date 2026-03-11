import { Page } from '@playwright/test';

export class SearchResultsPage {
  constructor(private page: Page) {}

  async selectFirstProduct() {
    const firstProduct = this.page.locator('div.s-main-slot div[data-component-type="s-search-result"]').first();
    await firstProduct.click();
  }
}