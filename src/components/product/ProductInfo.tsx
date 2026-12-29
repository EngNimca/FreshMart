"use client";

import { useState } from "react";
import Link from "next/link";

import {
  FiHeart,
  FiShoppingCart,
  FiTruck,
  FiCheckCircle,
} from "react-icons/fi";

import Button from "@/components/ui/Button";
import QuantitySelector from "@/components/product/QuantitySelector";

import { useShop } from "@/context/ShopContext";

import type { Product } from "@/types/product";

import {
  calculateSubtotal,
  formatPrice,
  MAX_QUANTITY,
} from "@/lib/pricing";

import { hasOffer } from "@/lib/catalogue";
import { categories } from "@/data/categories";

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({
  product,
}: ProductInfoProps) {
  const {
    cartItems,
    wishlist,
    toggleWishlist,
    addToCart,
  } = useShop();

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const saved = wishlist.includes(product.slug);

  const category = categories.find(
    (item) => item.id === product.category
  );

  const existingQuantity =
    cartItems.find(
      (item) => item.product.slug === product.slug
    )?.quantity ?? 0;

  const exceedsLimit =
    existingQuantity + quantity > MAX_QUANTITY;

  const subtotal = calculateSubtotal(
    product.priceCents,
    quantity,
    product.unit
  );

  function handleAddToCart() {
    if (exceedsLimit) return;

    addToCart(product.slug, quantity);

    setMessage(
      `${product.name} added to your basket.`
    );
  }

  return (
    <div className="space-y-6">

      {/* Category and Availability */}
      <div className="flex items-center justify-between gap-3">

        <span className="text-sm font-medium text-muted">
          {category?.name}
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-primary">

          <FiCheckCircle />

          In stock

        </span>

      </div>

      {/* Product Title */}
      <h1 className="font-heading text-3xl font-bold text-primary-dark md:text-4xl">
        {product.name}
      </h1>

      {/* Product Price */}
      <div className="flex flex-wrap items-center gap-3">

        <span className="text-3xl font-bold text-primary">
          {formatPrice(product.priceCents)}
        </span>

        <span className="text-muted">
          / {product.unit}
        </span>

        {hasOffer(product) && (
          <>

            <del className="text-sm text-muted">
              {formatPrice(product.originalPriceCents!)}
            </del>

            <span className="rounded-md bg-accent px-3 py-1 text-xs font-semibold">
              Offer
            </span>

          </>
        )}

      </div>

      {/* Product Description */}
      <p className="leading-relaxed text-muted">
        {product.description}
      </p>

      {product.packSize && (
        <p className="text-sm text-muted">
          Pack size: {product.packSize}
        </p>
      )}

      {/* Weight or Quantity */}
      <div className="space-y-4 border-y border-border py-6">

        <h2 className="font-semibold">
          {product.unit === "kg"
            ? "Select weight"
            : "Select quantity"}
        </h2>

        {product.unit === "kg" && (
          <div className="flex flex-wrap gap-2">

            {[0.5, 1, 2, 5].map((amount) => (
              <button
                key={amount}
                type="button"
                aria-pressed={quantity === amount}
                onClick={() => {
                  setQuantity(amount);
                  setMessage("");
                }}
                className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                  quantity === amount
                    ? "border-primary bg-mint text-primary"
                    : "border-border bg-white hover:bg-mint"
                }`}
              >
                {amount} kg
              </button>
            ))}

          </div>
        )}

        <QuantitySelector
          unit={product.unit}
          quantity={quantity}
          onChange={(value) => {
            setQuantity(value);
            setMessage("");
          }}
        />

      </div>

      {/* Calculated Price */}
      <div className="flex items-center justify-between">

        <span className="font-semibold">
          Item total
        </span>

        <span className="text-3xl font-bold text-primary">
          {formatPrice(subtotal)}
        </span>

      </div>

      {exceedsLimit && (
        <p role="status" className="text-sm text-error">
          Your basket cannot contain more than 20{" "}
          {product.unit} of this product.
        </p>
      )}

      {/* Product Actions */}
      <div className="flex gap-3">

        <Button
          className="flex-1"
          onClick={handleAddToCart}
          disabled={exceedsLimit}
        >
          <FiShoppingCart size={20} />
          Add to cart
        </Button>

        <button
          type="button"
          aria-label={
            saved
              ? "Remove from wishlist"
              : "Save to wishlist"
          }
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.slug)}
          className="grid size-12 place-items-center rounded-lg border border-border bg-white hover:bg-mint"
        >
          <FiHeart
            size={22}
            className={
              saved ? "fill-error text-error" : "text-primary"
            }
          />
        </button>

      </div>

      <p
        aria-live="polite"
        className="text-sm font-medium text-primary"
      >
        {message}
      </p>

      {/* Delivery Information */}
      <div className="flex items-start gap-3 rounded-xl bg-mint p-4">

        <FiTruck
          size={24}
          className="shrink-0 text-primary"
        />

        <div className="space-y-1">

          <p className="text-sm font-semibold">
            Delivery or pickup available
          </p>

          <Link
            href="/faq#delivery"
            className="text-xs text-primary underline underline-offset-2"
          >
            See delivery information
          </Link>

        </div>

      </div>

    </div>
  );
}