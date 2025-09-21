import { waitAndClick } from '../utils/helpers';
import { BasePage } from './BasePage';
import { Page } from '@playwright/test';
import { Locator, expect } from '@playwright/test';

export class CheckoutStepOnePage extends BasePage {
  private pageTitle: Locator;
  private firstNameInput: Locator;
  private lastNameInput: Locator;
  private postalCodeInput: Locator;
  private continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.page.locator('[data-test="title"]');
    this.firstNameInput = this.page.getByPlaceholder('First Name');
    this.lastNameInput = this.page.getByPlaceholder('Last Name');
    this.postalCodeInput = this.page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = this.page.locator('[data-test="continue"]');
  }

  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue(): Promise<void> {
    await waitAndClick(this.continueButton);
    await this.waitForPageLoad();
  }

  async verifyCheckoutStepOneIsVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Your Information');
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.postalCodeInput).toBeVisible();
  }
}
