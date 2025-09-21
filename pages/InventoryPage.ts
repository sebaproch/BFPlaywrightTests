import { waitAndClick } from '../utils/helpers';
import { BasePage } from './BasePage';
import { Locator, expect } from '@playwright/test';
import { Page } from '@playwright/test';

export class InventoryPage extends BasePage {
  private pageTitle: Locator;
  private inventoryContainer: Locator;
  private inventoryItem: Locator;
  private firstItemName: Locator;
  private addToCartButton: Locator;
  private headerCartBadge: Locator;
  private cartLink: Locator;
  private shoppingCartBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.page.locator('[data-test="title"]');
    this.inventoryContainer = this.page.locator('[data-test="inventory-container"]');
    this.inventoryItem = this.page.locator('[data-test="inventory-item"]');
    this.firstItemName = this.inventoryItem.first().locator('[data-test="inventory-item-name"]');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.headerCartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.shoppingCartBadge = this.page.locator('[data-test="shopping-cart-badge"]');
  }

  async getProductName(): Promise<string> {
    await this.inventoryItem.first().waitFor({ state: 'visible' });
    const productName = (await this.firstItemName.textContent())?.trim() ?? 'Nieznany produkt';
    return productName;
  }

  async addFirstProductToCart(): Promise<void> {
    await waitAndClick(this.addToCartButton.first());
  }

  async goToCart(): Promise<void> {
    await waitAndClick(this.cartLink);
  }

  async verifyInventoryPageIsVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Products');
    await expect(this.inventoryContainer).toBeVisible();
  }

  async getHeaderCartBadgeCount(): Promise<number> {
    if (await this.headerCartBadge.isVisible()) {
      const text = await this.headerCartBadge.textContent();
      return text ? parseInt(text.trim(), 10) : 0;
    }
    return 0;
  }

  async verifyCartItemsCount(expectedCount: number) {
    const actualCount = await this.getHeaderCartBadgeCount();
    if (actualCount === 0) {
      await expect(this.shoppingCartBadge).not.toBeVisible();
    } else {
      expect(actualCount).toBe(expectedCount);
    }
  }
}
