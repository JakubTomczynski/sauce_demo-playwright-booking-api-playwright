import { test } from '../fixtures/classFixture';
import { expect } from '@playwright/test';
import { standardUser } from '../utils/testData';

test.describe('User add product to cart', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await page.goto('/');
    await loginPage.checkLoginPageUrl();
    await loginPage.checkLoginLogo();
    await loginPage.checkLoginFormFields();
    await loginPage.checkAcceptedUsername();
    await loginPage.loginWithCredentials(standardUser.userLogin, standardUser.userPassword);
  });

  test('Check the full path of adding an item to the cart and purchasing and checkout', async ({ checkoutPage, cartPage }) => {
    const name = 'Sauce Labs Fleece Jacket';
    const price = '$49.99';
    const tax = '$4.00';
    const total = '$53.99';
    await test.step('Add items to cart', async () => {
      await expect(cartPage.selectors.shoppingCartIcon()).toBeVisible();
      await cartPage.checkShoppingCartHasItems();
      await expect(cartPage.selectors.itemNo5Img()).toBeVisible();
      await expect(cartPage.selectors.itemNo5Img()).toHaveScreenshot('jacket.png');
      await cartPage.addItemToCart();
    });
    await test.step('Check items added to cart', async () => {
      await cartPage.verifyCartInventory(name);
      await cartPage.verifyItemprice(price);
    });
    await test.step('Item checkout', async () => {
      await checkoutPage.clickCheckoutBtn();
      await checkoutPage.fillCustomerInfo('Jakub', 'AutomationTessster', '27-200');
      await checkoutPage.clickContinueBtn();
      await checkoutPage.verifyPaymentAndShipping();
      await checkoutPage.verifyTotalSummary(price, tax, total);
      await checkoutPage.finishCheckout();
    });
    await test.step('Completion screen', async () => {
      await checkoutPage.verifyCompletionScreen();
    });
  });
});
