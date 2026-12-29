import type { Metadata } from "next";

import PageHeading from "@/components/layout/PageHeading";
import CartContent from "@/components/cart/CartContent";
import TrustStrip from "@/components/layout/TrustStrip";

import { products } from "@/data/products";
import { getLocalImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Shopping Cart",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CartPage() {
  const images = Object.fromEntries(
    products.map((product) => [
      product.slug,

      product.image ??
        getLocalImage(
          `/images/products/${product.slug}`
        ),
    ])
  );

  return (
    <main>

      <PageHeading
        title="Shopping cart"
        description="Review your items and adjust the amounts before checkout."
      />

      <CartContent images={images} />

      <TrustStrip />

    </main>
  );
}