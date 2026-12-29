import {
  FiSearch,
  FiSliders,
  FiShoppingBag,
} from "react-icons/fi";

import Container from "@/components/layout/Container";

const steps = [
  {
    icon: FiSearch,
    title: "Choose your produce",
    description:
      "Browse fresh fruits, vegetables and herbs.",
  },
  {
    icon: FiSliders,
    title: "Set your weight or quantity",
    description:
      "Buy just the amount you need.",
  },
  {
    icon: FiShoppingBag,
    title: "Checkout for delivery or pickup",
    description:
      "Review your basket and place a demo order.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-spacing bg-white">

      <Container>

        <div className="mb-10 space-y-3 text-center">

          <h2 className="section-title">
            Fresh shopping, made simple.
          </h2>

          <p className="section-description">
            Three simple steps to fill your basket.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {steps.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="flex flex-col items-center gap-4 px-5 text-center"
            >

              <span className="grid size-16 place-items-center rounded-full bg-mint text-primary">
                <Icon size={28} />
              </span>

              <h3 className="font-heading text-lg font-bold">
                {title}
              </h3>

              <p className="text-sm leading-relaxed text-muted">
                {description}
              </p>

            </article>
          ))}

        </div>

      </Container>

    </section>
  );
}