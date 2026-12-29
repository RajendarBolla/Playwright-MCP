import { test as base, expect } from "@playwright/test";
import { loadEnvironment } from "../config/environment.js";
import { LoginPage } from "../pages/login-page.js";
import { InventoryPage } from "../pages/inventory-page.js";
import { CartPage } from "../pages/cart-page.js";
import { CheckoutPage } from "../pages/checkout-page.js";
import { CheckoutOverviewPage } from "../pages/checkout-overview-page.js";
import { OrderCompletePage } from "../pages/order-complete-page.js";

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  overviewPage: CheckoutOverviewPage;
  completePage: OrderCompletePage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
  overviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  completePage: async ({ page }, use) => use(new OrderCompletePage(page))
});

export { expect };

export async function loginAsSauceUser(
  loginPage: LoginPage,
  inventoryPage: InventoryPage
): Promise<void> {
  const environment = loadEnvironment();
  await loginPage.goto();
  await loginPage.login(environment.username, environment.password);
  await expect(inventoryPage.title).toBeVisible();
}
