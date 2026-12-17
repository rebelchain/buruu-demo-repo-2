/**
 * Checkout pricing helper:
 * clamps discounts above 100% so invoice totals never go negative.
 */
export function calculateTotal(subtotal: number, discountPct: number): number {
  if (subtotal < 0) {
    throw new Error("Subtotal must be non-negative");
  }
  if (discountPct < 0) {
    throw new Error("Discount percentage must be non-negative");
  }

  const clampedDiscountPct = Math.min(discountPct, 100);
  const discounted = subtotal - (subtotal * clampedDiscountPct) / 100;
  return Number(discounted.toFixed(2));
}
