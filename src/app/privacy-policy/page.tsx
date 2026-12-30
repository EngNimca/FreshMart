import type { Metadata } from "next";
import Link from "next/link";

import {
  FiShield,
  FiArrowRight,
  FiInfo,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import PageHeading from "@/components/layout/PageHeading";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Freshmart handles demonstration customer information, shopping cart storage, wishlist preferences and simulated checkout.",
};

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "This Privacy Policy explains how information is handled when visitors use the Freshmart website.",
      "Freshmart is an academic e-commerce demonstration that allows customers to explore fresh produce, manage shopping carts and complete simulated purchases.",
      "The website is designed as a frontend-only application and does not currently operate a customer database or real payment processing system.",
    ],
  },
  {
    id: "information",
    title: "Information You Provide",
    paragraphs: [
      "When using Freshmart, visitors may enter information into the checkout, newsletter, search or contact interfaces.",
      "The checkout demonstration may request a name, email address, telephone number, delivery location, delivery instructions and demonstration payment details.",
      "Visitors may also enter an email address in the newsletter form or information into the contact form.",
      "Please use fictional information throughout the website. Real personal information, financial details and sensitive credentials are not necessary to complete the demonstration.",
    ],
  },
  {
    id: "information-use",
    title: "How Information Is Used",
    paragraphs: [
      "Information entered into Freshmart is used to support the website's demonstration functionality.",
      "This includes displaying search results, managing selected products, calculating shopping cart totals, validating forms and generating simulated order confirmations.",
      "The website's checkout process is intended to demonstrate an e-commerce customer journey rather than process actual purchases or arrange deliveries.",
    ],
  },
  {
    id: "browser-storage",
    title: "Local Browser Storage",
    paragraphs: [
      "Freshmart uses local browser storage to retain selected shopping information on the visitor's device.",
      "Stored information may include shopping cart items, selected quantities, wishlist products and simulated order summaries.",
      "Local storage allows these shopping features to remain available when the visitor refreshes or returns to the website.",
      "Information stored locally can be removed through browser settings by clearing the website's stored data.",
    ],
  },
  {
    id: "checkout-information",
    title: "Checkout and Order Information",
    paragraphs: [
      "During checkout, Freshmart uses the information entered by the visitor to create a simulated order confirmation.",
      "Customer contact and delivery details are intended to be held temporarily in application memory for displaying the confirmation rather than stored in a persistent customer database.",
      "Non-sensitive demonstration order information may be retained in local browser storage, including selected products, quantities, totals, order identifiers and payment or fulfilment options.",
      "Refreshing the page or closing the website may remove information that is held only temporarily in application memory.",
    ],
  },
  {
    id: "payment-information",
    title: "Payment Information",
    paragraphs: [
      "Freshmart provides demonstration interfaces for cash, mobile money and Mastercard payments.",
      "These interfaces do not process real financial transactions or send payment authorisation requests to payment providers.",
      "Visitors should not enter genuine card numbers, card security codes, mobile money PINs, banking passwords or other sensitive payment credentials.",
      "Only fictional or demonstration payment information should be used when testing checkout functionality.",
    ],
  },
  {
    id: "newsletter-contact",
    title: "Newsletter and Contact Forms",
    paragraphs: [
      "Freshmart includes demonstration newsletter and contact interfaces.",
      "The current newsletter form displays a simulated subscription confirmation and does not create a real mailing-list subscription.",
      "The contact interface is intended to demonstrate customer support functionality rather than operate a live support ticket or messaging service.",
      "Visitors should avoid entering confidential information into demonstration forms.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and Browser Technologies",
    paragraphs: [
      "The application's shopping cart, wishlist and demonstration order functionality use local browser storage.",
      "The current Freshmart application does not intentionally use advertising cookies or behavioural tracking for personalised marketing.",
      "The browser or hosting environment may use its own technical storage or collect standard technical information required to serve the website.",
      "Visitors can manage browser storage and cookie preferences through their browser settings.",
    ],
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    paragraphs: [
      "Freshmart does not currently integrate with live payment processors, mobile money providers or delivery management services for its simulated checkout.",
      "Names of payment methods displayed on the website are included to demonstrate available payment options.",
      "If Freshmart is hosted online, the hosting provider may process standard technical information, such as network requests, IP addresses and server logs.",
      "Any future integration with external services would require this Privacy Policy to be reviewed and updated.",
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention and Privacy Choices",
    paragraphs: [
      "Information saved in local browser storage may remain on the visitor's device until it is removed by the application or cleared through browser settings.",
      "Visitors can remove individual products from their shopping cart and wishlist using the available website controls.",
      "Clearing the website's browser storage can remove retained shopping preferences and demonstration order information.",
      "Visitors are encouraged to use fictional information and clear stored demonstration information when it is no longer needed.",
    ],
  },
  {
    id: "security",
    title: "Information Security",
    paragraphs: [
      "Freshmart is designed to avoid the need for genuine customer or payment information during demonstration purchases.",
      "The absence of a customer database or payment processing system does not guarantee complete privacy or security.",
      "Visitors should avoid entering sensitive information, particularly when using shared or public devices.",
      "A commercial version of Freshmart would require additional security measures, appropriate data handling procedures and a review of its privacy practices.",
    ],
  },
  {
    id: "changes",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "This Privacy Policy may be updated when Freshmart's functionality, storage methods or integrations change.",
      "The latest version of the policy will be made available on this page.",
    ],
  },
  {
    id: "contact",
    title: "Contact Information",
    paragraphs: [
      "Visitors with questions about the Freshmart demonstration and its information-handling practices may visit the Contact Us page.",
      "The business location and contact details displayed throughout Freshmart are illustrative project information.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main>

      <PageHeading
        title="Privacy Policy"
        description="Learn how Freshmart handles information and protects your demonstration shopping experience."
      />

      <section className="section-spacing">
        <Container>

          {/* Policy Information */}
          <div className="mb-8 flex items-start gap-4 rounded-xl border border-border bg-white p-5 sm:items-center">
            <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-mint text-primary">
              <FiShield
                size={24}
                aria-hidden="true"
              />
            </div>

            <div>
              <h2 className="font-heading font-bold">
                Freshmart Privacy Policy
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
                aria-label="Privacy policy contents"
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

            {/* Privacy Content */}
            <div className="min-w-0 rounded-xl border border-border bg-white p-6 sm:p-8 lg:p-10">

              {/* Privacy Notice */}
              <div className="mb-8 flex items-start gap-3 rounded-lg bg-mint p-4">
                <FiInfo
                  size={21}
                  className="mt-0.5 shrink-0 text-primary"
                  aria-hidden="true"
                />

                <p className="text-sm leading-relaxed text-primary-dark">
                  Your privacy matters. Freshmart is a
                  demonstration website, and real personal
                  or payment information is not required
                  to use its shopping features.
                </p>
              </div>

              {/* Privacy Policy Sections */}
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
                  Have questions about your privacy?
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Visit our contact page to learn more
                  about the Freshmart demonstration.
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
                For more information about using the
                website, read our{" "}
                <Link
                  href="/terms-and-conditions"
                  className="font-semibold text-primary hover:underline"
                >
                  Terms & Conditions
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