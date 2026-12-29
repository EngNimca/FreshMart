import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import Container from "@/components/layout/Container";
import Media from "@/components/ui/Media";

export default function HeroSection() {
  return (
    <section className="bg-mint py-10 md:py-16">

      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Hero Content */}
          <div className="space-y-6">

            <p className="text-sm font-semibold text-primary">
              Fresh produce, everyday
            </p>

            <h1 className="font-heading text-4xl leading-tight font-bold tracking-tight text-primary-dark md:text-5xl lg:text-6xl">
              Fresh from farm to home.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-muted">
              Shop flavorful fruits, crisp vegetables and
              fresh herbs. Choose the amount you need and
              enjoy easy delivery or pickup.
            </p>

            <div className="flex flex-wrap items-center gap-3">

              <Link
                href="/shop"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Shop now
                <FiArrowRight size={18} />
              </Link>

              <a
                href="#categories"
                className="inline-flex min-h-12 items-center rounded-lg border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-white"
              >
                Explore categories
              </a>

            </div>

            <p className="text-sm text-muted">
              Shop by kg, piece, pack or bunch.
            </p>

          </div>

          {/* Hero Image */}
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl">

            <Media
              src="/images/banners/hero"
              alt="A basket filled with fresh fruits and vegetables"
              sizes="(max-width: 1023px) 100vw, 50vw"
              eager
            />

          </div>

        </div>
      </Container>

    </section>
  );
}