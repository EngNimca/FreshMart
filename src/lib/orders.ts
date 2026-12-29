import type { Order, PaymentMethod } from "@/types/order";
import type { CartLine, DeliveryMethod } from "@/types/shop";

import { getProduct } from "@/data/products";

import {
  calculateSubtotal,
  calculateDeliveryFee,
  normalizeQuantity,
} from "@/lib/pricing";

const ORDER_KEY = "freshmart-order-v1";

export function createOrder(
  cartItems: CartLine[],
  deliveryMethod: DeliveryMethod,
  paymentMethod: PaymentMethod
): Order {
  const items = cartItems.map(({ product, quantity }) => ({
    slug: product.slug,
    name: product.name,
    unit: product.unit,
    quantity,
    unitPriceCents: product.priceCents,

    subtotal: calculateSubtotal(
      product.priceCents,
      quantity,
      product.unit
    ),
  }));

  const subtotal = items.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  const deliveryFee = calculateDeliveryFee(
    subtotal,
    deliveryMethod
  );

  return {
    id: `FM-${crypto.randomUUID().toUpperCase()}`,
    createdAt: new Date().toISOString(),
    items,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    deliveryMethod,
    paymentMethod,
  };
}

export function saveOrder(order: Order): boolean {
  try {
    localStorage.setItem(
      ORDER_KEY,
      JSON.stringify(order)
    );

    return true;
  } catch {
    return false;
  }
}

export function getOrderSnapshot(): string | null {
  try {
    return localStorage.getItem(ORDER_KEY);
  } catch {
    return null;
  }
}

export function getServerOrderSnapshot(): undefined {
  return undefined;
}

export function subscribeOrder(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === ORDER_KEY || event.key === null) {
      listener();
    }
  }

  window.addEventListener("storage", onStorage);

  return () =>
    window.removeEventListener("storage", onStorage);
}

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseOrder(raw: string | null): Order | null {
  if (!raw) return null;

  try {
    const order: unknown = JSON.parse(raw);

    if (!isRecord(order)) return null;

    if (typeof order.id !== "string") return null;

    if (
      typeof order.createdAt !== "string" ||
      !Number.isFinite(Date.parse(order.createdAt))
    ) {
      return null;
    }

    if (
      order.deliveryMethod !== "delivery" &&
      order.deliveryMethod !== "pickup"
    ) {
      return null;
    }

    if (
      order.paymentMethod !== "cash" &&
      order.paymentMethod !== "mobile-money"
    ) {
      return null;
    }

    if (
      !Array.isArray(order.items) ||
      order.items.length === 0
    ) {
      return null;
    }

    const items: Order["items"] = [];

    for (const value of order.items as unknown[]) {
      if (!isRecord(value)) return null;

      if (typeof value.slug !== "string") return null;

      const product = getProduct(value.slug);

      if (!product) return null;

      if (
        typeof value.quantity !== "number" ||
        !Number.isFinite(value.quantity) ||
        value.quantity !==
          normalizeQuantity(value.quantity, product.unit)
      ) {
        return null;
      }

      if (
        typeof value.unitPriceCents !== "number" ||
        !Number.isSafeInteger(value.unitPriceCents) ||
        value.unitPriceCents <= 0
      ) {
        return null;
      }

      items.push({
        slug: product.slug,
        name: product.name,
        unit: product.unit,
        quantity: value.quantity,
        unitPriceCents: value.unitPriceCents,

        subtotal: calculateSubtotal(
          value.unitPriceCents,
          value.quantity,
          product.unit
        ),
      });
    }

    const subtotal = items.reduce(
      (total, item) => total + item.subtotal,
      0
    );

    const deliveryFee = calculateDeliveryFee(
      subtotal,
      order.deliveryMethod
    );

    return {
      id: order.id,
      createdAt: order.createdAt,
      items,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      deliveryMethod: order.deliveryMethod,
      paymentMethod: order.paymentMethod,
    };
  } catch {
    return null;
  }
}

export function getPaymentLabel(
  payment: PaymentMethod,
  delivery: DeliveryMethod
): string {
  if (payment === "mobile-money") {
    return "Mobile money (simulation)";
  }

  return delivery === "pickup"
    ? "Pay at pickup (demo)"
    : "Cash on delivery (demo)";
}