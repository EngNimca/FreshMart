import type {
  Order,
  PaymentMethod,
  MobileMoneyProvider,
} from "@/types/order";

import type {
  CartLine,
  DeliveryMethod,
} from "@/types/shop";

import { getProduct } from "@/data/products";

import {
  calculateSubtotal,
  calculateDeliveryFee,
  normalizeQuantity,
} from "@/lib/pricing";

const STORAGE_KEY = "freshmart-order-v1";
const ORDER_EVENT = "freshmart-order-updated";

const providerLabels: Record<MobileMoneyProvider, string> = {
  evc: "EVC Plus",
  zaad: "ZAAD",
  sahal: "SAHAL",
};

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

export function isMobileMoneyProvider(
  value: unknown
): value is MobileMoneyProvider {
  return (
    value === "evc" ||
    value === "zaad" ||
    value === "sahal"
  );
}

export function getPaymentLabel(
  payment: PaymentMethod,
  delivery: DeliveryMethod,
  provider?: MobileMoneyProvider
): string {
  if (payment === "mastercard") {
    return "Mastercard (simulation)";
  }

  if (payment === "mobile-money") {
    return provider
      ? `${providerLabels[provider]} (simulation)`
      : "Mobile money (simulation)";
  }

  return delivery === "pickup"
    ? "Cash at pickup (demo)"
    : "Cash on delivery (demo)";
}

export function createOrder(
  cartItems: CartLine[],
  deliveryMethod: DeliveryMethod,
  paymentMethod: PaymentMethod,
  paymentProvider?: MobileMoneyProvider
): Order {
  if (cartItems.length === 0) {
    throw new Error("Cannot create an empty order.");
  }

  if (
    paymentMethod === "mobile-money" &&
    !isMobileMoneyProvider(paymentProvider)
  ) {
    throw new Error("Select a valid mobile money provider.");
  }

  const items = cartItems.map(({ product, quantity }) => {
    const validQuantity = normalizeQuantity(
      quantity,
      product.unit
    );

    return {
      slug: product.slug,
      name: product.name,
      unit: product.unit,
      quantity: validQuantity,
      unitPriceCents: product.priceCents,
      subtotal: calculateSubtotal(
        product.priceCents,
        validQuantity,
        product.unit
      ),
    };
  });

  const subtotal = items.reduce(
    (sum, item) => sum + item.subtotal,
    0
  );

  const deliveryFee = calculateDeliveryFee(
    subtotal,
    deliveryMethod
  );

  return {
    id: `FM-${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
    items,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    deliveryMethod,
    paymentMethod,

    ...(paymentMethod === "mobile-money"
      ? { paymentProvider }
      : {}),
  };
}

export function saveOrder(order: Order): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    // Save only the approved receipt fields.
    const safeOrder: Order = {
      id: order.id,
      createdAt: order.createdAt,
      items: order.items.map((item) => ({
        slug: item.slug,
        name: item.name,
        unit: item.unit,
        quantity: item.quantity,
        unitPriceCents: item.unitPriceCents,
        subtotal: item.subtotal,
      })),
      subtotal: order.subtotal,
      deliveryFee: order.deliveryFee,
      total: order.total,
      deliveryMethod: order.deliveryMethod,
      paymentMethod: order.paymentMethod,

      ...(order.paymentMethod === "mobile-money" &&
      isMobileMoneyProvider(order.paymentProvider)
        ? { paymentProvider: order.paymentProvider }
        : {}),
    };

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(safeOrder)
    );

    window.dispatchEvent(new Event(ORDER_EVENT));

    return true;
  } catch {
    return false;
  }
}

export function getOrderSnapshot():
  | string
  | null
  | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function getServerOrderSnapshot(): undefined {
  return undefined;
}

export function subscribeOrder(
  callback: () => void
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  function handleStorage(event: StorageEvent) {
    if (
      event.key === STORAGE_KEY ||
      event.key === null
    ) {
      callback();
    }
  }

  window.addEventListener("storage", handleStorage);

  window.addEventListener(ORDER_EVENT, callback);

  return () => {
    window.removeEventListener(
      "storage",
      handleStorage
    );

    window.removeEventListener(
      ORDER_EVENT,
      callback
    );
  };
}

export function parseOrder(
  stored: string | null | undefined
): Order | null {
  if (!stored) {
    return null;
  }

  try {
    const order: unknown = JSON.parse(stored);

    if (!isRecord(order)) {
      return null;
    }

    if (
      typeof order.id !== "string" ||
      order.id.length === 0 ||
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
      order.paymentMethod !== "mobile-money" &&
      order.paymentMethod !== "mastercard"
    ) {
      return null;
    }

    if (
      order.paymentProvider !== undefined &&
      !isMobileMoneyProvider(order.paymentProvider)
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
      if (!isRecord(value)) {
        return null;
      }

      if (typeof value.slug !== "string") {
        return null;
      }

      const product = getProduct(value.slug);

      if (!product) {
        return null;
      }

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

      const subtotal = calculateSubtotal(
        value.unitPriceCents,
        value.quantity,
        product.unit
      );

      if (!Number.isSafeInteger(subtotal)) {
        return null;
      }

      items.push({
        slug: product.slug,
        name: product.name,
        unit: product.unit,
        quantity: value.quantity,
        unitPriceCents: value.unitPriceCents,
        subtotal,
      });
    }

    const subtotal = items.reduce(
      (sum, item) => sum + item.subtotal,
      0
    );

    const deliveryFee = calculateDeliveryFee(
      subtotal,
      order.deliveryMethod
    );

    if (!Number.isSafeInteger(subtotal + deliveryFee)) {
      return null;
    }

    return {
      id: order.id,
      createdAt: order.createdAt,
      items,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      deliveryMethod: order.deliveryMethod,
      paymentMethod: order.paymentMethod,

      ...(order.paymentMethod === "mobile-money" &&
      isMobileMoneyProvider(order.paymentProvider)
        ? { paymentProvider: order.paymentProvider }
        : {}),
    };
  } catch {
    return null;
  }
}