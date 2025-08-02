import { Page, test as base, request, APIRequestContext } from '@playwright/test';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { LoginPage } from '../pages/loginPage';
import { BookingApi } from '../pages/api/bookingHelper';

export const test = base.extend<{
  page: Page;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  loginPage: LoginPage;
  authToken: string;
  bookingApi: BookingApi;
}>({
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  bookingApi: async ({ request }, use) => {
    const api = new BookingApi(request);
    await use(api);
  },

  authToken: async ({ bookingApi }, use) => {
    const token = await bookingApi.getAuthToken();
    await use(token);
  },
});
