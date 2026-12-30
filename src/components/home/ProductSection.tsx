import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/product/ProductGrid";

import type { Product } from "@/types/product";

interface ProductSectionProps {
  title: string;
  description: string;
  products: Product[];
  href?: string;
  linkLabel?: string;
  carousel?: boolean;
}

export default function ProductSection({
  title,
  description,
  products,
  href = "/shop",
  linkLabel = "View all products",
  carousel = false,
}: ProductSectionProps) {
  return (
    <section className="section-spacing">
      <Container>
        <SectionHeading
          title={title}
          description={description}
          action={
            <Link
              href={href}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              {linkLabel}
              <FiArrowRight size={18} />
            </Link>
          }
        />

        <ProductGrid
          products={products}
          carousel={carousel}
        />
      </Container>
    </section>
  );
}