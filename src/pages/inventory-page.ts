import type { Locator, Page } from "@playwright/test";

export class InventoryPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText("Products", { exact: true });
    this.items = page.locator("[data-test='inventory-item']");
    this.cartLink = page.locator("[data-test='shopping-cart-link']");
  }

  item(name: string): Locator {
    return this.items.filter({ hasText: name });
  }

  async lookupProduct(name: string): Promise<void> {
    await this.item(name).waitFor({ state: "visible" });
  }

  async addToCart(name: string): Promise<void> {
    await this.item(name).getByRole("button", { name: "Add to cart" }).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
