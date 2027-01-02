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

  item(name: string): Locator {
    return this.page.locator("[data-test='inventory-item']").filter({ hasText: name });
  }

  itemQuantity(name: string): Locator {
    return this.item(name).locator("[data-test='item-quantity']");
  }

  itemPrice(name: string): Locator {
    return this.item(name).locator("[data-test='inventory-item-price']");
  }
}
