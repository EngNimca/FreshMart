import Link from "next/link";
import { LuLeaf } from "react-icons/lu";

import Container from "@/components/layout/Container";

const shopLinks = [
  { label: "All Products", href: "/shop" },
  { label: "Fruits", href: "/shop?category=fruits" },
  { label: "Vegetables", href: "/shop?category=vegetables" },
  { label: "Herbs & Greens", href: "/shop?category=herbs-greens" },
  { label: "Special Offers", href: "/shop?offers=true" },
];

const helpLinks = [
  { label: "Shopping Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "FAQs", href: "/faq" },
  { label: "Delivery & Pickup", href: "/faq#delivery" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-primary-dark text-white">
      <Container className="section-spacing">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          <div className="space-y-4">
            <Link
              href="/"
              className="flex items-center gap-2 font-heading text-2xl font-bold"
            >
              <LuLeaf size={28} className="text-accent" />
              Freshmart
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

          <div>
            <h2 className="mb-4 font-semibold">Shop</h2>

            <ul className="space-y-3 text-sm text-white/75">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-semibold">Help</h2>

            <ul className="space-y-3 text-sm text-white/75">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm text-white/75">
            <h2 className="mb-4 font-semibold text-white">
              Company
            </h2>

            <Link href="/about" className="block hover:text-accent">
              About Us
            </Link>

            <p>Mogadishu, Somalia</p>

            <p className="break-all">
              hello@freshproduce.example
            </p>

            <p>Saturday–Thursday: 8 AM – 6 PM</p>
            <p>Friday: 2 PM – 6 PM</p>
          </div>

        </div>
      </Container>

      <div className="border-t border-white/20">
        <Container className="flex flex-col items-center justify-between gap-2 py-4 text-xs text-white/75 md:flex-row">
          <p>© 2026 Freshmart. All rights reserved.</p>
          <p>Demo storefront — no real orders or payments.</p>
        </Container>
      </div>
    </footer>
  );
}