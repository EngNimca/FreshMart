"use client";

import Link from "next/link";
import Image from "next/image";

import {
  FiShoppingBag,
  FiTrash2,
  FiImage,
  FiArrowLeft,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import QuantitySelector from "@/components/product/QuantitySelector";
import OrderSummary from "@/components/cart/OrderSummary";

import { useShop } from "@/context/ShopContext";

import {
  calculateSubtotal,
  formatPrice,
  FREE_DELIVERY_MINIMUM,
} from "@/lib/pricing";

interface CartContentProps {
  images: Record<string, string | undefined>;
}

export default function CartContent({
  images,
}: CartContentProps) {
  const {
    cartItems,
    subtotal,
    updateQuantity,
    removeFromCart,
  } = useShop();

  const remaining = Math.max(
    0,
    FREE_DELIVERY_MINIMUM - subtotal
  );

  return (
    <section className="section-spacing">

      <Container>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-white px-6 py-20 text-center">

            <FiShoppingBag
              size={56}
              className="text-primary"
            />

            <h2 className="font-heading text-2xl font-bold">
              Your basket is empty
            </h2>

            <p className="text-sm text-muted">
              Explore our fresh produce and add your favorites.
            </p>

            <Link
              href="/shop"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              Shop now
            </Link>

          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">

            {/* Shopping Cart Items */}
            <div className="space-y-5">

              <div className="rounded-xl border border-border bg-white p-5">

                <p className="mb-3 text-sm font-medium">
                  {remaining > 0
                    ? `Add ${formatPrice(remaining)} more for free delivery.`
                    : "Your order qualifies for free standard delivery."}
                </p>

                <progress
                  value={Math.min(
                    subtotal,
                    FREE_DELIVERY_MINIMUM
                  )}
                  max={FREE_DELIVERY_MINIMUM}
                  aria-label="Free delivery progress"
                  className="h-2 w-full accent-primary"
                />

              </div>

              <div className="space-y-4">

                {cartItems.map(({ product, quantity }) => (
                  <article
                    key={product.slug}
                    className="space-y-4 rounded-xl border border-border bg-white p-4 sm:p-5"
                  >

                    <div className="flex items-start gap-4">

                      <Link
                        href={`/shop/${product.slug}`}
                        aria-label={`View ${product.name}`}
                        className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-lg bg-cream sm:size-24"
                      >

                        {images[product.slug] ? (
                          <Image
                            src={images[product.slug]!}
                            alt={product.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        ) : (
                          <FiImage className="text-muted" />
                        )}

                      </Link>

                      <div className="min-w-0 flex-1 space-y-2">

                        <Link
                          href={`/shop/${product.slug}`}
                          className="font-semibold hover:text-primary"
                        >
                          {product.name}
                        </Link>

                        <p className="text-sm text-muted">
                          {formatPrice(product.priceCents)}
                          /{product.unit}
                        </p>

                        {product.packSize && (
                          <p className="text-xs text-muted">
                            {product.packSize}
                          </p>
                        )}

                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${product.name}`}
                        onClick={() =>
                          removeFromCart(product.slug)
                        }
                        className="grid size-11 shrink-0 place-items-center rounded-lg text-error hover:bg-red-50"
                      >
                        <FiTrash2 size={19} />
                      </button>

                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">

                      <QuantitySelector
                        unit={product.unit}
                        quantity={quantity}
                        onChange={(value) =>
                          updateQuantity(product.slug, value)
                        }
                      />

                      <div className="text-right">

                        <p className="text-xs text-muted">
                          Subtotal
                        </p>

                        <p className="text-lg font-bold text-primary">
                          {formatPrice(
                            calculateSubtotal(
                              product.priceCents,
                              quantity,
                              product.unit
                            )
                          )}
                        </p>

                      </div>

                    </div>

                  </article>
                ))}

              </div>

              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <FiArrowLeft />
                Continue shopping
              </Link>

            </div>

            {/* Order Summary */}
            <div className="lg:sticky lg:top-28">

              <OrderSummary
                subtotal={subtotal}
                estimated
              >

                <p className="text-xs leading-relaxed text-muted">
                  Choose delivery or pickup at checkout.
                </p>

                <Link
                  href="/checkout"
                  className="block rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-white hover:bg-primary-hover"
                >
                  Proceed to checkout
                </Link>

              </OrderSummary>

            </div>

          </div>
        )}

      </Container>

    </section>
  );
}