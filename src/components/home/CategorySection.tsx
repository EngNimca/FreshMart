import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Media from "@/components/ui/Media";

import { categories } from "@/data/categories";
import { products } from "@/data/products";

export default function CategorySection() {
  return (
    <section id="categories" className="section-spacing scroll-mt-32">

      <Container>

        <SectionHeading
          title="Shop by category"
          description="Find your everyday favorites."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {categories.map((category) => {
            const count = products.filter(
              (product) => product.category === category.id
            ).length;

            return (
              <Link
                key={category.id}
                href={`/shop?category=${category.id}`}
                className="group overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-16/10 overflow-hidden">

                  <Media
                    src={`/images/categories/${category.id}`}
                    alt={category.name}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  />

                </div>

                <div className="flex items-center justify-between gap-4 p-5">

                  <div className="space-y-1">

                    <h3 className="font-heading text-lg font-bold">
                      {category.name}
                    </h3>

                    <p className="text-sm text-muted">
                      {category.description}
                    </p>

                    <span className="text-xs font-medium text-primary">
                      {count} products
                    </span>

                  </div>

                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mint text-primary group-hover:bg-primary group-hover:text-white">
                    <FiArrowRight size={20} />
                  </span>

                </div>

              </Link>
            );
          })}

        </div>

      </Container>

    </section>
  );
}