import { test, expect, loginAsSauceUser } from "../src/fixtures/test-fixtures.js";
import { products } from "../src/data/products.js";

test("add product to cart", async ({ loginPage, inventoryPage, cartPage }) => {
  await loginAsSauceUser(loginPage, inventoryPage);
  await inventoryPage.addToCart(products.backpack);
  await expect(inventoryPage.cartBadge).toHaveText("1");
  await expect(inventoryPage.removeButton(products.backpack)).toBeVisible();
  await inventoryPage.openCart();
  await expect(cartPage.title).toBeVisible();
  await expect(cartPage.itemNames).toHaveCount(1);
  await expect(cartPage.itemNames).toHaveText([products.backpack]);
  await expect(cartPage.itemQuantity(products.backpack)).toHaveText("1");
  await expect(cartPage.itemPrice(products.backpack)).toHaveText("$29.99");
});
