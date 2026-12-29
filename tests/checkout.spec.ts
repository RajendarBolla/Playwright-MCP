import { test, expect, loginAsSauceUser } from "../src/fixtures/test-fixtures.js";
import { products } from "../src/data/products.js";
import { checkoutDetails } from "../src/data/checkout-data.js";

test("enter checkout details", async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
  await loginAsSauceUser(loginPage, inventoryPage);
  await inventoryPage.addToCart(products.backpack);
  await inventoryPage.openCart();
  await cartPage.checkout();
  await expect(checkoutPage.title).toBeVisible();
  await checkoutPage.fillInformation(checkoutDetails);
  await checkoutPage.continue();
});
