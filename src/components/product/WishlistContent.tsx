"use client";

import Link from "next/link";
import { FiHeart } from "react-icons/fi";

import Container from "@/components/layout/Container";
import ProductGrid from "@/components/product/ProductGrid";

import { useShop } from "@/context/ShopContext";

import type { Product } from "@/types/product";

interface WishlistContentProps {
  products: Product[];
}

export default function WishlistContent({
  products,
}: WishlistContentProps) {
  const { wishlist } = useShop();

  const savedProducts = products.filter(
    (product) => wishlist.includes(product.slug)
  );

  return (
    <section className="section-spacing">

      <Container>

        {savedProducts.length > 0 ? (
          <div className="space-y-6">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <p className="text-sm font-medium text-muted">
                {savedProducts.length} saved products
              </p>

              <Link
                href="/shop"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Continue shopping
              </Link>

            </div>

            <ProductGrid products={savedProducts} />

          </div>
        ) : (
          <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-white px-6 py-20 text-center">

            <FiHeart
              size={56}
              className="text-primary"
            />

            <h2 className="font-heading text-2xl font-bold">
              No favorites yet
            </h2>

            <p className="text-sm text-muted">
              Tap the heart icon on a product to save it here.
            </p>

            <Link
              href="/shop"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              Explore products
            </Link>

          </div>
        )}

      </Container>

    </section>
  );
}