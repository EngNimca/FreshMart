import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import Container from "@/components/layout/Container";

interface PageHeadingProps {
  title: string;
  description?: string;
}

export default function PageHeading({
  title,
  description,
}: PageHeadingProps) {
  return (
    <section className="bg-mint py-8 text-center md:py-12">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center justify-center gap-2 text-sm text-muted"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>

          <FiChevronRight aria-hidden="true" />

          <span aria-current="page">{title}</span>
        </nav>

        <h1 className="font-heading text-3xl font-bold text-primary-dark md:text-4xl">
          {title}
        </h1>

        {description && (
          <p className="mt-3 text-sm text-muted md:text-base">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}