import type { Locator, Page } from "@playwright/test";

export class CheckoutOverviewPage {
  readonly title: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText("Checkout: Overview", { exact: true });
    this.itemNames = page.locator("[data-test='inventory-item-name']");
    this.itemPrices = page.locator("[data-test='inventory-item-price']");
    this.subtotal = page.locator("[data-test='subtotal-label']");
    this.tax = page.locator("[data-test='tax-label']");
    this.total = page.locator("[data-test='total-label']");
    this.finishButton = page.getByRole("button", { name: "Finish" });
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
