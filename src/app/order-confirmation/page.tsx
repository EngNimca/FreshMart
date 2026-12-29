import type { Metadata } from "next";

import PageHeading from "@/components/layout/PageHeading";
import OrderConfirmation from "@/components/checkout/OrderConfirmation";
import TrustStrip from "@/components/layout/TrustStrip";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: {
    index: false,
    follow: true,
  },
};

export default function OrderConfirmationPage() {
  return (
    <main>

      <PageHeading
        title="Order confirmation"
        description="Your order summary"
      />

      <OrderConfirmation />

      <TrustStrip />

    </main>
  );
}