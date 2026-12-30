import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

import Link from "next/link";
import { notFound } from "next/navigation";
import { FiChevronRight } from "react-icons/fi";

import Container from "@/components/layout/Container";
import ProductInfo from "@/components/product/ProductInfo";
import ProductSection from "@/components/home/ProductSection";
import Media from "@/components/ui/Media";
import TrustStrip from "@/components/layout/TrustStrip";

import { products, getProduct } from "@/data/products";
import { categories } from "@/data/categories";
import { getLocalImage } from "@/lib/images";
import { formatPrice } from "@/lib/pricing";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  const product = getProduct(slug);

  if (!product) {
    return {
      title: "Product not found",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const path = `/shop/${product.slug}`;

  const image =
    product.image ??
    getLocalImage(
      `/images/products/${product.slug}`
    );

  const canonical = siteConfig.url
    ? new URL(path, siteConfig.url).toString()
    : undefined;

  const socialImage =
    image && siteConfig.url
      ? new URL(image, siteConfig.url).toString()
      : undefined;

  const title = product.name;
  const description = product.description;

  return {
    title,
    description,

    alternates: canonical
      ? {
          canonical,
        }
      : undefined,

    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title,
      description,
      url: canonical,

      ...(socialImage
        ? {
            images: [
              {
                url: socialImage,
                alt: product.name,
              },
            ],
          }
        : {}),
    },

    twitter: {
      card: socialImage
        ? "summary_large_image"
        : "summary",

      title,
      description,

      ...(socialImage
        ? {
            images: [socialImage],
          }
        : {}),
    },
  };
}
export default async function ProductDetailsPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const category = categories.find(
    (item) => item.id === product.category
  );

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.slug !== product.slug
    )
    .slice(0, 4)
    .map((item) => ({
      ...item,

      image:
        item.image ??
        getLocalImage(`/images/products/${item.slug}`),
    }));

  return (
    <main>

      <section className="section-spacing">

        <Container>

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted"
          >

            <Link href="/" className="hover:text-primary">
              Home
            </Link>

            <FiChevronRight aria-hidden="true" />

            <Link
              href="/shop"
              className="hover:text-primary"
            >
              Shop
            </Link>

            <FiChevronRight aria-hidden="true" />

            <Link
              href={`/shop?category=${product.category}`}
              className="hover:text-primary"
            >
              {category?.name}
            </Link>

            <FiChevronRight aria-hidden="true" />

            <span
              aria-current="page"
              className="font-medium text-foreground"
            >
              {product.name}
            </span>

          </nav>

          {/* Product Main Section */}
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">

            {/* Product Gallery */}
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-white">

              <Media
                src={`/images/products/${product.slug}`}
                alt={product.name}
                sizes="(max-width: 1023px) 100vw, 50vw"
                eager
              />

            </div>

            {/* Product Info */}
            <ProductInfo
              key={product.slug}
              product={product}
            />

          </div>

          {/* Description and Details */}
          <div className="mt-10 space-y-6 rounded-xl border border-border bg-white p-6 md:p-8">

            <h2 className="section-title">
              Description and details
            </h2>

            <p className="leading-relaxed text-muted">
              {product.description}
            </p>

            <dl className="divide-y divide-border text-sm">

              <div className="flex justify-between gap-4 py-4">

                <dt className="font-medium">
                  Category
                </dt>

                <dd className="text-muted">
                  {category?.name}
                </dd>

              </div>

              <div className="flex justify-between gap-4 py-4">

                <dt className="font-medium">
                  Selling unit
                </dt>

                <dd className="text-muted">
                  {product.unit}
                </dd>

              </div>

              <div className="flex justify-between gap-4 py-4">

                <dt className="font-medium">
                  Unit price
                </dt>

                <dd className="text-muted">
                  {formatPrice(product.priceCents)}
                </dd>

              </div>

              {product.packSize && (
                <div className="flex justify-between gap-4 py-4">

                  <dt className="font-medium">
                    Pack size
                  </dt>

                  <dd className="text-muted">
                    {product.packSize}
                  </dd>

                </div>
              )}

            </dl>

            <p className="text-sm text-muted">
              Wash produce before eating. Store in a cool
              place or refrigerate as appropriate.
            </p>

          </div>

        </Container>

      </section>

      {/* Related Products */}
      <ProductSection
        title="You may also like"
        description="Discover more fresh produce."
        products={relatedProducts}
        href={`/shop?category=${product.category}`}
        linkLabel="View category"
      />

      <TrustStrip />

    </main>
  );
}