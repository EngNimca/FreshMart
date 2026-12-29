import type { Metadata } from "next";

import PageHeading from "@/components/layout/PageHeading";
import CheckoutContent from "@/components/checkout/CheckoutContent";

export const metadata: Metadata = {
  title: "Checkout",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CheckoutPage() {
  return (
    <main>

      <PageHeading
        title="Checkout"
        description="Basket → Checkout → Confirmation"
      />

      <CheckoutContent />

    </main>
  );
}