"use client";

import { useSyncExternalStore } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  FiCheckCircle,
  FiShoppingBag,
  FiDollarSign,
  FiSmartphone,
  FiCreditCard,
  FiUser,
  FiMapPin,
  FiImage,
} from "react-icons/fi";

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

import {
  subscribeCheckoutDetails,
  getCheckoutDetails,
  getServerCheckoutDetails,
  clearCheckoutDetails,
} from "@/lib/checkoutDetails";

interface OrderConfirmationProps {
  imageBySlug?: Record<string, string | null>;
}

export default function OrderConfirmation({
  imageBySlug = {},
}: OrderConfirmationProps) {
  const raw = useSyncExternalStore<
    string | null | undefined
  >(
    subscribeOrder,
    getOrderSnapshot,
    getServerOrderSnapshot
  );

  const temporaryDetails = useSyncExternalStore(
    subscribeCheckoutDetails,
    getCheckoutDetails,
    getServerCheckoutDetails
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

  if (!order) {
    return (
      <section className="section-spacing">
        <Container>

          <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-white px-6 py-20 text-center">

            <FiShoppingBag
              size={48}
              className="text-primary"
              aria-hidden="true"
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

        </Container>
      </section>
    );
  }

  // Prevent customer details from a different order displaying.
  const details =
    temporaryDetails?.orderId === order.id
      ? temporaryDetails
      : null;

  const cashPayment = order.paymentMethod === "cash";

  const PaymentIcon =
    order.paymentMethod === "cash"
      ? FiDollarSign
      : order.paymentMethod === "mobile-money"
        ? FiSmartphone
        : FiCreditCard;

  const paymentLabel = getPaymentLabel(
    order.paymentMethod,
    order.deliveryMethod,
    order.paymentProvider
  );

  return (
    <section className="section-spacing">

      <Container>

        <div className="mx-auto max-w-4xl space-y-8">

          {/* 1. Success Message */}
          <div className="space-y-5 text-center">

            <span className="mx-auto grid size-20 place-items-center rounded-full bg-mint text-primary">

              <FiCheckCircle
                size={48}
                aria-hidden="true"
              />

            </span>

            <h2 className="font-heading text-3xl font-bold text-primary-dark">

              {cashPayment
                ? "Thank you! Your order is confirmed."
                : "Payment Successful!"}

            </h2>

            <p className="mx-auto max-w-lg text-sm leading-relaxed text-muted">

              {cashPayment
                ? "Your demo order has been placed successfully. Cash is due when receiving or collecting your order."
                : "Your simulated payment and order have been completed successfully."}

              {" "}

              No real payment has been collected and no
              delivery will take place.

            </p>

          </div>

          {/* 2. Order Information */}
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
                {paymentLabel}
              </p>

            </div>

            <div className="space-y-1">

              <p className="text-xs text-muted">
                Order status
              </p>

              <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">

                <FiCheckCircle
                  size={14}
                  aria-hidden="true"
                />

                Confirmed (demo)

              </span>

            </div>

            <div className="space-y-1">

              <p className="text-xs text-muted">
                Payment status
              </p>

              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  cashPayment
                    ? "bg-cream text-primary-dark"
                    : "bg-white text-primary"
                }`}
              >

                {cashPayment
                  ? "Payment due (demo)"
                  : "Simulated paid"}

              </span>

            </div>

          </div>

          {/* 3. Customer and Fulfillment Information */}
          {details ? (
            <div className="grid gap-5 sm:grid-cols-2">

              {/* Customer Details */}
              <article className="min-w-0 space-y-5 rounded-xl border border-border bg-white p-5 sm:p-6">

                <div className="flex items-center gap-3">

                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-mint text-primary">

                    <FiUser
                      size={22}
                      aria-hidden="true"
                    />

                  </span>

                  <h2 className="font-heading text-lg font-bold">
                    Customer details
                  </h2>

                </div>

                <dl className="space-y-4 text-sm">

                  <div className="space-y-1">

                    <dt className="text-muted">
                      Full name
                    </dt>

                    <dd className="break-words font-medium">
                      {details.customer.fullName}
                    </dd>

                  </div>

                  <div className="space-y-1">

                    <dt className="text-muted">
                      Email address
                    </dt>

                    <dd className="break-all font-medium">
                      {details.customer.email}
                    </dd>

                  </div>

                  <div className="space-y-1">

                    <dt className="text-muted">
                      Phone number
                    </dt>

                    <dd className="font-medium">
                      {details.customer.phone}
                    </dd>

                  </div>

                </dl>

              </article>

              {/* Delivery or Pickup Details */}
              <article className="min-w-0 space-y-5 rounded-xl border border-border bg-white p-5 sm:p-6">

                <div className="flex items-center gap-3">

                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-mint text-primary">

                    {order.deliveryMethod === "delivery" ? (
                      <FiMapPin
                        size={22}
                        aria-hidden="true"
                      />
                    ) : (
                      <FiShoppingBag
                        size={22}
                        aria-hidden="true"
                      />
                    )}

                  </span>

                  <h2 className="font-heading text-lg font-bold">

                    {order.deliveryMethod === "delivery"
                      ? "Delivery details"
                      : "Pickup details"}

                  </h2>

                </div>

                {order.deliveryMethod === "delivery" &&
                details.delivery ? (
                  <dl className="space-y-4 text-sm">

                    <div className="space-y-1">

                      <dt className="text-muted">
                        City
                      </dt>

                      <dd className="break-words font-medium">
                        {details.delivery.city}
                      </dd>

                    </div>

                    <div className="space-y-1">

                      <dt className="text-muted">
                        District
                      </dt>

                      <dd className="break-words font-medium">
                        {details.delivery.district}
                      </dd>

                    </div>

                    <div className="space-y-1">

                      <dt className="text-muted">
                        Street / area
                      </dt>

                      <dd className="break-words font-medium">
                        {details.delivery.street}
                      </dd>

                    </div>

                    {details.delivery.notes && (
                      <div className="space-y-1">

                        <dt className="text-muted">
                          Delivery notes
                        </dt>

                        <dd className="whitespace-pre-wrap break-words font-medium">
                          {details.delivery.notes}
                        </dd>

                      </div>
                    )}

                  </dl>
                ) : order.deliveryMethod === "pickup" ? (
                  <dl className="space-y-4 text-sm">

                    <div className="space-y-1">

                      <dt className="text-muted">
                        Collection method
                      </dt>

                      <dd className="font-medium">
                        Store pickup
                      </dd>

                    </div>

                    <div className="space-y-1">

                      <dt className="text-muted">
                        Pickup location
                      </dt>

                      <dd className="font-medium">
                        Freshmart demo store, Mogadishu.
                      </dd>

                    </div>

                    <div className="space-y-1">

                      <dt className="text-muted">
                        Pickup instructions
                      </dt>

                      <dd className="leading-relaxed">
                        Present your order reference when
                        collecting your order. This is a
                        demonstration only.
                      </dd>

                    </div>

                  </dl>
                ) : (
                  <p className="text-sm text-muted">
                    Delivery details are unavailable.
                  </p>
                )}

              </article>

            </div>
          ) : (
            <div className="rounded-lg bg-mint p-4">

              <p className="text-sm text-primary-dark">
                Customer and address details are available
                immediately after checkout only and are not
                saved permanently.
              </p>

              {order.deliveryMethod === "pickup" && (
                <p className="mt-2 text-sm text-primary-dark">
                  Pickup location: Freshmart demo store,
                  Mogadishu.
                </p>
              )}

            </div>
          )}

          {/* 4. Payment Summary */}
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-white p-5 sm:p-6">

            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-mint text-primary">

              <PaymentIcon
                size={24}
                aria-hidden="true"
              />

            </span>

            <div className="min-w-0 flex-1">

              <h3 className="font-semibold">
                {paymentLabel}
              </h3>

              <p className="mt-1 text-xs text-muted">

                {cashPayment
                  ? "Cash payment due."
                  : "Simulated transaction completed."}

              </p>

            </div>

            <div className="text-right">

              <p className="text-xs text-muted">

                {cashPayment
                  ? "Amount due"
                  : "Simulated amount paid"}

              </p>

              <p className="mt-1 text-xl font-bold text-primary">
                {formatPrice(order.total)}
              </p>

            </div>

          </div>

          {/* 5. Ordered Products */}
          <div className="space-y-6 rounded-xl border border-border bg-white p-5 sm:p-8">

            <h2 className="font-heading text-xl font-bold">
              Order details
            </h2>

            <div className="space-y-4">

              {order.items.map((item) => {
                const imageSrc = imageBySlug[item.slug];

                return (
                  <div
                    key={item.slug}
                    className="flex items-center justify-between gap-3 border-b border-border pb-4 sm:gap-4"
                  >

                    {/* Product Thumbnail */}
                    <Link
                      href={`/shop/${item.slug}`}
                      aria-label={`View ${item.name}`}
                      className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-cream sm:size-20"
                    >

                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={item.name}
                          fill
                          sizes="(max-width: 639px) 64px, 80px"
                          className="object-cover"
                        />
                      ) : (
                        <FiImage
                          size={26}
                          className="text-muted"
                          aria-hidden="true"
                        />
                      )}

                    </Link>

                    {/* Product Information */}
                    <div className="min-w-0 flex-1 space-y-2">

                      <Link
                        href={`/shop/${item.slug}`}
                        className="text-sm font-medium hover:text-primary sm:text-base"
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

                    {/* Product Total */}
                    <p className="shrink-0 text-sm font-semibold text-primary">
                      {formatPrice(item.subtotal)}
                    </p>

                  </div>
                );
              })}

            </div>

            {/* 6. Final Pricing */}
            <div className="space-y-4 text-sm">

              <div className="flex justify-between">

                <span className="text-muted">
                  Subtotal
                </span>

                <span>
                  {formatPrice(order.subtotal)}
                </span>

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

          {/* 7. Next Steps */}
          <div className="space-y-5 text-center">

            <h2 className="font-heading text-xl font-bold">
              What happens next?
            </h2>

            <p className="text-sm leading-relaxed text-muted">
              This completes the demonstration of our shopping
              journey. Thank you for shopping with Freshmart.
            </p>

            <div className="flex flex-wrap justify-center gap-3">

              <Link
                href="/shop"
                onClick={clearCheckoutDetails}
                className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
              >
                Continue shopping
              </Link>

              <Link
                href="/"
                onClick={clearCheckoutDetails}
                className="rounded-lg border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-mint"
              >
                Back to home
              </Link>

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
}