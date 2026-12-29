import Link from "next/link";

import Container from "@/components/layout/Container";
import Media from "@/components/ui/Media";

export default function PromotionSection() {
  return (
    <section className="section-spacing">

      <Container>

        <div className="grid gap-6 lg:grid-cols-2">

          {/* Fruit Promotion */}
          <article className="grid items-center gap-5 rounded-2xl bg-primary-dark p-6 text-white sm:grid-cols-2">

            <div className="space-y-4">

              <h2 className="font-heading text-2xl font-bold">
                Sweet seasonal favorites
              </h2>

              <p className="text-sm leading-relaxed text-white/80">
                Discover mangoes, oranges and more.
              </p>

              <Link
                href="/shop?category=fruits"
                className="inline-flex rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-foreground"
              >
                Shop fruits
              </Link>

            </div>

            <div className="relative aspect-square overflow-hidden rounded-xl">

              <Media
                src="/images/banners/fruits-banner"
                alt="A selection of seasonal fresh fruits"
                sizes="(max-width: 639px) 100vw, 25vw"
              />

            </div>

          </article>

          {/* Vegetable Promotion */}
          <article className="grid items-center gap-5 rounded-2xl bg-cream p-6 sm:grid-cols-2">

            <div className="space-y-4">

              <h2 className="font-heading text-2xl font-bold text-primary-dark">
                Fresh ingredients for everyday meals
              </h2>

              <p className="text-sm leading-relaxed text-muted">
                Stock up on colorful vegetables for the week.
              </p>

              <Link
                href="/shop?category=vegetables"
                className="inline-flex rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
              >
                Shop vegetables
              </Link>

            </div>

            <div className="relative aspect-square overflow-hidden rounded-xl">

              <Media
                src="/images/banners/vegetables-banner"
                alt="A colorful selection of fresh vegetables"
                sizes="(max-width: 639px) 100vw, 25vw"
              />

            </div>

          </article>

        </div>

      </Container>

    </section>
  );
}