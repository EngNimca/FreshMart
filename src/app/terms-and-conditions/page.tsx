import type { Metadata } from "next";
import Link from "next/link";

import {
  FiFileText,
  FiArrowRight,
  FiInfo,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import PageHeading from "@/components/layout/PageHeading";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions for using Freshmart, including product pricing, shopping, checkout, delivery and simulated payments.",
};

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "Welcome to Freshmart, an online fresh produce marketplace demonstration designed to make shopping for fruits, vegetables and herbs simple and convenient.",
      "These Terms and Conditions explain how the Freshmart website operates and the conditions for using its features.",
      "Freshmart is currently an academic demonstration project. All purchases, payments, deliveries and order confirmations are simulated.",
    ],
  },
  {
    id: "website-use",
    title: "Use of the Website",
    paragraphs: [
      "Visitors may browse products, search the catalogue, save products to their wishlist, manage shopping carts and complete the simulated checkout process.",
      "Users should use the website responsibly and avoid attempting to disrupt its functionality, manipulate its code or interfere with other users' experience.",
      "Please use fictional or demonstration information when completing forms or simulated purchases.",
    ],
  },
  {
    id: "products",
    title: "Product Information and Availability",
    paragraphs: [
      "Freshmart displays a selection of fruits, vegetables and herbs with product names, descriptions, images, measurement units and prices.",
      "Product images are provided for illustrative purposes. Product listings and availability represent demonstration catalogue data rather than real inventory.",
      "Product information and selections may be updated as the website is developed.",
    ],
  },
  {
    id: "pricing",
    title: "Pricing and Measurement Units",
    paragraphs: [
      "All displayed prices are expressed in United States dollars (USD).",
      "Products may be sold by kilogram, piece, pack or bunch. The applicable measurement unit is displayed alongside each product's price.",
      "For products sold by weight, the item total is calculated by multiplying the selected weight by the price per kilogram. Products sold by piece, pack or bunch use whole-number quantities.",
      "Special offers display demonstration discounted prices. The current product price is used when calculating shopping cart and checkout totals.",
    ],
  },
  {
    id: "shopping-cart",
    title: "Shopping Cart and Checkout",
    paragraphs: [
      "Customers can add products to their shopping cart, change selected weights or quantities and remove unwanted items.",
      "Shopping cart totals are automatically recalculated whenever quantities or selected products change.",
      "Customers should review their selected items, quantities, delivery options and final total before completing the simulated checkout.",
      "Shopping cart information may be retained in the browser's local storage for convenience.",
    ],
  },
  {
    id: "payment-methods",
    title: "Payment Methods",
    paragraphs: [
      "Freshmart demonstrates three payment methods: cash, mobile money and Mastercard.",
      "The mobile money demonstration includes EVC Plus, ZAAD and SAHAL.",
      "All payment methods are simulated. Freshmart does not connect to a banking system, mobile money provider or payment processing service to collect real payments.",
      "Users must not provide real payment credentials, card security codes, mobile money PINs or other sensitive financial information during the demonstration.",
    ],
  },
  {
    id: "delivery",
    title: "Delivery and Store Pickup",
    paragraphs: [
      "The checkout process allows customers to select standard delivery or store pickup.",
      "Standard delivery has a demonstration fee of $2.00, with free standard delivery on orders of $25.00 or more.",
      "Store pickup is displayed as a free fulfilment option.",
      "Delivery locations, addresses, operating hours and fulfilment options are provided for demonstration purposes. No actual deliveries or collections are arranged.",
    ],
  },
  {
    id: "orders",
    title: "Order Confirmation and Cancellation",
    paragraphs: [
      "After completing the simulated checkout, customers receive an order confirmation containing their selected products, quantities, totals, payment method and fulfilment details.",
      "An order confirmation represents the successful completion of the demonstration process. It does not create a real purchase, payment obligation or delivery arrangement.",
      "Customers may modify or remove products before completing checkout. Because no real transactions take place, no actual cancellation or refund process is required.",
    ],
  },
  {
    id: "demonstration",
    title: "Demonstration Website Limitations",
    paragraphs: [
      "Freshmart is a frontend-only academic project created to demonstrate the essential features of an e-commerce website.",
      "The project does not operate a real produce inventory, payment gateway, customer database or delivery management service.",
      "Website functionality and displayed business information are intended for educational and demonstration purposes.",
      "A commercial version of Freshmart would require additional operational systems, security controls and appropriate business policies.",
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    paragraphs: [
      "These Terms and Conditions may be updated when website functionality, demonstration features or project requirements change.",
      "The latest version of these terms will be displayed on this page.",
    ],
  },
  {
    id: "contact",
    title: "Contact Information",
    paragraphs: [
      "For questions about the Freshmart demonstration, visit the Contact Us page.",
      "Freshmart displays Mogadishu, Somalia as its demonstration business location. The contact details and business information shown on the website are illustrative and do not represent a confirmed operating retail business.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main>

      <PageHeading
        title="Terms & Conditions"
        description="Understand the conditions for using Freshmart and its shopping features."
      />

      <section className="section-spacing">
        <Container>

          {/* Policy Information */}
          <div className="mb-8 flex items-start gap-4 rounded-xl border border-border bg-white p-5 sm:items-center">
            <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-mint text-primary">
              <FiFileText
                size={24}
                aria-hidden="true"
              />
            </div>

            <div>
              <h2 className="font-heading font-bold">
                Freshmart Terms & Conditions
              </h2>

              <p className="mt-1 text-sm text-muted">
                Last updated: December 30, 2026
              </p>
            </div>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">

            {/* Table of Contents */}
            <aside className="lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
              <nav
                aria-label="Terms and conditions contents"
                className="rounded-xl border border-border bg-white p-5"
              >
                <h2 className="mb-4 font-heading text-lg font-bold">
                  Table of Contents
                </h2>

                <ol className="space-y-1">
                  {sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-start gap-2 rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-mint hover:text-primary"
                      >
                        <span className="shrink-0">
                          {index + 1}.
                        </span>

                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            {/* Terms Content */}
            <div className="min-w-0 rounded-xl border border-border bg-white p-6 sm:p-8 lg:p-10">

              {/* Demonstration Notice */}
              <div className="mb-8 flex items-start gap-3 rounded-lg bg-mint p-4">
                <FiInfo
                  size={21}
                  className="mt-0.5 shrink-0 text-primary"
                  aria-hidden="true"
                />

                <p className="text-sm leading-relaxed text-primary-dark">
                  Freshmart is an academic e-commerce
                  demonstration. No real purchases, payments
                  or deliveries take place through this website.
                </p>
              </div>

              {/* Terms Sections */}
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="scroll-mt-32 border-b border-border py-7 first:pt-0 last:border-b-0"
                >
                  <h2
                    id={`${section.id}-heading`}
                    className="mb-4 font-heading text-xl font-bold text-primary-dark sm:text-2xl"
                  >
                    {index + 1}. {section.title}
                  </h2>

                  <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                    {section.paragraphs.map(
                      (paragraph, paragraphIndex) => (
                        <p key={paragraphIndex}>
                          {paragraph}
                        </p>
                      )
                    )}
                  </div>
                </section>
              ))}

              {/* Contact Support */}
              <div className="mt-6 rounded-xl bg-background p-6">
                <h2 className="font-heading text-lg font-bold">
                  Have questions about these terms?
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Visit our contact page for more
                  information about Freshmart.
                </p>

                <Link
                  href="/contact"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  Contact Us
                  <FiArrowRight
                    size={18}
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <p className="mt-6 text-sm text-muted">
                To learn more about how information is
                handled, read our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-primary hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>

    </main>
  );
}