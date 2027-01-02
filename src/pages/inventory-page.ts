import type { Locator, Page } from "@playwright/test";

export class InventoryPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText("Products", { exact: true });
    this.items = page.locator("[data-test='inventory-item']");
    this.cartLink = page.locator("[data-test='shopping-cart-link']");
    this.cartBadge = page.locator("[data-test='shopping-cart-badge']");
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

  removeButton(name: string): Locator {
    return this.item(name).getByRole("button", { name: "Remove" });
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
