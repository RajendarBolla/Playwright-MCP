export interface CheckoutDetails {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
}

export interface OrderSummary {
  readonly itemName: string;
  readonly itemPrice: number;
  readonly subtotal: number;
  readonly tax: number;
  readonly total: number;
}
