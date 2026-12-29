import type { ProductUnit } from "@/types/product";

export const MAX_QUANTITY = 20;
export const DELIVERY_FEE = 200;
export const FREE_DELIVERY_MINIMUM = 2500;

export function getStep(unit: ProductUnit): number {
  return unit === "kg" ? 0.25 : 1;
}

export function normalizeQuantity(
  quantity: number,
  unit: ProductUnit
): number {
  const step = getStep(unit);

  if (!Number.isFinite(quantity)) {
    return step;
  }

  return Math.min(
    MAX_QUANTITY,
    Math.max(step, Math.round(quantity / step) * step)
  );
}

export function calculateSubtotal(
  priceCents: number,
  quantity: number,
  unit: ProductUnit
): number {
  return Math.round(
    priceCents * normalizeQuantity(quantity, unit)
  );
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function formatQuantity(
  quantity: number,
  unit: ProductUnit
): string {
  if (unit === "kg") {
    return `${quantity.toFixed(2)} kg`;
  }

  return `${quantity} ${unit}${quantity === 1 ? "" : "s"}`;
}

export function calculateDeliveryFee(
  subtotal: number,
  method: "delivery" | "pickup" = "delivery"
): number {
  if (method === "pickup" || subtotal === 0) {
    return 0;
  }

  return subtotal >= FREE_DELIVERY_MINIMUM
    ? 0
    : DELIVERY_FEE;
}

export function calculateOrderTotal(
  subtotal: number,
  method: "delivery" | "pickup" = "delivery"
): number {
  return subtotal + calculateDeliveryFee(subtotal, method);
}