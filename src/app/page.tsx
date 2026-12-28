"use client";

import { useState } from "react";

import Container from "@/components/layout/Container";
import PageHeading from "@/components/layout/PageHeading";
import ProductCard from "@/components/product/ProductCard";
import QuantitySelector from "@/components/product/QuantitySelector";
import SectionHeading from "@/components/ui/SectionHeading";

import type { Product } from "@/types/product";
import { calculateSubtotal, formatPrice } from "@/lib/pricing";

const products: Product[] = [
  {
    slug: "fresh-red-apples",
    name: "Fresh Red Apples",
    category: "fruits",
    description: "Crisp and refreshing apples.",
    unit: "kg",
    priceCents: 300,
  },
  {
    slug: "whole-pineapple",
    name: "Whole Pineapple",
    category: "fruits",
    description: "Sweet tropical pineapple.",
    unit: "piece",
    priceCents: 250,
  },
  {
    slug: "fresh-strawberries",
    name: "Fresh Strawberries",
    category: "fruits",
    description: "Sweet strawberries.",
    unit: "pack",
    packSize: "250 g",
    priceCents: 300,
    originalPriceCents: 350,
  },
  {
    slug: "fresh-mint",
    name: "Fresh Mint",
    category: "herbs-greens",
    description: "Fresh and aromatic mint.",
    unit: "bunch",
    priceCents: 50,
  },
];

export default function Home() {
  const [selected, setSelected] = useState(products[0]);
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState<string[]>([]);

  return (
    <main>
      <PageHeading
        title="Freshmart"
        description="Design system preview"
      />

      <Container className="section-spacing">
        <SectionHeading
          title="Our products"
          description="Preview of the four selling units."
        />

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              saved={wishlist.includes(product.slug)}
              onToggleWishlist={(item) =>
                setWishlist((previous) =>
                  previous.includes(item.slug)
                    ? previous.filter((slug) => slug !== item.slug)
                    : [...previous, item.slug]
                )
              }
              onQuickAdd={(item) => {
                setSelected(item);
                setQuantity(1);
              }}
            />
          ))}
        </div>

        <div className="mt-8 space-y-4 rounded-xl border border-border bg-white p-6">
          <h2 className="font-heading text-xl font-bold">
            {selected.name}
          </h2>

          <p className="text-muted">
            {formatPrice(selected.priceCents)} / {selected.unit}
          </p>

          <QuantitySelector
            unit={selected.unit}
            quantity={quantity}
            onChange={setQuantity}
          />

          <p aria-live="polite" className="text-2xl font-bold text-primary">
            {formatPrice(
              calculateSubtotal(
                selected.priceCents,
                quantity,
                selected.unit
              )
            )}
          </p>
        </div>
      </Container>
    </main>
  );
}