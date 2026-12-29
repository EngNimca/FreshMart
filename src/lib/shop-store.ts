import { getProduct } from "@/data/products";
import { normalizeQuantity } from "@/lib/pricing";
import type { ShopState } from "@/types/shop";

const STORAGE_KEY = "freshmart-shop-v1";

const emptyState: ShopState = {
  cart: [],
  wishlist: [],
};

let state = emptyState;
let initialized = false;

const listeners = new Set<() => void>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseStorage(raw: string | null): ShopState {
  if (!raw) return emptyState;

  try {
    const data: unknown = JSON.parse(raw);

    if (!isRecord(data)) return emptyState;

    const cart = new Map<string, number>();

    if (Array.isArray(data.cart)) {
      for (const item of data.cart as unknown[]) {
        if (!isRecord(item)) continue;

        const { slug, quantity } = item;

        if (typeof slug !== "string") continue;
        if (typeof quantity !== "number") continue;
        if (!Number.isFinite(quantity) || quantity <= 0) continue;

        const product = getProduct(slug);

        if (!product) continue;

        cart.set(
          slug,
          normalizeQuantity(quantity, product.unit)
        );
      }
    }

    const wishlist = Array.isArray(data.wishlist)
      ? [...new Set(
          (data.wishlist as unknown[]).filter(
            (slug): slug is string =>
              typeof slug === "string" &&
              getProduct(slug) !== undefined
          )
        )]
      : [];

    return {
      cart: Array.from(cart, ([slug, quantity]) => ({
        slug,
        quantity,
      })),
      wishlist,
    };
  } catch {
    return emptyState;
  }
}

export function getServerSnapshot(): ShopState {
  return emptyState;
}

export function getSnapshot(): ShopState {
  if (typeof window === "undefined") {
    return emptyState;
  }

  if (!initialized) {
    try {
      state = parseStorage(
        localStorage.getItem(STORAGE_KEY)
      );
    } catch {
      state = emptyState;
    }

    initialized = true;
  }

  return state;
}

export function subscribe(listener: () => void) {
  listeners.add(listener);

  function onStorage(event: StorageEvent) {
    if (
      event.key !== STORAGE_KEY &&
      event.key !== null
    ) {
      return;
    }

    state = parseStorage(event.newValue);

    listeners.forEach((callback) => callback());
  }

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function updateShopState(
  updater: (current: ShopState) => ShopState
) {
  state = updater(getSnapshot());

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );
  } catch {
    // Continue using in-memory state if storage is unavailable.
  }

  listeners.forEach((listener) => listener());
}