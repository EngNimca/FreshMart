import type { ReactNode } from "react";
import type { CartLine, DeliveryMethod } from "@/types/shop";

import {
  calculateDeliveryFee,
  formatPrice,
  formatQuantity,
  calculateSubtotal,
} from "@/lib/pricing";

interface OrderSummaryProps {
  subtotal: number;
  method?: DeliveryMethod;
  items?: CartLine[];
  estimated?: boolean;
  children?: ReactNode;
}

export default function OrderSummary({
  subtotal,
  method = "delivery",
  items,
  estimated = false,
  children,
}: OrderSummaryProps) {
  const deliveryFee = calculateDeliveryFee(
    subtotal,
    method
  );

  return (
    <aside className="space-y-5 rounded-xl border border-border bg-white p-6">

      <h2 className="font-heading text-xl font-bold">
        Order summary
      </h2>

      {items && (
        <div className="space-y-4 border-b border-border pb-5">

          {items.map(({ product, quantity }) => (
            <div
              key={product.slug}
              className="flex justify-between gap-3 text-sm"
            >

              <div className="space-y-1">

                <p className="font-medium">
                  {product.name}
                </p>

                <p className="text-xs text-muted">
                  {formatQuantity(quantity, product.unit)}
                </p>

              </div>

              <span className="shrink-0 font-medium">
                {formatPrice(
                  calculateSubtotal(
                    product.priceCents,
                    quantity,
                    product.unit
                  )
                )}
              </span>

            </div>
          ))}

        </div>
      )}

      <div className="space-y-4 text-sm">

        <div className="flex justify-between gap-3">

          <span className="text-muted">
            Subtotal
          </span>

          <span>{formatPrice(subtotal)}</span>

        </div>

        <div className="flex justify-between gap-3">

          <span className="text-muted">
            {estimated
              ? "Estimated delivery"
              : "Delivery fee"}
          </span>

          <span>
            {deliveryFee === 0
              ? "Free"
              : formatPrice(deliveryFee)}
          </span>

        </div>

        <div className="flex justify-between gap-3">

          <span className="text-muted">
            Tax (demo)
          </span>

          <span>$0.00</span>

        </div>

      </div>

      <div className="flex items-center justify-between border-t border-border pt-4">

        <span className="font-bold">
          {estimated ? "Estimated total" : "Total"}
        </span>

        <span className="text-2xl font-bold text-primary">
          {formatPrice(subtotal + deliveryFee)}
        </span>

      </div>

      {children}

    </aside>
  );
}