import { waitAndClick } from '../utils/helpers';
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Locator, expect } from '@playwright/test';

export class CheckoutOverviewPage extends BasePage {
  private pageTitle: Locator;
  private paymentInformation: Locator;
  private shippingInformation: Locator;
  private priceTotal: Locator;
  private taxLabel: Locator;
  private totalLabel: Locator;
  private finishButton: Locator;
  private inventoryItemName: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.page.locator('[data-test="title"]');

    this.paymentInformation = this.page.locator('[data-test="payment-info-value"]');
    this.shippingInformation = this.page.locator('[data-test="shipping-info-value"]');
    this.priceTotal = this.page.locator('[data-test="subtotal-label"]');
    this.taxLabel = this.page.locator('[data-test="tax-label"]');
    this.totalLabel = this.page.locator('[data-test="total-label"]');
    this.finishButton = this.page.locator('[data-test="finish"]');
    this.inventoryItemName = this.page.locator('[data-test="inventory-item-name"]');
  }

  async verifyCheckoutOverviewIsVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Overview');
    await expect(this.finishButton).toBeVisible();
  }

  async verifyOrderSummary(productName: string): Promise<void> {
    await expect(this.inventoryItemName).toHaveText(productName);
  }

  async verifyPaymentAndShippingInfo(): Promise<void> {
    await expect(this.paymentInformation).toBeVisible();
    await expect(this.shippingInformation).toBeVisible();
  }

  async verifyPricingInformation(): Promise<void> {
    await expect(this.priceTotal).toBeVisible();
    await expect(this.taxLabel).toBeVisible();
    await expect(this.totalLabel).toBeVisible();
  }

  async clickFinishButton(): Promise<void> {
    await waitAndClick(this.finishButton);
  }
}
