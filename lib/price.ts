// Shows a product price, or "Price to confirm" while a product has no price set.
export function priceLabel(price: number | null | undefined): string {
  return typeof price === "number" ? `$${price}` : "Price to confirm";
}
