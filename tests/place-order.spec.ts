import { test, expect, loginAsSauceUser } from "../src/fixtures/test-fixtures.js";
import { products } from "../src/data/products.js";
import { checkoutDetails } from "../src/data/checkout-data.js";

test("place order", async ({ loginPage, inventoryPage, cartPage, checkoutPage, overviewPage, completePage }) => {
  await loginAsSauceUser(loginPage, inventoryPage);
  await inventoryPage.addToCart(products.backpack);
  await inventoryPage.openCart();
  await cartPage.checkout();
  await checkoutPage.fillInformation(checkoutDetails);
  await checkoutPage.continue();
  await overviewPage.finish();
  await expect(completePage.title).toBeVisible();
  await expect(completePage.confirmation).toBeVisible();
});
