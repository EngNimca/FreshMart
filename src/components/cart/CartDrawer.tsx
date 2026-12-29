"use client";

import Link from "next/link";
import {
  FiShoppingBag,
  FiTrash2,
} from "react-icons/fi";

import Drawer from "@/components/ui/Drawer";
import QuantitySelector from "@/components/product/QuantitySelector";

import type { Product } from "@/types/product";

import {
  calculateSubtotal,
  calculateDeliveryFee,
  formatPrice,
} from "@/lib/pricing";

export interface CartPreviewItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartPreviewItem[];

  onQuantityChange: (
    slug: string,
    quantity: number
  ) => void;

  onRemove: (slug: string) => void;
}

export default function CartDrawer({
  open,
  onClose,
  items,
  onQuantityChange,
  onRemove,
}: CartDrawerProps) {
  const subtotal = items.reduce(
    (total, item) =>
      total +
      calculateSubtotal(
        item.product.priceCents,
        item.quantity,
        item.product.unit
      ),
    0
  );

  const delivery = calculateDeliveryFee(subtotal);

  return (
    <Drawer title="Your basket" open={open} onClose={onClose}>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-16 text-center">

          <FiShoppingBag
            size={48}
            className="text-primary"
          />

          <h3 className="font-heading text-xl font-bold">
            Your basket is empty
          </h3>

          <p className="text-sm text-muted">
            Explore our fresh produce and add your favorites.
          </p>

          <Link
            href="/shop"
            onClick={onClose}
            className="rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white"
          >
            Shop now
          </Link>

        </div>
      ) : (
        <div className="space-y-5">

          {items.map(({ product, quantity }) => (
            <div
              key={product.slug}
              className="space-y-3 border-b border-border pb-4"
            >
              <div className="flex justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    {formatPrice(product.priceCents)}
                    /{product.unit}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${product.name}`}
                  onClick={() => onRemove(product.slug)}
                  className="grid size-11 place-items-center rounded-lg text-error hover:bg-red-50"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">

                <QuantitySelector
                  unit={product.unit}
                  quantity={quantity}
                  onChange={(value) =>
                    onQuantityChange(product.slug, value)
                  }
                />

                <span className="font-semibold text-primary">
                  {formatPrice(
                    calculateSubtotal(
                      product.priceCents,
                      quantity,
                      product.unit
                    )
                  )}
                </span>

              </div>
            </div>
          ))}

          <div className="space-y-3 text-sm">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="flex justify-between">
              <span>Estimated delivery</span>

              <span>
                {delivery === 0
                  ? "Free"
                  : formatPrice(delivery)}
              </span>
            </div>

            <div className="flex justify-between border-t border-border pt-3 text-base font-bold">
              <span>Estimated total</span>

              <span className="text-primary">
                {formatPrice(subtotal + delivery)}
              </span>
            </div>

          </div>

          <Link
            href="/cart"
            onClick={onClose}
            className="block rounded-lg border border-primary py-3 text-center text-sm font-semibold text-primary"
          >
            View cart
          </Link>

          <Link
            href="/checkout"
            onClick={onClose}
            className="block rounded-lg bg-primary py-3 text-center text-sm font-semibold text-white"
          >
            Checkout
          </Link>

        </div>
      )}
    </Drawer>
  );
}