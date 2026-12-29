import type { Metadata } from "next";
import Link from "next/link";

import {
  FiMapPin,
  FiMail,
  FiClock,
  FiArrowRight,
  FiHelpCircle,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import PageHeading from "@/components/layout/PageHeading";
import ContactForm from "@/components/support/ContactForm";
import TrustStrip from "@/components/layout/TrustStrip";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get help with Freshmart products, shopping, delivery, pickup and your demonstration orders.",
};

const supportLinks = [
  {
    icon: FiShoppingBag,
    title: "Products & Quantities",
    description: "Learn about weight and unit-based shopping.",
    href: "/faq#products",
  },
  {
    icon: FiTruck,
    title: "Delivery & Pickup",
    description: "Learn about our order collection options.",
    href: "/faq#delivery",
  },
  {
    icon: FiHelpCircle,
    title: "Frequently Asked Questions",
    description: "Find answers to common shopping questions.",
    href: "/faq",
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHeading
        title="Contact Us"
        description="Have a question? We are here to help with your shopping experience."
      />

      <section className="section-spacing">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">

            {/* Contact Form */}
            <ContactForm />

            {/* Contact Information */}
            <aside className="space-y-5">
              <div className="rounded-xl bg-primary-dark p-7 text-white md:p-8">
                <h2 className="font-heading text-2xl font-bold">
                  Get in touch
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Find information about our demonstration
                  marketplace and customer support.
                </p>

                <div className="mt-7 space-y-7">

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-white/10 text-accent">
                      <FiMapPin size={22} aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Our Location
                      </h3>

                      <p className="mt-1 text-sm text-white/80">
                        Mogadishu, Somalia
                      </p>

                      <p className="mt-1 text-xs text-white/70">
                        Example business location
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-white/10 text-accent">
                      <FiMail size={22} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-semibold">
                        Email Support
                      </h3>

                      <p className="mt-1 break-all text-sm text-white/80">
                        hello@freshmart.example
                      </p>

                      <p className="mt-1 text-xs text-white/70">
                        Demonstration email address
                      </p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-4">
                    <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-white/10 text-accent">
                      <FiClock size={22} aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Business Hours
                      </h3>

                      <div className="mt-2 space-y-3 text-sm text-white/80">
                        <p>
                          Saturday – Thursday
                          <span className="block">
                            8:00 AM – 6:00 PM
                          </span>
                        </p>

                        <p>
                          Friday
                          <span className="block">
                            2:00 PM – 6:00 PM
                          </span>
                        </p>
                      </div>

                      <p className="mt-2 text-xs text-white/70">
                        Example hours, East Africa Time
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Support */}
              <div className="rounded-xl border border-border bg-cream p-6">
                <FiHelpCircle
                  size={28}
                  className="mb-3 text-primary"
                  aria-hidden="true"
                />

                <h2 className="font-heading text-xl font-bold text-primary-dark">
                  Need a quick answer?
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Visit our FAQ page to find answers about products,
                  quantities, payments and delivery.
                </p>

                <Link
                  href="/faq"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
                >
                  Visit FAQ
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Support Categories */}
      <section className="section-spacing bg-white">
        <Container>
          <div className="mb-8 text-center">
            <h2 className="section-title">
              How Can We Help?
            </h2>

            <p className="section-description mt-3">
              Find information about your shopping experience.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {supportLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-xl border border-border bg-white p-6 transition-colors hover:border-primary"
                >
                  <div className="mb-4 grid size-12 place-items-center rounded-lg bg-mint text-primary">
                    <Icon size={24} aria-hidden="true" />
                  </div>

                  <h3 className="font-heading text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Learn more
                    <FiArrowRight aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <TrustStrip />
    </main>
  );
}