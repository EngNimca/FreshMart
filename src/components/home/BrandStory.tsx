import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import Container from "@/components/layout/Container";
import Media from "@/components/ui/Media";

export default function BrandStory() {
  return (
    <section className="section-spacing">

      <Container>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          <div className="relative aspect-4/3 overflow-hidden rounded-2xl">

            <Media
              src="/images/banners/market-story"
              alt="Fresh vegetables and fruit displayed at a produce market"
              sizes="(max-width: 1023px) 100vw, 50vw"
            />

          </div>

          <div className="space-y-5">

            <p className="text-sm font-semibold text-primary">
              Our story
            </p>

            <h2 className="section-title">
              Good food starts with fresh ingredients.
            </h2>

            <p className="leading-relaxed text-muted">
              We believe everyday shopping should be simple,
              flexible and enjoyable. Freshmart brings your
              favorite produce together in one easy-to-use store.
            </p>

            <Link
              href="/about"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary px-5 py-3 text-sm font-semibold text-primary hover:bg-mint"
            >
              About us
              <FiArrowRight size={18} />
            </Link>

          </div>

        </div>

      </Container>

    </section>
  );
}