import type {
  Product,
  ProductCategory,
  ProductUnit,
} from "@/types/product";

export type SortOption =
  | "featured"
  | "price-low"
  | "price-high"
  | "name";

export interface ShopFilterValues {
  category: ProductCategory | "all";
  units: ProductUnit[];
  maxPrice: number;
  offersOnly: boolean;
}

export const defaultFilters: ShopFilterValues = {
  category: "all",
  units: [],
  maxPrice: 500,
  offersOnly: false,
};

export function hasOffer(product: Product): boolean {
  return (
    product.originalPriceCents !== undefined &&
    product.originalPriceCents > product.priceCents
  );
}

export function matchesProductSearch(
  product: Product,
  query: string
): boolean {
  const terms = query.toLowerCase().trim().split(/\s+/);

  const words = product.name
    .toLowerCase()
    .split(/[\s-]+/);

  return terms.every((term) =>
    words.some((word) => word.startsWith(term))
  );
}

export function filterProducts(
  products: Product[],
  filters: ShopFilterValues,
  query = "",
  sort: SortOption = "featured"
): Product[] {
  const result = products.filter((product) => {

    const categoryMatches =
      filters.category === "all" ||
      product.category === filters.category;

    const unitMatches =
      filters.units.length === 0 ||
      filters.units.includes(product.unit);

    const priceMatches =
      product.priceCents <= filters.maxPrice;

    const offerMatches =
      !filters.offersOnly || hasOffer(product);

    const searchMatches =
      matchesProductSearch(product, query);

    return (
      categoryMatches &&
      unitMatches &&
      priceMatches &&
      offerMatches &&
      searchMatches
    );
  });

  switch (sort) {
    case "price-low":
      return result.sort(
        (a, b) => a.priceCents - b.priceCents
      );

    case "price-high":
      return result.sort(
        (a, b) => b.priceCents - a.priceCents
      );

    case "name":
      return result.sort(
        (a, b) => a.name.localeCompare(b.name)
      );

    default:
      return result;
  }
}