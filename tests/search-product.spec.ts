import { test, expect, loginAsSauceUser } from "../src/fixtures/test-fixtures.js";
import { products } from "../src/data/products.js";

test("lookup exact product in inventory", async ({ loginPage, inventoryPage }) => {
  await loginAsSauceUser(loginPage, inventoryPage);
  await inventoryPage.lookupProduct(products.backpack);
  await expect(inventoryPage.item(products.backpack)).toBeVisible();
});
