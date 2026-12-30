"use client";

import {
  FiDollarSign,
  FiSmartphone,
  FiCreditCard,
  FiInfo,
  FiLock,
} from "react-icons/fi";

import type {
  PaymentMethod,
  MobileMoneyProvider,
} from "@/types/order";

import type { DeliveryMethod } from "@/types/shop";

const DEMO_CARD = "5555555555554444";

export interface PaymentDetails {
  method: PaymentMethod;
  provider: MobileMoneyProvider | "";
  phone: string;
  cardholder: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

interface PaymentMethodsProps {
  value: PaymentDetails;
  onChange: (value: PaymentDetails) => void;
  deliveryMethod: DeliveryMethod;
  disabled?: boolean;
}

export function createEmptyPaymentDetails(
  method: PaymentMethod = "cash"
): PaymentDetails {
  return {
    method,
    provider: "",
    phone: "",
    cardholder: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  };
}

function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);

  if (digits.length <= 2) {
    return digits;
  }

  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function isExpiryValid(value: string): boolean {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
    return false;
  }

  const [month, year] = value.split("/").map(Number);

  const now = new Date();

  const expirationYear = 2000 + year;

  return (
    expirationYear > now.getFullYear() ||
    (
      expirationYear === now.getFullYear() &&
      month >= now.getMonth() + 1
    )
  );
}

export function isPaymentValid(
  value: PaymentDetails
): boolean {
  if (value.method === "cash") {
    return true;
  }

  if (value.method === "mobile-money") {
    return (
      (
        value.provider === "evc" ||
        value.provider === "zaad" ||
        value.provider === "sahal"
      ) &&
      /^\+?\d{7,15}$/.test(value.phone.trim())
    );
  }

  if (value.method === "mastercard") {
    return (
      value.cardholder.trim().length >= 2 &&
      value.cardNumber.replace(/\s/g, "") === DEMO_CARD &&
      isExpiryValid(value.expiry) &&
      value.cvc === "123"
    );
  }

  return false;
}

const fieldClass =
  "w-full min-h-11 rounded-lg border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20";

export default function PaymentMethods({
  value,
  onChange,
  deliveryMethod,
  disabled = false,
}: PaymentMethodsProps) {
  const methods = [
    {
      id: "cash" as const,
      icon: FiDollarSign,
      title: "Cash",
      description:
        deliveryMethod === "pickup"
          ? "Pay with cash at store pickup."
          : "Pay with cash on delivery.",
    },
    {
      id: "mobile-money" as const,
      icon: FiSmartphone,
      title: "Mobile Money",
      description:
        "Pay using EVC Plus, ZAAD or SAHAL.",
    },
    {
      id: "mastercard" as const,
      icon: FiCreditCard,
      title: "Mastercard",
      description:
        "Pay using a Mastercard credit or debit card.",
    },
  ];

  const cardNumberInvalid =
    value.cardNumber.length === 19 &&
    value.cardNumber.replace(/\s/g, "") !== DEMO_CARD;

  const expiryInvalid =
    value.expiry.length === 5 &&
    !isExpiryValid(value.expiry);

  const cvcInvalid =
    value.cvc.length === 3 &&
    value.cvc !== "123";

  function updateField<K extends keyof PaymentDetails>(
    field: K,
    fieldValue: PaymentDetails[K]
  ) {
    onChange({
      ...value,
      [field]: fieldValue,
    });
  }

  function selectMethod(method: PaymentMethod) {
    // Remove previous payment details when switching methods.
    onChange(createEmptyPaymentDetails(method));
  }

  function fillDemoCard() {
    const year = String(
      new Date().getFullYear() + 3
    ).slice(-2);

    onChange({
      ...createEmptyPaymentDetails("mastercard"),
      cardholder: "Demo Customer",
      cardNumber: "5555 5555 5555 4444",
      expiry: `12/${year}`,
      cvc: "123",
    });
  }

  return (
    <section className="rounded-xl border border-border bg-white p-6">

      <h2 className="mb-5 font-heading text-xl font-bold">
        Payment method
      </h2>

      <fieldset
        disabled={disabled}
        className="min-w-0 space-y-4"
      >
        <legend className="sr-only">
          Select your payment method
        </legend>

        {/* Payment Choices */}
        {methods.map((method) => {
          const Icon = method.icon;
          const selected = value.method === method.id;

          return (
            <label
              key={method.id}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${
                selected
                  ? "border-primary bg-mint ring-1 ring-primary/20"
                  : "border-border bg-white hover:border-primary/50"
              }`}
            >
              {/* Payment Icon */}
              <span
                className={`grid size-11 shrink-0 place-items-center rounded-lg ${
                  selected
                    ? "bg-primary text-white"
                    : "bg-background text-primary"
                }`}
              >
                <Icon size={22} aria-hidden="true" />
              </span>

              {/* Payment Information */}
              <div className="min-w-0 flex-1 space-y-1">

                <p className="text-sm font-semibold">
                  {method.title}
                </p>

                <p className="text-xs leading-relaxed text-muted">
                  {method.description}
                </p>

                {/* Wallet Provider Labels */}
                {method.id === "mobile-money" && (
                  <div className="flex flex-wrap gap-1 pt-1">

                    <span className="rounded border border-border bg-white px-2 py-1 text-[10px] font-bold text-primary">
                      EVC+
                    </span>

                    <span className="rounded border border-border bg-white px-2 py-1 text-[10px] font-bold text-primary-dark">
                      ZAAD
                    </span>

                    <span className="rounded border border-border bg-white px-2 py-1 text-[10px] font-bold text-blue-700">
                      SAHAL
                    </span>

                  </div>
                )}

                {/* Mastercard Label */}
                {method.id === "mastercard" && (
                  <div className="flex items-center gap-2 pt-1">

                    <div
                      aria-hidden="true"
                      className="flex items-center rounded border border-border bg-white px-2 py-1"
                    >
                      <span className="size-4 rounded-full bg-[#EB001B]" />

                      <span className="-ml-1.5 size-4 rounded-full bg-[#F79E1B]/90" />
                    </div>

                    <span className="text-xs font-medium text-muted">
                      Mastercard
                    </span>

                  </div>
                )}

              </div>

              {/* Radio Button */}
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={selected}
                onChange={() => selectMethod(method.id)}
                className="size-4 shrink-0 accent-primary"
              />

            </label>
          );
        })}

        {/* Cash Payment */}
        {value.method === "cash" && (
          <div className="flex items-start gap-3 rounded-lg bg-background p-4">

            <FiInfo
              size={19}
              className="mt-0.5 shrink-0 text-primary"
              aria-hidden="true"
            />

            <p className="text-xs leading-relaxed text-muted">
              Your demo order will be confirmed immediately.
              Cash is payable on{" "}
              {deliveryMethod === "pickup"
                ? "pickup"
                : "delivery"}
              . No actual payment will be collected.
            </p>

          </div>
        )}

        {/* Mobile Money Form */}
        {value.method === "mobile-money" && (
          <div className="space-y-5 border-t border-border pt-5">

            {/* Wallet Provider */}
            <div className="space-y-2">
              <label
                htmlFor="payment-provider"
                className="block text-sm font-medium"
              >
                Wallet Provider{" "}
                <span className="text-error">*</span>
              </label>

              <select
                id="payment-provider"
                value={value.provider}
                onChange={(event) => {
                  const provider = event.target.value;

                  if (
                    provider === "" ||
                    provider === "evc" ||
                    provider === "zaad" ||
                    provider === "sahal"
                  ) {
                    updateField("provider", provider);
                  }
                }}
                required
                className={fieldClass}
              >
                <option value="">
                  Select wallet provider
                </option>

                <option value="evc">EVC Plus</option>
                <option value="zaad">ZAAD</option>
                <option value="sahal">SAHAL</option>
              </select>
            </div>

            {/* Mobile Wallet Number */}
            <div className="space-y-2">

              <label
                htmlFor="wallet-phone"
                className="block text-sm font-medium"
              >
                Wallet phone number{" "}
                <span className="text-error">*</span>
              </label>

              <input
                id="wallet-phone"
                type="tel"
                inputMode="tel"
                autoComplete="off"
                value={value.phone}
                onChange={(event) =>
                  updateField(
                    "phone",
                    event.target.value
                      .replace(/[^\d+]/g, "")
                      .slice(0, 16)
                  )
                }
                placeholder="Enter fictional phone number"
                required
                pattern={"\\+?[0-9]{7,15}"}
                className={fieldClass}
              />

              <p className="text-xs text-muted">
                Enter 7 to 15 digits. Use fictional information.
              </p>

            </div>

            {/* Demo Wallet Shortcut */}
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...value,
                  provider: value.provider || "evc",
                  phone: "610000000",
                })
              }
              className="text-sm font-medium text-primary hover:underline"
            >
              Use demo wallet details
            </button>

            {/* Mobile Money Notice */}
            <div className="flex items-start gap-3 rounded-lg bg-mint p-4">

              <FiSmartphone
                size={19}
                className="mt-0.5 shrink-0 text-primary"
                aria-hidden="true"
              />

              <p className="text-xs leading-relaxed text-primary-dark">
                Your payment will be simulated. No payment
                request or PIN prompt will be sent to this
                phone number.
              </p>

            </div>

          </div>
        )}

        {/* Mastercard Payment Form */}
        {value.method === "mastercard" && (
          <div className="space-y-5 border-t border-border pt-5">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <h3 className="font-semibold">
                Card information
              </h3>

              <button
                type="button"
                onClick={fillDemoCard}
                className="text-sm font-medium text-primary hover:underline"
              >
                Use demo card
              </button>

            </div>

            {/* Cardholder Name */}
            <div className="space-y-2">

              <label
                htmlFor="cardholder"
                className="block text-sm font-medium"
              >
                Cardholder name{" "}
                <span className="text-error">*</span>
              </label>

              <input
                id="cardholder"
                type="text"
                value={value.cardholder}
                onChange={(event) =>
                  updateField(
                    "cardholder",
                    event.target.value
                  )
                }
                placeholder="Demo Customer"
                autoComplete="off"
                minLength={2}
                maxLength={80}
                required
                className={fieldClass}
              />

            </div>

            {/* Card Number */}
            <div className="space-y-2">

              <label
                htmlFor="card-number"
                className="block text-sm font-medium"
              >
                Card number{" "}
                <span className="text-error">*</span>
              </label>

              <input
                id="card-number"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="5555 5555 5555 4444"
                value={value.cardNumber}
                onChange={(event) =>
                  updateField(
                    "cardNumber",
                    formatCardNumber(event.target.value)
                  )
                }
                maxLength={19}
                required
                aria-invalid={cardNumberInvalid}
                aria-describedby="card-number-hint"
                className={`${fieldClass} ${
                  cardNumberInvalid
                    ? "border-error"
                    : ""
                }`}
              />

              <p
                id="card-number-hint"
                className={`text-xs ${
                  cardNumberInvalid
                    ? "text-error"
                    : "text-muted"
                }`}
              >
                {cardNumberInvalid
                  ? "Only the provided demo Mastercard is accepted."
                  : "Use the provided fictional Mastercard number."}
              </p>

            </div>

            {/* Expiry Date and CVC */}
            <div className="grid gap-4 sm:grid-cols-2">

              <div className="space-y-2">

                <label
                  htmlFor="card-expiry"
                  className="block text-sm font-medium"
                >
                  Expiry date{" "}
                  <span className="text-error">*</span>
                </label>

                <input
                  id="card-expiry"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="MM/YY"
                  value={value.expiry}
                  onChange={(event) =>
                    updateField(
                      "expiry",
                      formatExpiry(event.target.value)
                    )
                  }
                  maxLength={5}
                  required
                  aria-invalid={expiryInvalid}
                  aria-describedby="expiry-hint"
                  className={`${fieldClass} ${
                    expiryInvalid
                      ? "border-error"
                      : ""
                  }`}
                />

                <p
                  id="expiry-hint"
                  className={`text-xs ${
                    expiryInvalid
                      ? "text-error"
                      : "text-muted"
                  }`}
                >
                  {expiryInvalid
                    ? "Enter a valid non-expired date."
                    : "Format: MM/YY"}
                </p>

              </div>

              <div className="space-y-2">

                <label
                  htmlFor="card-cvc"
                  className="block text-sm font-medium"
                >
                  CVC{" "}
                  <span className="text-error">*</span>
                </label>

                <input
                  id="card-cvc"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="123"
                  value={value.cvc}
                  onChange={(event) =>
                    updateField(
                      "cvc",
                      event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 3)
                    )
                  }
                  maxLength={3}
                  required
                  aria-invalid={cvcInvalid}
                  aria-describedby="cvc-hint"
                  className={`${fieldClass} ${
                    cvcInvalid
                      ? "border-error"
                      : ""
                  }`}
                />

                <p
                  id="cvc-hint"
                  className={`text-xs ${
                    cvcInvalid
                      ? "text-error"
                      : "text-muted"
                  }`}
                >
                  {cvcInvalid
                    ? "Use demo CVC 123."
                    : "Demo security code"}
                </p>

              </div>

            </div>

            {/* Card Security Notice */}
            <div className="flex items-start gap-3 rounded-lg bg-mint p-4">

              <FiLock
                size={19}
                className="mt-0.5 shrink-0 text-primary"
                aria-hidden="true"
              />

              <p className="text-xs leading-relaxed text-primary-dark">
                This is a demonstration payment form. Do not
                enter real card information. Card details
                are not transmitted or saved.
              </p>

            </div>

          </div>
        )}

      </fieldset>
    </section>
  );
}