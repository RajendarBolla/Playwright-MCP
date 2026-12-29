import { test, expect, loginAsSauceUser } from "../src/fixtures/test-fixtures.js";
import { products } from "../src/data/products.js";

test("add product to cart", async ({ loginPage, inventoryPage, cartPage }) => {
  await loginAsSauceUser(loginPage, inventoryPage);
  await inventoryPage.addToCart(products.backpack);
  await inventoryPage.openCart();
  await expect(cartPage.title).toBeVisible();
  await expect(cartPage.itemNames).toContainText(products.backpack);
});
