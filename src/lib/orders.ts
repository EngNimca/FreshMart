import type {
  Order,
  PaymentMethod,
  MobileMoneyProvider,
} from "@/types/order";

import type {
  CartLine,
  DeliveryMethod,
} from "@/types/shop";

import type { ProductUnit } from "@/types/product";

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

// Validate stored objects safely.

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

// Validate delivery methods.

function isDeliveryMethod(
  value: unknown
): value is DeliveryMethod {
  return value === "delivery" || value === "pickup";
}

// Validate payment methods.

function isPaymentMethod(
  value: unknown
): value is PaymentMethod {
  return (
    value === "cash" ||
    value === "mobile-money" ||
    value === "mastercard"
  );
}

// Validate mobile money providers.

export function isMobileMoneyProvider(
  value: unknown
): value is MobileMoneyProvider {
  return (
    value === "evc" ||
    value === "zaad" ||
    value === "sahal"
  );
}

// Validate shopping quantities.

function isValidQuantity(
  quantity: unknown,
  unit: ProductUnit
): quantity is number {
  return (
    typeof quantity === "number" &&
    Number.isFinite(quantity) &&
    quantity > 0 &&
    quantity === normalizeQuantity(quantity, unit)
  );
}

// Display the selected payment method.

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

// Create a validated demonstration order.

export function createOrder(
  cartItems: CartLine[],
  deliveryMethod: DeliveryMethod,
  paymentMethod: PaymentMethod,
  paymentProvider?: MobileMoneyProvider
): Order {
  if (cartItems.length === 0) {
    throw new Error("Cannot create an empty order.");
  }

  if (!isDeliveryMethod(deliveryMethod)) {
    throw new Error("Invalid delivery method.");
  }

  if (!isPaymentMethod(paymentMethod)) {
    throw new Error("Invalid payment method.");
  }

  if (
    paymentMethod === "mobile-money" &&
    !isMobileMoneyProvider(paymentProvider)
  ) {
    throw new Error(
      "Select a valid mobile money provider."
    );
  }

  const seenProducts = new Set<string>();

  const items = cartItems.map(({ product, quantity }) => {

    // Look up the product from the catalogue.
    const catalogueProduct = getProduct(product.slug);

    if (!catalogueProduct) {
      throw new Error("Product not found.");
    }

    // Prevent duplicate order lines.
    if (seenProducts.has(catalogueProduct.slug)) {
      throw new Error("Duplicate product in order.");
    }

    seenProducts.add(catalogueProduct.slug);

    // Validate the selected amount.
    if (
      !isValidQuantity(
        quantity,
        catalogueProduct.unit
      )
    ) {
      throw new Error("Invalid product quantity.");
    }

    // Always calculate using the catalogue price.
    const subtotal = calculateSubtotal(
      catalogueProduct.priceCents,
      quantity,
      catalogueProduct.unit
    );

    if (!Number.isSafeInteger(subtotal)) {
      throw new Error("Invalid item subtotal.");
    }

    return {
      slug: catalogueProduct.slug,
      name: catalogueProduct.name,
      unit: catalogueProduct.unit,
      quantity,
      unitPriceCents: catalogueProduct.priceCents,
      subtotal,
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

  const total = subtotal + deliveryFee;

  if (!Number.isSafeInteger(total)) {
    throw new Error("Invalid order total.");
  }

  return {
    id: `FM-${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
    items,
    subtotal,
    deliveryFee,
    total,
    deliveryMethod,
    paymentMethod,

    ...(paymentMethod === "mobile-money" &&
    isMobileMoneyProvider(paymentProvider)
      ? { paymentProvider }
      : {}),
  };
}

// Save only approved non-sensitive receipt information.

export function saveOrder(order: Order): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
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

    // Validate the receipt before saving it.
    const validatedOrder = parseOrder(
      JSON.stringify(safeOrder)
    );

    if (!validatedOrder) {
      return false;
    }

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(validatedOrder)
    );

    window.dispatchEvent(new Event(ORDER_EVENT));

    return true;
  } catch {
    return false;
  }
}

// Retrieve the current stored order.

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

// Server-side rendering snapshot.

export function getServerOrderSnapshot(): undefined {
  return undefined;
}

// Subscribe to order storage updates.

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

  window.addEventListener(
    "storage",
    handleStorage
  );

  window.addEventListener(
    ORDER_EVENT,
    callback
  );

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

// Validate a receipt restored from browser storage.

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

    // Validate order identity and date.

    if (
      typeof order.id !== "string" ||
      order.id.trim().length === 0 ||
      order.id.length > 100 ||
      typeof order.createdAt !== "string" ||
      !Number.isFinite(Date.parse(order.createdAt))
    ) {
      return null;
    }

    // Validate delivery and payment.

    if (!isDeliveryMethod(order.deliveryMethod)) {
      return null;
    }

    if (!isPaymentMethod(order.paymentMethod)) {
      return null;
    }

    if (
      order.paymentMethod === "mobile-money" &&
      !isMobileMoneyProvider(order.paymentProvider)
    ) {
      return null;
    }

    if (
      order.paymentMethod !== "mobile-money" &&
      order.paymentProvider !== undefined
    ) {
      return null;
    }

    // Validate order items.

    if (
      !Array.isArray(order.items) ||
      order.items.length === 0
    ) {
      return null;
    }

    const items: Order["items"] = [];
    const seenProducts = new Set<string>();

    for (const value of order.items as unknown[]) {
      if (!isRecord(value)) {
        return null;
      }

      if (typeof value.slug !== "string") {
        return null;
      }

      if (seenProducts.has(value.slug)) {
        return null;
      }

      seenProducts.add(value.slug);

      const product = getProduct(value.slug);

      if (!product) {
        return null;
      }

      if (
        !isValidQuantity(
          value.quantity,
          product.unit
        )
      ) {
        return null;
      }

      // Preserve historical receipt prices.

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

      if (
        !Number.isSafeInteger(subtotal) ||
        value.subtotal !== subtotal
      ) {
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

    // Recalculate the complete order.

    const subtotal = items.reduce(
      (sum, item) => sum + item.subtotal,
      0
    );

    const deliveryFee = calculateDeliveryFee(
      subtotal,
      order.deliveryMethod
    );

    const total = subtotal + deliveryFee;

    if (!Number.isSafeInteger(total)) {
      return null;
    }

    // Reject inconsistent stored totals.

    if (
      order.subtotal !== subtotal ||
      order.deliveryFee !== deliveryFee ||
      order.total !== total
    ) {
      return null;
    }

    return {
      id: order.id,
      createdAt: order.createdAt,
      items,
      subtotal,
      deliveryFee,
      total,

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