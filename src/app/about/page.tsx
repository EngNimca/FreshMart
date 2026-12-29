import type { Metadata } from "next";
import Link from "next/link";

import {
  FiArrowRight,
  FiTarget,
  FiEye,
  FiCheckCircle,
  FiShoppingBag,
  FiTruck,
  FiCreditCard,
  FiShield,
  FiSliders,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import PageHeading from "@/components/layout/PageHeading";
import Media from "@/components/ui/Media";
import TrustStrip from "@/components/layout/TrustStrip";
import Newsletter from "@/components/layout/Newsletter";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Freshmart, our mission, values and approach to flexible fresh produce shopping.",
};

const values = [
  {
    icon: FiCheckCircle,
    title: "Freshness",
    description:
      "A carefully selected range of fruits, vegetables and herbs for everyday meals.",
  },
  {
    icon: FiSliders,
    title: "Flexibility",
    description:
      "Choose exactly how much you need, whether by kilogram, piece, pack or bunch.",
  },
  {
    icon: FiShield,
    title: "Transparency",
    description:
      "Clear prices, measurement units and calculated totals before placing your order.",
  },
  {
    icon: FiShoppingBag,
    title: "Convenience",
    description:
      "Browse products, build your basket and complete your shopping in a few simple steps.",
  },
];

const steps = [
  {
    icon: FiShoppingBag,
    title: "Browse our products",
    description:
      "Discover fruits, vegetables and fresh herbs in our product catalogue.",
  },
  {
    icon: FiSliders,
    title: "Choose your quantity",
    description:
      "Select your preferred weight or quantity and see the calculated price.",
  },
  {
    icon: FiCreditCard,
    title: "Complete checkout",
    description:
      "Review your shopping cart and choose your preferred order options.",
  },
  {
    icon: FiTruck,
    title: "Delivery or pickup",
    description:
      "Choose how you would like to receive your order in our simulated checkout.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeading
        title="About Us"
        description="Fresh produce. Flexible shopping. Everyday convenience."
      />

      {/* Company Story */}
      <section className="section-spacing">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
                Our Story
              </p>

              <h2 className="font-heading text-3xl font-bold leading-tight text-primary-dark md:text-4xl">
                Freshness for everyday living.
              </h2>

              <div className="mt-5 space-y-4 leading-relaxed text-muted">
                <p>
                  Freshmart was created to make shopping for fruits,
                  vegetables and fresh herbs simpler and more
                  convenient.
                </p>

                <p>
                  Our online marketplace brings together a familiar
                  selection of fresh produce and gives customers the
                  freedom to choose exactly how much they need.
                </p>

                <p>
                  From a quarter kilogram of tomatoes to a whole
                  pineapple or a bunch of fresh mint, we make every
                  shopping decision clear and straightforward.
                </p>

                <p>
                  Our goal is to provide an enjoyable shopping
                  experience with transparent pricing and flexible
                  purchase options.
                </p>
              </div>

              <Link
                href="/shop"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Explore our produce
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mint">
              <Media
                src="/images/banners/market-story"
                alt="A selection of fresh fruits and vegetables at a produce market"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Mission and Vision */}
      <section
        aria-label="Our mission and vision"
        className="section-spacing bg-white"
      >
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-border bg-mint p-7 md:p-10">
              <div className="mb-5 grid size-14 place-items-center rounded-xl bg-white text-primary">
                <FiTarget size={28} aria-hidden="true" />
              </div>

              <h2 className="font-heading text-2xl font-bold text-primary-dark">
                Our Mission
              </h2>

              <p className="mt-3 leading-relaxed text-muted">
                To make fresh produce shopping convenient,
                accessible and flexible through a simple digital
                shopping experience that puts customer needs first.
              </p>
            </article>

            <article className="rounded-2xl border border-border bg-cream p-7 md:p-10">
              <div className="mb-5 grid size-14 place-items-center rounded-xl bg-white text-primary">
                <FiEye size={28} aria-hidden="true" />
              </div>

              <h2 className="font-heading text-2xl font-bold text-primary-dark">
                Our Vision
              </h2>

              <p className="mt-3 leading-relaxed text-muted">
                A simpler way for every household to discover and
                shop for everyday fresh ingredients with confidence,
                flexibility and convenience.
              </p>
            </article>
          </div>
        </Container>
      </section>

      {/* Company Values */}
      <section className="section-spacing">
        <Container>
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <h2 className="section-title">What We Believe In</h2>

            <p className="section-description mt-3">
              The values behind a better fresh produce shopping
              experience.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="rounded-xl border border-border bg-white p-6"
                >
                  <div className="mb-5 grid size-12 place-items-center rounded-xl bg-mint text-primary">
                    <Icon size={24} aria-hidden="true" />
                  </div>

                  <h3 className="font-heading text-lg font-bold">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="section-spacing bg-white">
        <Container>
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <h2 className="section-title">How Freshmart Works</h2>

            <p className="section-description mt-3">
              Shop for fresh produce in four simple steps.
            </p>
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <li
                  key={step.title}
                  className="relative rounded-xl border border-border p-6"
                >
                  <span className="absolute right-5 top-5 grid size-8 place-items-center rounded-full bg-accent text-sm font-bold">
                    {index + 1}
                  </span>

                  <div className="mb-5 grid size-12 place-items-center rounded-xl bg-mint text-primary">
                    <Icon size={24} aria-hidden="true" />
                  </div>

                  <h3 className="font-heading text-lg font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* Shop CTA */}
      <section className="section-spacing">
        <Container>
          <div className="rounded-2xl bg-primary-dark px-6 py-12 text-center text-white md:px-12 md:py-16">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Ready to fill your basket?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/80">
              Discover fresh fruits, vegetables and herbs and
              choose the quantities that work best for you.
            </p>

            <Link
              href="/shop"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-7 py-3 font-semibold text-foreground transition-colors hover:bg-yellow-400"
            >
              Start Shopping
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