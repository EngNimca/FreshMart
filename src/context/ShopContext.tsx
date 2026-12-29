"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
} from "react";

import type { ReactNode } from "react";

import { getProduct } from "@/data/products";

import {
  calculateSubtotal,
  normalizeQuantity,
} from "@/lib/pricing";

import {
  subscribe,
  getSnapshot,
  getServerSnapshot,
  updateShopState,
} from "@/lib/shop-store";

import type { CartLine } from "@/types/shop";

interface ShopContextValue {
  cartItems: CartLine[];
  wishlist: string[];

  cartCount: number;
  wishlistCount: number;
  subtotal: number;

  addToCart: (slug: string, quantity?: number) => void;

  updateQuantity: (slug: string, quantity: number) => void;

  removeFromCart: (slug: string) => void;

  toggleWishlist: (slug: string) => void;

  clearCart: () => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({
  children,
}: {
  children: ReactNode;
}) {
  const state = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const cartItems: CartLine[] = state.cart.flatMap((item) => {
    const product = getProduct(item.slug);

    return product
      ? [{ product, quantity: item.quantity }]
      : [];
  });

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      calculateSubtotal(
        item.product.priceCents,
        item.quantity,
        item.product.unit
      ),
    0
  );

  function addToCart(slug: string, quantity = 1) {
    const product = getProduct(slug);

    if (!product || !Number.isFinite(quantity) || quantity <= 0) {
      return;
    }

    updateShopState((current) => {
      const existing = current.cart.find(
        (item) => item.slug === slug
      );

      const amount = normalizeQuantity(
        quantity + (existing?.quantity ?? 0),
        product.unit
      );

      return {
        ...current,
        cart: existing
          ? current.cart.map((item) =>
              item.slug === slug
                ? { ...item, quantity: amount }
                : item
            )
          : [...current.cart, { slug, quantity: amount }],
      };
    });
  }

  function updateQuantity(slug: string, quantity: number) {
    const product = getProduct(slug);

    if (!product || !Number.isFinite(quantity) || quantity <= 0) {
      return;
    }

    updateShopState((current) => ({
      ...current,

      cart: current.cart.map((item) =>
        item.slug === slug
          ? {
              ...item,
              quantity: normalizeQuantity(
                quantity,
                product.unit
              ),
            }
          : item
      ),
    }));
  }

  function removeFromCart(slug: string) {
    updateShopState((current) => ({
      ...current,

      cart: current.cart.filter(
        (item) => item.slug !== slug
      ),
    }));
  }

  function toggleWishlist(slug: string) {
    if (!getProduct(slug)) return;

    updateShopState((current) => ({
      ...current,

      wishlist: current.wishlist.includes(slug)
        ? current.wishlist.filter((item) => item !== slug)
        : [...current.wishlist, slug],
    }));
  }

  function clearCart() {
    updateShopState((current) => ({
      ...current,
      cart: [],
    }));
  }

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        wishlist: state.wishlist,
        cartCount: cartItems.length,
        wishlistCount: state.wishlist.length,
        subtotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        toggleWishlist,
        clearCart,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error(
      "useShop must be used inside ShopProvider"
    );
  }

  return context;
}