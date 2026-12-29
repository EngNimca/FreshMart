import {
  FiTruck,
  FiPackage,
} from "react-icons/fi";

import { LuLeaf } from "react-icons/lu";

import Container from "@/components/layout/Container";

const benefits = [
  {
    icon: LuLeaf,
    title: "Fresh choices",
    description:
      "Shop everyday fruits, vegetables and herbs.",
  },
  {
    icon: FiPackage,
    title: "Flexible quantities",
    description:
      "Choose by kilogram, piece, pack or bunch.",
  },
  {
    icon: FiTruck,
    title: "Delivery or pickup",
    description:
      "Select the option that suits your day.",
  },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-border bg-white py-8">

      <Container>

        <div className="grid gap-6 md:grid-cols-3">

          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex items-center gap-4"
            >

              <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-mint text-primary">
                <Icon size={25} />
              </span>

              <div className="space-y-1">

                <h2 className="text-sm font-bold">
                  {title}
                </h2>

                <p className="text-xs leading-relaxed text-muted">
                  {description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </Container>

    </section>
  );
}