"use client";

import { useSyncExternalStore } from "react";

import Link from "next/link";
import { FiCheckCircle, FiShoppingBag } from "react-icons/fi";

import Container from "@/components/layout/Container";

import {
  formatPrice,
  formatQuantity,
} from "@/lib/pricing";

import {
  subscribeOrder,
  getOrderSnapshot,
  getServerOrderSnapshot,
  parseOrder,
  getPaymentLabel,
} from "@/lib/orders";

export default function OrderConfirmation() {
  const raw = useSyncExternalStore(
    subscribeOrder,
    getOrderSnapshot,
    getServerOrderSnapshot
  );

  if (raw === undefined) {
    return (
      <Container className="section-spacing text-center">
        <p className="text-muted">
          Loading order summary...
        </p>
      </Container>
    );
  }

  const order = parseOrder(raw);

  return (
    <section className="section-spacing">

      <Container>

        {!order ? (
          <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-white px-6 py-20 text-center">

            <FiShoppingBag
              size={48}
              className="text-primary"
            />

            <h2 className="font-heading text-xl font-bold">
              No order to display
            </h2>

            <p className="text-sm text-muted">
              Place a demo order to view your confirmation.
            </p>

            <Link
              href="/shop"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white"
            >
              Browse products
            </Link>

          </div>
        ) : (
          <div className="mx-auto max-w-4xl space-y-8">

            {/* Success Message */}
            <div className="space-y-5 text-center">

              <span className="mx-auto grid size-20 place-items-center rounded-full bg-mint text-primary">

                <FiCheckCircle size={48} />

              </span>

              <h2 className="font-heading text-3xl font-bold text-primary-dark">
                Thank you! Your order is confirmed.
              </h2>

              <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted">
                Your simulated order has been placed successfully.
                No payment has been collected and no delivery
                will take place.
              </p>

            </div>

            {/* Order Information */}
            <div className="grid gap-5 rounded-xl bg-mint p-6 sm:grid-cols-2">

              <div className="space-y-1">

                <p className="text-xs text-muted">
                  Order number
                </p>

                <p className="break-all text-sm font-semibold">
                  {order.id}
                </p>

              </div>

              <div className="space-y-1">

                <p className="text-xs text-muted">
                  Order date
                </p>

                <p className="text-sm font-semibold">
                  {new Intl.DateTimeFormat("en-US", {
                    dateStyle: "long",
                    timeStyle: "short",
                    timeZone: "Africa/Mogadishu",
                  }).format(new Date(order.createdAt))}
                </p>

              </div>

              <div className="space-y-1">

                <p className="text-xs text-muted">
                  Fulfillment
                </p>

                <p className="text-sm font-semibold">
                  {order.deliveryMethod === "delivery"
                    ? "Standard delivery"
                    : "Store pickup"}
                </p>

              </div>

              <div className="space-y-1">

                <p className="text-xs text-muted">
                  Payment method
                </p>

                <p className="text-sm font-semibold">
                  {getPaymentLabel(
                    order.paymentMethod,
                    order.deliveryMethod
                  )}
                </p>

              </div>

              <div className="space-y-1">

                <p className="text-xs text-muted">
                  Status
                </p>

                <p className="text-sm font-semibold text-primary">
                  Confirmed (demo)
                </p>

              </div>

            </div>

            {/* Order Details */}
            <div className="space-y-6 rounded-xl border border-border bg-white p-5 sm:p-8">

              <h2 className="font-heading text-xl font-bold">
                Order details
              </h2>

              <div className="space-y-4">

                {order.items.map((item) => (
                  <div
                    key={item.slug}
                    className="flex items-start justify-between gap-4 border-b border-border pb-4"
                  >

                    <div className="space-y-2">

                      <Link
                        href={`/shop/${item.slug}`}
                        className="font-medium hover:text-primary"
                      >
                        {item.name}
                      </Link>

                      <p className="text-xs text-muted">
                        {formatPrice(item.unitPriceCents)}
                        /{item.unit}
                        {" · "}
                        {formatQuantity(
                          item.quantity,
                          item.unit
                        )}
                      </p>

                    </div>

                    <p className="shrink-0 font-semibold text-primary">
                      {formatPrice(item.subtotal)}
                    </p>

                  </div>
                ))}

              </div>

              <div className="space-y-4 text-sm">

                <div className="flex justify-between">

                  <span className="text-muted">
                    Subtotal
                  </span>

                  <span>{formatPrice(order.subtotal)}</span>

                </div>

                <div className="flex justify-between">

                  <span className="text-muted">
                    Delivery fee
                  </span>

                  <span>
                    {order.deliveryFee === 0
                      ? "Free"
                      : formatPrice(order.deliveryFee)}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-muted">
                    Tax (demo)
                  </span>

                  <span>$0.00</span>

                </div>

                <div className="flex items-center justify-between border-t border-border pt-4">

                  <span className="text-lg font-bold">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-primary">
                    {formatPrice(order.total)}
                  </span>

                </div>

              </div>

            </div>

            {/* Next Steps */}
            <div className="space-y-5 text-center">

              <h2 className="font-heading text-xl font-bold">
                What happens next?
              </h2>

              <p className="text-sm text-muted">
                This completes the demonstration of our shopping
                journey. Thank you for shopping with Freshmart.
              </p>

              <div className="flex flex-wrap justify-center gap-3">

                <Link
                  href="/shop"
                  className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
                >
                  Continue shopping
                </Link>

                <Link
                  href="/"
                  className="rounded-lg border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-mint"
                >
                  Back to home
                </Link>

              </div>

            </div>

          </div>
        )}

      </Container>

    </section>
  );
}