import { expect } from "@playwright/test";
import type { OrderSummary } from "../types/order.js";
import { parseMoney } from "../utils/money.js";
import type { CheckoutOverviewPage } from "../pages/checkout-overview-page.js";

export async function validateOrderSummary(
  page: CheckoutOverviewPage,
  expected: OrderSummary
): Promise<void> {
  await expect(page.itemNames).toContainText(expected.itemName);
  await expect(page.itemPrices).toContainText(expected.itemPrice.toFixed(2));
  await expect(page.subtotal).toContainText(expected.subtotal.toFixed(2));
  await expect(page.tax).toContainText(expected.tax.toFixed(2));
  await expect(page.total).toContainText(expected.total.toFixed(2));

  const subtotal = parseMoney(await page.subtotal.textContent() ?? "");
  const tax = parseMoney(await page.tax.textContent() ?? "");
  const total = parseMoney(await page.total.textContent() ?? "");
  expect(subtotal + tax).toBeCloseTo(total, 2);
}
