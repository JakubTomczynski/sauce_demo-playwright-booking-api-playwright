import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  selectors = {
    checkoutTitle: () => this.page.locator('[data-test="title"]', { hasText: 'Checkout: Your Information' }),
    checkoutBtn: () => this.page.locator('#checkout'),
    firstNameInput: () => this.page.locator('[data-test="firstName"]'),
    lastNameInput: () => this.page.locator('[data-test="lastName"]'),
    postalCodeInput: () => this.page.locator('[data-test="postalCode"]'),
    errorMessage: () => this.page.locator('.error-message-container'),
    continueBtn: () => this.page.locator('#continue'),
    completeHeader: () => this.page.locator('[data-test="complete-header"]'),
    checkoutOverview: {
      paymentInfoLabel: () => this.page.locator('[data-test="payment-info-label"]'),
      paymentInfoValue: () => this.page.locator('[data-test="payment-info-value"]'),
      shippingInfoLabel: () => this.page.locator('[data-test="shipping-info-label"]'),
      shippingInfoValue: () => this.page.locator('[data-test="shipping-info-value"]'),
      subtotalLabel: () => this.page.locator('[data-test="subtotal-label"]'),
      taxLabel: () => this.page.locator('[data-test="tax-label"]'),
      totalLabel: () => this.page.locator('[data-test="total-label"]'),
      cancelButton: () => this.page.locator('[data-test="cancel"]'),
      finishButton: () => this.page.locator('[data-test="finish"]'),
    },
  };

  //Methods
  async fillCustomerInfo(firstName: string, lastName: string, zip: string) {
    await this.selectors.firstNameInput().fill(firstName);
    await this.selectors.lastNameInput().fill(lastName);
    await this.selectors.postalCodeInput().fill(zip);
  }

  async verifyPaymentAndShipping() {
    await expect(this.selectors.checkoutOverview.paymentInfoValue()).toContainText('SauceCard');
    await expect(this.selectors.checkoutOverview.shippingInfoValue()).toContainText('Pony Express');
  }

  async verifyTotalSummary(subtotal: string, tax: string, total: string) {
    await expect(this.selectors.checkoutOverview.subtotalLabel()).toHaveText(`Item total: ${subtotal}`);
    await expect(this.selectors.checkoutOverview.taxLabel()).toHaveText(`Tax: ${tax}`);
    await expect(this.selectors.checkoutOverview.totalLabel()).toHaveText(`Total: ${total}`);
  }
  async verifyCompletionScreen() {
    await expect(this.selectors.completeHeader()).toBeVisible();
    await expect(this.selectors.completeHeader()).toHaveText('Thank you for your order!');
  }
  async clickCheckoutBtn() {
    await this.selectors.checkoutBtn().click();
  }
  async clickContinueBtn() {
    await this.selectors.continueBtn().click();
  }

  async finishCheckout() {
    await this.selectors.checkoutOverview.finishButton().click();
  }

  async cancelCheckout() {
    await this.selectors.checkoutOverview.cancelButton().click();
  }
}
