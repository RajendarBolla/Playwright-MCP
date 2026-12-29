import { test, expect, loginAsSauceUser } from "../src/fixtures/test-fixtures.js";
import { products } from "../src/data/products.js";
import { checkoutDetails } from "../src/data/checkout-data.js";
import { validateOrderSummary } from "../src/validators/order-validator.js";

test("@e2e @smoke complete purchase flow", async ({
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
  overviewPage,
  completePage
}) => {
  await loginAsSauceUser(loginPage, inventoryPage);
  await inventoryPage.lookupProduct(products.backpack);
  await inventoryPage.addToCart(products.backpack);
  await inventoryPage.openCart();
  await expect(cartPage.itemNames).toContainText(products.backpack);
  await cartPage.checkout();
  await checkoutPage.fillInformation(checkoutDetails);
  await checkoutPage.continue();
  await validateOrderSummary(overviewPage, {
    itemName: products.backpack,
    itemPrice: 29.99,
    subtotal: 29.99,
    tax: 2.40,
    total: 32.39
  });
  await overviewPage.finish();
  await expect(completePage.confirmation).toBeVisible();
});
