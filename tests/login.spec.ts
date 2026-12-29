import { test, expect, loginAsSauceUser } from "../src/fixtures/test-fixtures.js";

test("login with visual_user", async ({ loginPage, inventoryPage }) => {
  await loginAsSauceUser(loginPage, inventoryPage);
  await expect(inventoryPage.title).toBeVisible();
});
