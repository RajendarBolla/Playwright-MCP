import type { Locator, Page } from "@playwright/test";

export class OrderCompletePage {
  readonly title: Locator;
  readonly confirmation: Locator;
  readonly backHome: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText("Checkout: Complete!", { exact: true });
    this.confirmation = page.getByText("Thank you for your order!", { exact: true });
    this.backHome = page.getByRole("button", { name: "Back Home" });
  }
}
