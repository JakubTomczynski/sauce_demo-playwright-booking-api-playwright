import { expect } from '@playwright/test';
import { test } from '../fixtures/classFixture';
import { lockedUser, problemUser, standardUser } from '../utils/testData';

test.describe('User login tests', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await page.goto('/');
    await loginPage.checkLoginPageUrl();
    await loginPage.checkLoginLogo();
    await loginPage.checkLoginFormFields();
    await loginPage.checkAcceptedUsername();
  });

  test('Login with valid credentials', async ({ loginPage, cartPage }) => {
    await loginPage.loginWithCredentials(standardUser.userLogin, standardUser.userPassword);
    await expect(cartPage.selectors.shoppingCartIcon()).toBeVisible();
  });
  test('Login with locked user credentials', async ({ loginPage }) => {
    await test.step('Check error message pop up properly', async () => {
      await loginPage.loginWithCredentials(lockedUser.userLogin, lockedUser.userPassword);
      await loginPage.checkLockedUserErrorMessage();
    });
  });
  test('Login with invalid credentials', async ({ loginPage }) => {
    await loginPage.loginWithCredentials(problemUser.userLogin, 'ThisIsMyPasswordOMG');
    await loginPage.checkWrongCredentialsErrorMessage();
  });
});
