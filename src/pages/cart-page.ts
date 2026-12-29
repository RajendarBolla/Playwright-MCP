import type { Locator, Page } from "@playwright/test";

export class CartPage {
  readonly title: Locator;
  readonly itemNames: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText("Your Cart", { exact: true });
    this.itemNames = page.locator("[data-test='inventory-item-name']");
    this.checkoutButton = page.getByRole("button", { name: "Checkout" });
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
