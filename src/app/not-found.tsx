import Link from "next/link";
import {
  FiShoppingBag,
  FiHome,
  FiArrowRight,
} from "react-icons/fi";

import Container from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center">
      <Container>
        <section className="mx-auto max-w-2xl py-20 text-center md:py-28">

          {/* Icon */}
          <div className="relative mx-auto mb-6 grid size-32 place-items-center rounded-full bg-mint">
            <FiShoppingBag
              size={58}
              className="text-primary"
              aria-hidden="true"
            />

            <span className="absolute bottom-0 right-0 grid size-10 place-items-center rounded-full bg-accent text-lg font-bold">
              ?
            </span>
          </div>

          {/* Error Code */}
          <p className="font-heading text-7xl font-extrabold text-primary md:text-9xl">
            404
          </p>

          {/* Title */}
          <h1 className="mt-5 font-heading text-3xl font-bold text-primary-dark md:text-4xl">
            Oops! Page not found.
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-lg leading-relaxed text-muted">
            The page you are looking for may have been moved,
            removed or is no longer available.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              <FiHome size={18} aria-hidden="true" />
              Back to Home
            </Link>

            <Link
              href="/shop"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-mint"
            >
              Browse Shop
              <FiArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          {/* Support */}
          <p className="mt-8 text-sm text-muted">
            Need assistance?{" "}
            <Link
              href="/contact"
              className="font-semibold text-primary hover:underline"
            >
              Contact us
            </Link>
          </p>

        </section>
      </Container>
    </main>
  );
}