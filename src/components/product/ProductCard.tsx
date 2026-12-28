"use client";

import Image from "next/image";
import Link from "next/link";
import { FiHeart, FiImage, FiShoppingCart } from "react-icons/fi";

import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/pricing";
import Button from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
  saved?: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const categories = {
  fruits: "Fruits",
  vegetables: "Vegetables",
  "herbs-greens": "Herbs & Greens",
};

export default function ProductCard({
  product,
  saved = false,
  onToggleWishlist,
  onQuickAdd,
}: ProductCardProps) {
  return (
    <article className="group relative flex flex-col gap-3 rounded-xl border border-border bg-white p-3 transition-shadow hover:shadow-md">

      <Link
        href={`/shop/${product.slug}`}
        className="relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-lg bg-cream"
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 359px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover"
          />
        ) : (
          <FiImage size={40} className="text-muted" />
        )}
      </Link>

      {product.originalPriceCents && (
        <span className="absolute left-5 top-5 rounded-md bg-accent px-2 py-1 text-xs font-semibold">
          Offer
        </span>
      )}

      <button
        type="button"
        aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
        aria-pressed={saved}
        onClick={() => onToggleWishlist(product)}
        className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white shadow-sm"
      >
        <FiHeart
          size={19}
          className={saved ? "fill-error text-error" : "text-primary"}
        />
      </button>

      <div className="flex flex-1 flex-col gap-1">
        <p className="text-xs text-muted">
          {categories[product.category]}
        </p>

        <Link
          href={`/shop/${product.slug}`}
          className="font-semibold hover:text-primary"
        >
          {product.name}
        </Link>

        {product.packSize && (
          <p className="text-xs text-muted">{product.packSize}</p>
        )}

        <div className="flex flex-wrap items-center gap-1">
          <span className="font-bold text-primary">
            {formatPrice(product.priceCents)}
          </span>

          <span className="text-xs text-muted">/ {product.unit}</span>

          {product.originalPriceCents && (
            <del className="text-xs text-muted">
              {formatPrice(product.originalPriceCents)}
            </del>
          )}
        </div>
      </div>

      <Button
        className="w-full"
        onClick={() => onQuickAdd(product)}
      >
        <FiShoppingCart size={16} />
        Add to cart
      </Button>
    </article>
  );
}