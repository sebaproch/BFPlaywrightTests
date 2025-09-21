import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CHECKOUT_DATA, TEST_USERS } from '../data/TestData';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutStepOnePage } from '../pages/CheckoutStepOnePage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { Quantity } from '../enums/Quantity';

test.describe('Saucedemo Tests', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutStepOnePage: CheckoutStepOnePage;
  let checkoutOverviewPage: CheckoutOverviewPage;
  let checkoutCompletePage: CheckoutCompletePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutStepOnePage = new CheckoutStepOnePage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    checkoutCompletePage = new CheckoutCompletePage(page);
  });

  test('A - Correctly placing an order for a product on Saucedemo', async () => {
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageIsVisible();
    await loginPage.clearLoginForm();
    await loginPage.login(TEST_USERS.STANDARD.username, TEST_USERS.STANDARD.password);

    await inventoryPage.verifyInventoryPageIsVisible();
    const productName = await inventoryPage.getProductName();
    await inventoryPage.addFirstProductToCart();
    await inventoryPage.verifyCartItemsCount(Quantity.ONE);
    await inventoryPage.goToCart();

    await cartPage.verifyCartPageTitle();
    await cartPage.verifyCartItemsCount(Quantity.ONE);
    await cartPage.verifyInventoryItemQuantity(Quantity.ONE);
    await cartPage.verifyProductInCart(productName);
    await cartPage.proceedToCheckout();

    await checkoutStepOnePage.verifyCheckoutStepOneIsVisible();
    await checkoutStepOnePage.fillCheckoutInformation(
      CHECKOUT_DATA.VALID_USER.firstName,
      CHECKOUT_DATA.VALID_USER.lastName,
      CHECKOUT_DATA.VALID_USER.postalCode
    );
    await checkoutStepOnePage.clickContinue();
    await checkoutOverviewPage.verifyCheckoutOverviewIsVisible();
    await checkoutOverviewPage.verifyOrderSummary(productName);
    await checkoutOverviewPage.verifyPaymentAndShippingInfo();
    await checkoutOverviewPage.verifyPricingInformation();
    await checkoutOverviewPage.clickFinishButton();
    await checkoutCompletePage.verifyOrderCompleted();
  });

  test('B - Removing a product from the cart', async () => {
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageIsVisible();
    await loginPage.clearLoginForm();
    await loginPage.login(TEST_USERS.STANDARD.username, TEST_USERS.STANDARD.password);

    await inventoryPage.verifyInventoryPageIsVisible();
    const productName = await inventoryPage.getProductName();
    await inventoryPage.addFirstProductToCart();
    await inventoryPage.verifyCartItemsCount(Quantity.ONE);
    await inventoryPage.goToCart();

    await cartPage.verifyCartPageTitle();
    await cartPage.verifyCartItemsCount(Quantity.ONE);
    await cartPage.verifyInventoryItemQuantity(Quantity.ONE);
    await cartPage.verifyProductInCart(productName);
    await cartPage.clickRemoveButton();
    await inventoryPage.verifyCartItemsCount(Quantity.ZERO);
    await cartPage.verifyCartItemsCount(Quantity.ZERO);
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  test.afterAll(async ({ browser }) => {
    await browser.close();
  });
});
