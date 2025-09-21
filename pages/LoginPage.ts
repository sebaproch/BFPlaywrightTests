import { BasePage } from './BasePage';
import { Locator, expect } from '@playwright/test';
import { Page } from '@playwright/test';

export class LoginPage extends BasePage {
  private usernameInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private loginLogo: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = this.page.getByPlaceholder('Username');
    this.passwordInput = this.page.getByPlaceholder('Password');
    this.loginButton = this.page.locator('#login-button');
    this.loginLogo = this.page.locator('.login_logo');
  }

  async navigateToLoginPage(): Promise<void> {
    await this.navigateTo('https://www.saucedemo.com/');
    await this.waitForPageLoad();
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }

  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }

  async clearLoginForm(): Promise<void> {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  async verifyLoginPageIsVisible(): Promise<void> {
    await expect(this.loginLogo).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }
}
