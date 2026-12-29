import type { Metadata } from "next";

import PageHeading from "@/components/layout/PageHeading";
import WishlistContent from "@/components/product/WishlistContent";
import TrustStrip from "@/components/layout/TrustStrip";
import Newsletter from "@/components/layout/Newsletter";

import { products } from "@/data/products";
import { getLocalImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: {
    index: false,
    follow: true,
  },
};

export default function WishlistPage() {
  const catalogue = products.map((product) => ({
    ...product,

    image:
      product.image ??
      getLocalImage(
        `/images/products/${product.slug}`
      ),
  }));

  return (
    <main>

      <PageHeading
        title="Your wishlist"
        description="Save your favorite produce and come back whenever you like."
      />

      <WishlistContent products={catalogue} />

      <TrustStrip />

      <Newsletter />

    </main>
  );
}