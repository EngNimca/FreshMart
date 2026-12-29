import type { Product } from "@/types/product";

export interface CartItem {
  slug: string;
  quantity: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface ShopState {
  cart: CartItem[];
  wishlist: string[];
}

export type DeliveryMethod = "delivery" | "pickup";