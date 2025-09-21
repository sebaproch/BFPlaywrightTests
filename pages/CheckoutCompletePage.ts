import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Locator, expect } from '@playwright/test';

export class CheckoutCompletePage extends BasePage {
  private pageTitle: Locator;
  private completeHeader: Locator;
  private completeText: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.page.locator('[data-test="title"]');
    this.completeHeader = this.page.locator('[data-test="complete-header"]');
    this.completeText = this.page.locator('[data-test="complete-text"]');
  }

  async verifyOrderCompleted(): Promise<void> {
    await this.pageTitle.waitFor({ state: 'visible' });
    await expect(this.pageTitle).toHaveText('Checkout: Complete!');
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
    await expect(this.completeText).toContainText('Your order has been dispatched');
  }
}
