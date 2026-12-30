"use client";

import { useState } from "react";

import ProductCard from "@/components/product/ProductCard";
import QuantitySelector from "@/components/product/QuantitySelector";
import Drawer from "@/components/ui/Drawer";
import Button from "@/components/ui/Button";
import PromotionCarousel from "@/components/home/PromotionCarousel";

import { useShop } from "@/context/ShopContext";
import type { Product } from "@/types/product";

import {
  calculateSubtotal,
  formatPrice,
  MAX_QUANTITY,
} from "@/lib/pricing";

interface ProductGridProps {
  products: Product[];
  className?: string;
  carousel?: boolean;
}

export default function ProductGrid({
  products,
  className = "product-grid",
  carousel = false,
}: ProductGridProps) {
  const {
    cartItems,
    wishlist,
    toggleWishlist,
    addToCart,
  } = useShop();

  const [selected, setSelected] = useState<Product | null>(
    null
  );

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const existingQuantity = selected
    ? cartItems.find(
        (item) => item.product.slug === selected.slug
      )?.quantity ?? 0
    : 0;

  const exceedsLimit =
    existingQuantity + quantity > MAX_QUANTITY;

  function handleQuickAdd(product: Product) {
    setSelected(product);
    setQuantity(1);
    setMessage("");
  }

  function handleAddToCart() {
    if (!selected || exceedsLimit) return;

    addToCart(selected.slug, quantity);

    setMessage(`${selected.name} added to your basket.`);

    setSelected(null);
  }

  // Reusable product cards
  const productCards = products.map((product) => (
    <ProductCard
      key={product.slug}
      product={product}
      saved={wishlist.includes(product.slug)}
      onToggleWishlist={(item) =>
        toggleWishlist(item.slug)
      }
      onQuickAdd={handleQuickAdd}
    />
  ));

  return (
    <>
      {/* Product display */}
      {carousel && products.length > 1 ? (
        <PromotionCarousel
          slides={productCards}
          layout="products"
          ariaLabel="Special offers products"
          suspended={selected !== null}
        />
      ) : (
        <div className={className}>
          {productCards}
        </div>
      )}

      <p
        aria-live="polite"
        className="mt-4 text-sm font-medium text-primary"
      >
        {message}
      </p>

      {/* Quantity selection drawer */}
      <Drawer
        title="Choose your amount"
        open={selected !== null}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="font-heading text-xl font-bold">
                {selected.name}
              </h3>

              <p className="text-lg font-semibold text-primary">
                {formatPrice(selected.priceCents)}
                /{selected.unit}
              </p>

              <p className="text-sm text-muted">
                {selected.description}
              </p>

              {selected.packSize && (
                <p className="text-sm text-muted">
                  Pack size: {selected.packSize}
                </p>
              )}
            </div>

            {/* Weight or quantity selection */}
            <div className="space-y-3">
              <p className="text-sm font-semibold">
                {selected.unit === "kg"
                  ? "Select weight"
                  : "Select quantity"}
              </p>

              {selected.unit === "kg" && (
                <div className="flex flex-wrap gap-2">
                  {[0.5, 1, 2, 5].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setQuantity(amount)}
                      aria-pressed={quantity === amount}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium ${
                        quantity === amount
                          ? "border-primary bg-mint text-primary"
                          : "border-border hover:bg-background"
                      }`}
                    >
                      {amount} kg
                    </button>
                  ))}
                </div>
              )}

              <QuantitySelector
                unit={selected.unit}
                quantity={quantity}
                onChange={setQuantity}
              />
            </div>

            {/* Calculated total */}
            <div className="flex items-center justify-between border-t border-border pt-4">
              <span className="font-semibold">
                Item total
              </span>

              <span className="text-2xl font-bold text-primary">
                {formatPrice(
                  calculateSubtotal(
                    selected.priceCents,
                    quantity,
                    selected.unit
                  )
                )}
              </span>
            </div>

            {/* Quantity validation */}
            {exceedsLimit && (
              <p className="text-sm text-error" role="status">
                Maximum allowed amount is 20 {selected.unit}.
                Reduce your selected amount or update your basket.
              </p>
            )}

            <Button
              className="w-full"
              onClick={handleAddToCart}
              disabled={exceedsLimit}
            >
              Add to cart
            </Button>
          </div>
        )}
      </Drawer>
    </>
  );
}