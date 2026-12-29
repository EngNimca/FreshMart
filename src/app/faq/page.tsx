import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiMessageCircle } from "react-icons/fi";

import Container from "@/components/layout/Container";
import PageHeading from "@/components/layout/PageHeading";
import FAQContent from "@/components/support/FAQContent";
import TrustStrip from "@/components/layout/TrustStrip";
import Newsletter from "@/components/layout/Newsletter";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers about Freshmart products, kilogram pricing, shopping carts, delivery, pickup and simulated checkout.",
};

export default function FAQPage() {
  return (
    <main>
      <PageHeading
        title="Frequently Asked Questions"
        description="Find helpful answers about our products, shopping, delivery and payments."
      />

      <FAQContent />

      {/* Customer Support CTA */}
      <section className="section-spacing bg-white">
        <Container>
          <div className="rounded-2xl bg-primary-dark px-6 py-12 text-center text-white md:py-16">
            <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-white/10 text-accent">
              <FiMessageCircle
                size={32}
                aria-hidden="true"
              />
            </div>

            <h2 className="font-heading text-3xl font-bold">
              Have another question?
            </h2>

            <p className="mx-auto mt-4 max-w-lg leading-relaxed text-white/80">
              We are here to help you understand our products
              and enjoy a simpler shopping experience.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-foreground transition-colors hover:bg-yellow-400"
            >
              Contact Us
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <TrustStrip />

      <Newsletter />
    </main>
  );
}