import { test, expect, loginAsSauceUser } from "../src/fixtures/test-fixtures.js";
import { products } from "../src/data/products.js";
import { checkoutDetails } from "../src/data/checkout-data.js";
import { validateOrderSummary } from "../src/validators/order-validator.js";

test("validate order details and totals", async ({ loginPage, inventoryPage, cartPage, checkoutPage, overviewPage }) => {
  await loginAsSauceUser(loginPage, inventoryPage);
  await inventoryPage.addToCart(products.backpack);
  await inventoryPage.openCart();
  await cartPage.checkout();
  await checkoutPage.fillInformation(checkoutDetails);
  await checkoutPage.continue();
  await expect(overviewPage.title).toBeVisible();
  await validateOrderSummary(overviewPage, {
    itemName: products.backpack,
    itemPrice: 29.99,
    subtotal: 29.99,
    tax: 2.40,
    total: 32.39
  });
});
