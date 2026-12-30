import type { ProductUnit } from "@/types/product";
import type { DeliveryMethod } from "@/types/shop";

export type PaymentMethod =
  | "cash"
  | "mobile-money"
  | "mastercard";

export type MobileMoneyProvider =
  | "evc"
  | "zaad"
  | "sahal";

export interface OrderItem {
  slug: string;
  name: string;
  unit: ProductUnit;
  quantity: number;
  unitPriceCents: number;
  subtotal: number;
}

export interface Order {
  id: string;
  createdAt: string;

  items: OrderItem[];

  subtotal: number;
  deliveryFee: number;
  total: number;

  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  paymentProvider?: MobileMoneyProvider;
}