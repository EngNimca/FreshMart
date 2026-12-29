"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  FiTruck,
  FiShoppingBag,
  FiInfo,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import OrderSummary from "@/components/cart/OrderSummary";

import { useShop } from "@/context/ShopContext";

import type { DeliveryMethod } from "@/types/shop";
import type { PaymentMethod } from "@/types/order";

import {
  calculateOrderTotal,
  formatPrice,
} from "@/lib/pricing";

import {
  createOrder,
  saveOrder,
  getPaymentLabel,
} from "@/lib/orders";

export default function CheckoutContent() {
  const router = useRouter();

  const {
    cartItems,
    subtotal,
    clearCart,
  } = useShop();

  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("delivery");

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("cash");

  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");

  const submissionLock = useRef(false);

  const total = calculateOrderTotal(
    subtotal,
    deliveryMethod
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      cartItems.length === 0 ||
      submissionLock.current
    ) {
      return;
    }

    submissionLock.current = true;

    setSubmitting(true);
    setError("");

    try {
      const order = createOrder(
        cartItems,
        deliveryMethod,
        paymentMethod
      );

      if (!saveOrder(order)) {
        throw new Error("Order storage unavailable");
      }

      clearCart();

      router.push("/order-confirmation");
    } catch {
      submissionLock.current = false;

      setSubmitting(false);

      setError(
        "Unable to save your demo order. Please try again."
      );
    }
  }

  return (
    <section className="section-spacing">

      <Container>

        {cartItems.length === 0 && !submitting ? (
          <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-white px-6 py-20 text-center">

            <FiShoppingBag
              size={56}
              className="text-primary"
            />

            <h2 className="font-heading text-2xl font-bold">
              Your basket is empty
            </h2>

            <p className="text-sm text-muted">
              Add products before proceeding to checkout.
            </p>

            <Link
              href="/shop"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white"
            >
              Return to shop
            </Link>

          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            method="post"
            className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]"
          >

            {/* Checkout Information */}
            <div className="space-y-6">

              <div className="flex items-start gap-3 rounded-xl bg-mint p-4">

                <FiInfo
                  size={22}
                  className="shrink-0 text-primary"
                />

                <p className="text-sm leading-relaxed text-primary-dark">
                  This is a demonstration checkout. Use fictional
                  customer information. No real payment or
                  delivery will take place.
                </p>

              </div>

              {/* Contact Details */}
              <section className="space-y-5 rounded-xl border border-border bg-white p-6">

                <h2 className="font-heading text-xl font-bold">
                  Contact details
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">

                  <Input
                    id="firstName"
                    label="First name"
                    placeholder="Enter first name"
                    required
                    maxLength={50}
                    pattern={".*\\S.*"}
                  />

                  <Input
                    id="lastName"
                    label="Last name"
                    placeholder="Enter last name"
                    required
                    maxLength={50}
                    pattern={".*\\S.*"}
                  />

                </div>

                <Input
                  id="email"
                  label="Email address"
                  type="email"
                  placeholder="you@example.com"
                  required
                  maxLength={100}
                />

                <Input
                  id="phone"
                  label="Phone number"
                  type="tel"
                  placeholder="Enter phone number"
                  required
                  pattern="[+]?[0-9]{7,15}"
                  title="Enter 7 to 15 digits, optionally starting with +."
                  maxLength={16}
                />

              </section>

              {/* Fulfillment */}
              <section className="space-y-5 rounded-xl border border-border bg-white p-6">

                <h2 className="font-heading text-xl font-bold">
                  Delivery or pickup
                </h2>

                <div className="grid gap-3 sm:grid-cols-2">

                  <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${
                    deliveryMethod === "delivery"
                      ? "border-primary bg-mint"
                      : "border-border"
                  }`}>

                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="delivery"
                      checked={deliveryMethod === "delivery"}
                      onChange={() =>
                        setDeliveryMethod("delivery")
                      }
                      className="mt-1 accent-primary"
                    />

                    <div className="space-y-2">

                      <FiTruck
                        size={24}
                        className="text-primary"
                      />

                      <p className="font-medium">
                        Standard delivery
                      </p>

                      <p className="text-xs text-muted">
                        {subtotal >= 2500
                          ? "Free delivery"
                          : "$2.00 delivery fee"}
                      </p>

                    </div>

                  </label>

                  <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${
                    deliveryMethod === "pickup"
                      ? "border-primary bg-mint"
                      : "border-border"
                  }`}>

                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="pickup"
                      checked={deliveryMethod === "pickup"}
                      onChange={() =>
                        setDeliveryMethod("pickup")
                      }
                      className="mt-1 accent-primary"
                    />

                    <div className="space-y-2">

                      <FiShoppingBag
                        size={24}
                        className="text-primary"
                      />

                      <p className="font-medium">
                        Store pickup
                      </p>

                      <p className="text-xs text-muted">
                        Free
                      </p>

                    </div>

                  </label>

                </div>

                {deliveryMethod === "delivery" ? (
                  <div className="space-y-4">

                    <Input
                      id="city"
                      label="City"
                      defaultValue="Mogadishu"
                      readOnly
                    />

                    <Input
                      id="district"
                      label="District"
                      placeholder="Enter district"
                      required
                      maxLength={80}
                      pattern={".*\\S.*"}
                    />

                    <Input
                      id="address"
                      label="Street / area"
                      placeholder="Enter street or area"
                      required
                      maxLength={150}
                      pattern={".*\\S.*"}
                    />

                    <div className="space-y-2">

                      <label
                        htmlFor="notes"
                        className="text-sm font-medium"
                      >
                        Delivery notes (optional)
                      </label>

                      <textarea
                        id="notes"
                        rows={4}
                        maxLength={300}
                        placeholder="Landmark or helpful instructions"
                        className="w-full rounded-lg border border-border px-4 py-3 text-sm"
                      />

                    </div>

                  </div>
                ) : (
                  <div className="rounded-lg bg-background p-4">

                    <p className="text-sm font-medium">
                      Pickup location
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      Freshmart demo store, Mogadishu.
                    </p>

                  </div>
                )}

              </section>

              {/* Payment */}
              <section className="space-y-5 rounded-xl border border-border bg-white p-6">

                <h2 className="font-heading text-xl font-bold">
                  Payment method
                </h2>

                {(["cash", "mobile-money"] as const).map(
                  (method) => (
                    <label
                      key={method}
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 ${
                        paymentMethod === method
                          ? "border-primary bg-mint"
                          : "border-border"
                      }`}
                    >

                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={() =>
                          setPaymentMethod(method)
                        }
                        className="mt-1 accent-primary"
                      />

                      <div className="space-y-1">

                        <p className="text-sm font-semibold">
                          {getPaymentLabel(
                            method,
                            deliveryMethod
                          )}
                        </p>

                        <p className="text-xs text-muted">
                          No real payment will be collected.
                        </p>

                      </div>

                    </label>
                  )
                )}

              </section>

            </div>

            {/* Final Order Summary */}
            <div className="lg:sticky lg:top-28">

              <OrderSummary
                subtotal={subtotal}
                method={deliveryMethod}
                items={cartItems}
              >

                <Link
                  href="/cart"
                  className="block text-sm font-medium text-primary hover:underline"
                >
                  Edit shopping cart
                </Link>

                <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">

                  <input
                    type="checkbox"
                    required
                    className="mt-1 accent-primary"
                  />

                  I understand this is a simulated purchase.

                </label>

                {error && (
                  <p role="alert" className="text-sm text-error">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={submitting}
                >
                  {submitting
                    ? "Placing order..."
                    : `Place demo order — ${formatPrice(total)}`}
                </Button>

              </OrderSummary>

            </div>

          </form>
        )}

      </Container>

    </section>
  );
}