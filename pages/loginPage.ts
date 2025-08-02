import { Page, expect } from '@playwright/test';

export class LoginPage {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }
  //Selectors
  selectors = {
    username: () => this.page.locator('#user-name'),
    password: () => this.page.locator('#password'),
    loginLogo: () => this.page.locator('.login_logo', { hasText: 'Swag Labs' }),
    loginCredentials: () => this.page.locator('[data-test="login-credentials"]'),
    loginPasswords: () => this.page.locator('[data-test="login-password"]'),
    loginButton: () => this.page.locator('[data-test="login-button"]'),
    errorMessageForLockedUser: () =>
      this.page.locator('[data-test="error"]', { hasText: 'Epic sadface: Sorry, this user has been locked out.' }),
    errorMessageForWrongCreds: () =>
      this.page.locator('[data-test="error"]', { hasText: 'Epic sadface: Username and password do not match any user in this service' }),
  };

  //Methods

  async checkLoginPageUrl() {
    await expect(this.page).toHaveURL('/');
  }
  async checkLoginLogo() {
    await expect(this.selectors.loginLogo()).toBeVisible();
    await expect(this.selectors.loginLogo()).toHaveText('Swag Labs');
  }
  async checkLoginFormFields() {
    expect(this.selectors.username()).toBeTruthy();
    expect(this.selectors.password()).toBeTruthy();
  }

  async checkAcceptedUsername() {
    await expect(this.selectors.loginCredentials()).toBeVisible();
    await expect(this.selectors.loginPasswords()).toBeVisible();
  }

  async loginWithCredentials(loginCredentials: string, loginPasswords: string) {
    await this.selectors.username().fill(loginCredentials);
    await this.selectors.password().fill(loginPasswords);
    await this.selectors.loginButton().click();
  }

  async checkLockedUserErrorMessage() {
    await expect(this.selectors.errorMessageForLockedUser()).toBeVisible();
  }
  async checkWrongCredentialsErrorMessage() {
    await expect(this.selectors.errorMessageForWrongCreds()).toBeVisible();
  }
}
