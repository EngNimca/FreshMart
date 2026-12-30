import type { Metadata } from "next";

import PageHeading from "@/components/layout/PageHeading";
import TrustStrip from "@/components/layout/TrustStrip";
import OrderConfirmation from "@/components/checkout/OrderConfirmation";

import { products } from "@/data/products";
import { getLocalImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Order Confirmation",

  description:
    "Review your Freshmart demonstration order, payment and purchase details.",

  robots: {
    index: false,
    follow: false,
  },
};

export default function OrderConfirmationPage() {
  const imageBySlug: Record<string, string | null> =
    Object.fromEntries(
      products.map((product) => [
        product.slug,

        product.image ??
          getLocalImage(
            `/images/products/${product.slug}`
          ) ??
          null,
      ])
    );

  return (
    <main>

      <PageHeading
        title="Order confirmation"
        description="Your order summary"
      />

      <OrderConfirmation
        imageBySlug={imageBySlug}
      />

      <TrustStrip />

    </main>
  );
}