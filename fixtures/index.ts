import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { EnvConfig, loadEnv } from '../utils/env';

type Fixtures = {
  env: EnvConfig;
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  /** A page already signed in as the standard user, sitting on the inventory page. */
  signedIn: InventoryPage;
};

export const test = base.extend<Fixtures>({
  env: async ({}, use) => use(loadEnv()),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  signedIn: async ({ loginPage, inventoryPage, env }, use) => {
    await loginPage.goto();
    await loginPage.login(env.users.standard.username, env.users.standard.password);
    await inventoryPage.expectLoaded();
    await use(inventoryPage);
  },
});

export { expect } from '@playwright/test';
