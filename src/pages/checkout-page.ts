import type { Locator, Page } from "@playwright/test";
import type { CheckoutDetails } from "../types/order.js";

export class CheckoutPage {
  readonly title: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText("Checkout: Your Information", { exact: true });
    this.firstName = page.getByPlaceholder("First Name");
    this.lastName = page.getByPlaceholder("Last Name");
    this.postalCode = page.getByPlaceholder("Zip/Postal Code");
    this.continueButton = page.getByRole("button", { name: "Continue" });
  }

  async fillInformation(details: CheckoutDetails): Promise<void> {
    await this.firstName.fill(details.firstName);
    await this.lastName.fill(details.lastName);
    await this.postalCode.fill(details.postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }
}
