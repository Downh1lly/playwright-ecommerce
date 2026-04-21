import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import {users} from '../test-data/users';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';


type TestState = {
  withProducts(productNames: string[]): Promise<void>;
  goToCart(): Promise<void>;
  goToCheckout(): Promise<void>;
  fillCheckout(first: string, last: string, zip: string): Promise<void>;
};

type MyFixtures = {
  loginPage: LoginPage;
  loggedInPage: Page;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  checkoutPageWithItem: CheckoutPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  testState: TestState;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await use(page);
  },
  productsPage: async({page}, use) => {
    const productsPage = new ProductsPage(page);
    await use(productsPage);
  },
  cartPage: async({page}, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  checkoutPage: async({page}, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },
//   checkoutPageWithItem: async ({ productsPage, cartPage, checkoutPage }, use) => {
//     await productsPage.goto();
//     await productsPage.addProductToCart('Sauce Labs Backpack');
//     await productsPage.openCart();
//     await cartPage.checkout();

//     await use(checkoutPage);
// },
checkoutOverviewPage: async ({ page }, use) => {
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await use(checkoutOverviewPage);
},
testState: async ({ productsPage, cartPage, checkoutPage }, use) => {

  const state: TestState = {

    async withProducts(productNames: string[]) {
      await productsPage.goto();
      await productsPage.addProductsToCart(productNames);
    },

    async goToCart() {
      await productsPage.openCart();
    },

    async goToCheckout() {
      await cartPage.checkout();
    },

    async fillCheckout(first: string, last: string, zip: string) {
      await checkoutPage.fillCheckoutInformation(first, last, zip);
      await checkoutPage.continueToOverview();
    }

  };

  await use(state);
}
});

export { expect } from '@playwright/test';