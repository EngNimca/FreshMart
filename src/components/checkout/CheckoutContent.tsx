"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  FiTruck,
  FiShoppingBag,
  FiInfo,
  FiLock,
  FiLoader,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import OrderSummary from "@/components/cart/OrderSummary";

import PaymentMethods, {
  createEmptyPaymentDetails,
  isPaymentValid,
} from "@/components/checkout/PaymentMethods";

import { useShop } from "@/context/ShopContext";

import type { DeliveryMethod } from "@/types/shop";

import {
  calculateOrderTotal,
  formatPrice,
} from "@/lib/pricing";

import {
  createOrder,
  saveOrder,
} from "@/lib/orders";

import {
  captureCheckoutDetails,
  saveCheckoutDetails,
} from "@/lib/checkoutDetails";

export default function CheckoutContent() {
  const router = useRouter();

  const {
    cartItems,
    subtotal,
    clearCart,
  } = useShop();

  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("delivery");

  const [payment, setPayment] = useState(
    () => createEmptyPaymentDetails()
  );

  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");

  const submissionLock = useRef(false);

  const total = calculateOrderTotal(
    subtotal,
    deliveryMethod
  );

  const paymentValid = isPaymentValid(payment);

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (
      cartItems.length === 0 ||
      submissionLock.current
    ) {
      return;
    }

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }

    if (!isPaymentValid(payment)) {
      setError(
        "Please complete the selected payment information."
      );

      return;
    }

    submissionLock.current = true;

    setSubmitting(true);
    setError("");

    try {
      // Create the non-sensitive order receipt.
      const order = createOrder(
        cartItems,
        deliveryMethod,
        payment.method,
        payment.method === "mobile-money"
          ? payment.provider || undefined
          : undefined
      );

      // Capture customer information temporarily.
      const checkoutDetails = captureCheckoutDetails(
        event.currentTarget,
        order.id,
        deliveryMethod
      );

      // Save the order receipt without personal information.
      if (!saveOrder(order)) {
        throw new Error("Order storage unavailable");
      }

      // Keep checkout details in memory only.
      saveCheckoutDetails(checkoutDetails);

      // Remove temporary payment details.
      setPayment(createEmptyPaymentDetails());

      // Clear the cart after order creation.
      clearCart();

      // Open the order confirmation page.
      router.push("/order-confirmation");

    } catch {
      submissionLock.current = false;

      setSubmitting(false);

      setError(
        "Unable to complete your demo order. Please check your information and try again."
      );
    }
  }

  return (
    <section className="section-spacing">

      <Container>

        {/* Empty Checkout */}
        {cartItems.length === 0 && !submitting ? (
          <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-white px-6 py-20 text-center">

            <FiShoppingBag
              size={56}
              className="text-primary"
              aria-hidden="true"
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
            aria-busy={submitting}
            className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]"
          >

            {/* Checkout Information */}
            <div className="space-y-6">

              <div className="flex items-start gap-3 rounded-xl bg-mint p-4">

                <FiInfo
                  size={22}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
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
                    name="firstName"
                    label="First name"
                    placeholder="Enter first name"
                    autoComplete="off"
                    required
                    maxLength={50}
                    pattern={".*\\S.*"}
                    disabled={submitting}
                  />

                  <Input
                    id="lastName"
                    name="lastName"
                    label="Last name"
                    placeholder="Enter last name"
                    autoComplete="off"
                    required
                    maxLength={50}
                    pattern={".*\\S.*"}
                    disabled={submitting}
                  />

                </div>

                <Input
                  id="email"
                  name="email"
                  label="Email address"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="off"
                  required
                  maxLength={100}
                  disabled={submitting}
                />

                <Input
                  id="phone"
                  name="phone"
                  label="Phone number"
                  type="tel"
                  placeholder="Enter phone number"
                  autoComplete="off"
                  required
                  pattern={"\\+?[0-9]{7,15}"}
                  title="Enter 7 to 15 digits, optionally starting with +."
                  maxLength={16}
                  disabled={submitting}
                />

              </section>

              {/* Delivery and Pickup */}
              <section className="space-y-5 rounded-xl border border-border bg-white p-6">

                <h2 className="font-heading text-xl font-bold">
                  Delivery or pickup
                </h2>

                <div className="grid gap-3 sm:grid-cols-2">

                  {/* Standard Delivery */}
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${
                      deliveryMethod === "delivery"
                        ? "border-primary bg-mint"
                        : "border-border"
                    }`}
                  >

                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="delivery"
                      checked={deliveryMethod === "delivery"}
                      onChange={() =>
                        setDeliveryMethod("delivery")
                      }
                      disabled={submitting}
                      className="mt-1 accent-primary"
                    />

                    <div className="space-y-2">

                      <FiTruck
                        size={24}
                        className="text-primary"
                        aria-hidden="true"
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

                  {/* Store Pickup */}
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${
                      deliveryMethod === "pickup"
                        ? "border-primary bg-mint"
                        : "border-border"
                    }`}
                  >

                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="pickup"
                      checked={deliveryMethod === "pickup"}
                      onChange={() =>
                        setDeliveryMethod("pickup")
                      }
                      disabled={submitting}
                      className="mt-1 accent-primary"
                    />

                    <div className="space-y-2">

                      <FiShoppingBag
                        size={24}
                        className="text-primary"
                        aria-hidden="true"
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

                {/* Delivery Address */}
                {deliveryMethod === "delivery" ? (
                  <div className="space-y-4">

                    <Input
                      id="city"
                      name="city"
                      label="City"
                      defaultValue="Mogadishu"
                      readOnly
                    />

                    <Input
                      id="district"
                      name="district"
                      label="District"
                      placeholder="Enter district"
                      autoComplete="off"
                      required
                      maxLength={80}
                      pattern={".*\\S.*"}
                      disabled={submitting}
                    />

                    <Input
                      id="address"
                      name="address"
                      label="Street / area"
                      placeholder="Enter street or area"
                      autoComplete="off"
                      required
                      maxLength={150}
                      pattern={".*\\S.*"}
                      disabled={submitting}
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
                        name="notes"
                        rows={4}
                        maxLength={300}
                        placeholder="Landmark or helpful instructions"
                        disabled={submitting}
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

              {/* Payment Methods */}
              <PaymentMethods
                value={payment}
                onChange={(nextPayment) => {
                  setPayment(nextPayment);
                  setError("");
                }}
                deliveryMethod={deliveryMethod}
                disabled={submitting}
              />

            </div>

            {/* Final Order Summary */}
            <div className="lg:sticky lg:top-28">

              <OrderSummary
                subtotal={subtotal}
                method={deliveryMethod}
                items={cartItems}
              >

                {!submitting && (
                  <Link
                    href="/cart"
                    className="block text-sm font-medium text-primary hover:underline"
                  >
                    Edit shopping cart
                  </Link>
                )}

                <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">

                  <input
                    type="checkbox"
                    required
                    disabled={submitting}
                    className="mt-1 accent-primary"
                  />

                  I understand this is a simulated purchase.

                </label>

                {!paymentValid && !submitting && (
                  <p
                    role="status"
                    className="text-xs leading-relaxed text-muted"
                  >
                    Complete your selected payment method
                    before continuing.
                  </p>
                )}

                {error && (
                  <p
                    role="alert"
                    className="text-sm text-error"
                  >
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-full disabled:cursor-not-allowed"
                  disabled={submitting || !paymentValid}
                >

                  {submitting ? (
                    <>
                      <FiLoader
                        size={17}
                        className="animate-spin"
                        aria-hidden="true"
                      />

                      Processing...
                    </>
                  ) : (
                    <>
                      <FiLock
                        size={16}
                        aria-hidden="true"
                      />

                      {`Pay ${formatPrice(total)}`}
                    </>
                  )}

                </Button>

                <p className="text-center text-xs text-muted">
                  Simulated payment only.
                </p>

              </OrderSummary>

            </div>

          </form>
        )}

      </Container>

    </section>
  );
}