import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async goToCart() {
    await this.page.locator('#sw-gtc').click();
  }

  async proceedToCheckout() {
    await this.page.locator('#sc-buy-box-ptc-button').click();
  }
}