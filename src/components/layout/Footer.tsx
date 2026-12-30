import Link from "next/link";

import Container from "@/components/layout/Container";

const shopLinks = [
  { label: "All Products", href: "/shop" },
  { label: "Fruits", href: "/shop?category=fruits" },
  { label: "Vegetables", href: "/shop?category=vegetables" },
  {
    label: "Herbs & Greens",
    href: "/shop?category=herbs-greens",
  },
  {
    label: "Special Offers",
    href: "/shop?offers=true",
  },
];

const helpLinks = [
  { label: "Shopping Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "FAQs", href: "/faq" },
  {
    label: "Delivery & Pickup",
    href: "/faq#delivery",
  },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  {
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-primary-dark text-white">

      <Container className="section-spacing">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Information */}
          <div className="space-y-4">

            {/* Logo */}
            <Link
              href="/"
              aria-label="Freshmart homepage"
              className="inline-block font-heading text-2xl font-bold tracking-tight text-white"
            >
              Freshmart
              <span
                aria-hidden="true"
                className="ml-1 inline-block size-2 rounded-full bg-accent align-baseline"
              />
            </Link>

            <p className="font-medium">
              Fresh from farm to home.
            </p>

            <p className="text-sm leading-relaxed text-white/75">
              Shop your favorite fruits, vegetables and herbs.
              Choose the amount you need and enjoy a simple
              shopping experience.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h2 className="mb-4 font-semibold">
              Shop
            </h2>

            <ul className="space-y-3 text-sm text-white/75">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h2 className="mb-4 font-semibold">
              Help
            </h2>

            <ul className="space-y-3 text-sm text-white/75">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Information */}
          <div className="space-y-3 text-sm text-white/75">
            <h2 className="mb-4 font-semibold text-white">
              Company
            </h2>

            <Link
              href="/about"
              className="block transition-colors hover:text-accent"
            >
              About Us
            </Link>

            <p>Mogadishu, Somalia</p>

            <p className="break-all">
              hello@freshproduce.example
            </p>

            <p>Saturday&ndash;Thursday: 8 AM &ndash; 6 PM</p>

            <p>Friday: 2 PM &ndash; 6 PM</p>
          </div>

        </div>
      </Container>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <Container className="grid items-center gap-4 py-5 text-center text-xs text-white/75 lg:grid-cols-[1fr_auto_1fr] lg:text-left">

          {/* Copyright */}
          <p>
            &copy; 2026 Freshmart. All rights reserved.
          </p>

          {/* Legal Navigation */}
          <nav
            aria-label="Legal information"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-medium text-white/90 transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Demonstration Notice */}
          <p className="lg:text-right">
            Demo storefront &mdash; no real orders or payments.
          </p>

        </Container>
      </div>

    </footer>
  );
}