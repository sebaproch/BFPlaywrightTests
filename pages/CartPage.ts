import { waitAndClick } from '../utils/helpers';
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Locator, expect } from '@playwright/test';

export class CartPage extends BasePage {
  private pageTitle: Locator;
  private cartItems: Locator;
  private checkoutButton: Locator;
  private inventoryItemName: Locator;
  private inventoryItemPrice: Locator;
  private inventoryItemQuantity: Locator;
  private removeFromCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.page.locator('[data-test="title"]');
    this.cartItems = this.page.locator('[data-test="inventory-item"]');
    this.checkoutButton = this.page.getByRole('button', { name: 'Checkout' });
    this.inventoryItemName = this.page.locator('[data-test="inventory-item-name"]');
    this.inventoryItemPrice = this.page.locator('[data-test="inventory-item-price"]');
    this.inventoryItemQuantity = this.page.locator('[data-test="item-quantity"]');
    this.removeFromCartButton = this.page.getByRole('button', {
      name: 'Remove',
    });
  }

  async proceedToCheckout(): Promise<void> {
    await waitAndClick(this.checkoutButton);
    await this.waitForPageLoad();
  }

  async verifyCartPageTitle(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Your Cart');
  }

  async verifyCartItemsCount(expectedCount: number) {
    await expect(this.cartItems).toHaveCount(expectedCount);
  }

  async verifyProductInCart(productName: string): Promise<void> {
    const names = await this.getCartItemsNames();
    const found = names.some((name) => name.trim().includes(productName));
    expect(found).toBeTruthy();
  }

  async getCartItemsNames(): Promise<string[]> {
    const names = await this.inventoryItemName.allTextContents();
    return names;
  }

  async getCartItemsCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async getInventoryItemQuantity(): Promise<number> {
    const text = await this.inventoryItemQuantity.textContent();
    return text ? parseInt(text.trim(), 10) : 0;
  }
  async verifyInventoryItemQuantity(expectedQuantity: number): Promise<void> {
    const quantity = await this.getInventoryItemQuantity();
    expect(quantity).toBe(expectedQuantity);
  }

  async clickRemoveButton(): Promise<void> {
    await waitAndClick(this.removeFromCartButton);
  }
}
