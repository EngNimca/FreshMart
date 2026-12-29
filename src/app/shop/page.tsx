import type { Metadata } from "next";

import PageHeading from "@/components/layout/PageHeading";
import ShopCatalogue from "@/components/shop/ShopCatalogue";
import TrustStrip from "@/components/layout/TrustStrip";
import Newsletter from "@/components/layout/Newsletter";

import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { getLocalImage } from "@/lib/images";

import {
  defaultFilters,
} from "@/lib/catalogue";

import type {
  ShopFilterValues,
} from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Shop Fresh Produce",
  description:
    "Browse fresh fruits, vegetables and herbs by kilogram, piece, pack or bunch.",
};

interface ShopPageProps {
  searchParams: Promise<
    Record<string, string | string[] | undefined>
  >;
}

export default async function ShopPage({
  searchParams,
}: ShopPageProps) {
  const params = await searchParams;

  const category = categories.find(
    (item) => item.id === params.category
  );

  const query =
    typeof params.q === "string"
      ? params.q.slice(0, 100)
      : "";

  const filters: ShopFilterValues = {
    ...defaultFilters,
    category: category?.id ?? "all",
    offersOnly: params.offers === "true",
  };

  const catalogue = products.map((product) => ({
    ...product,

    image:
      product.image ??
      getLocalImage(`/images/products/${product.slug}`),
  }));

  return (
    <main>

      <PageHeading
        title="Shop fresh produce"
        description="Find fresh fruits, vegetables and herbs for every meal."
      />

      <ShopCatalogue
        key={JSON.stringify([
          query,
          filters.category,
          filters.offersOnly,
        ])}
        products={catalogue}
        initialFilters={filters}
        initialQuery={query}
      />

      <TrustStrip />

      <Newsletter />

    </main>
  );
}