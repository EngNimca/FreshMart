"use client";

import { useState } from "react";

import {
  FiFilter,
  FiSearch,
  FiShoppingBag,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import ProductGrid from "@/components/product/ProductGrid";
import ShopFilters from "@/components/shop/ShopFilters";
import Drawer from "@/components/ui/Drawer";
import Button from "@/components/ui/Button";

import { categories } from "@/data/categories";
import type { Product } from "@/types/product";

import {
  defaultFilters,
  filterProducts,
  hasOffer,
} from "@/lib/catalogue";

import type {
  ShopFilterValues,
  SortOption,
} from "@/lib/catalogue";

interface ShopCatalogueProps {
  products: Product[];
  initialFilters: ShopFilterValues;
  initialQuery: string;
}

export default function ShopCatalogue({
  products,
  initialFilters,
  initialQuery,
}: ShopCatalogueProps) {
  const [filters, setFilters] = useState(initialFilters);

  const [query, setQuery] = useState(initialQuery);

  const [sort, setSort] = useState<SortOption>("featured");

  const [visibleCount, setVisibleCount] = useState(12);

  const [filterOpen, setFilterOpen] = useState(false);

  const filteredProducts = filterProducts(
    products,
    filters,
    query,
    sort
  );

  const visibleProducts = filteredProducts.slice(
    0,
    visibleCount
  );

  const collections = [
    {
      id: "all" as const,
      name: "All Products",
      count: products.length,
    },

    ...categories.map((category) => ({
      id: category.id,
      name: category.name,
      count: products.filter(
        (product) => product.category === category.id
      ).length,
    })),

    {
      id: "offers" as const,
      name: "Offers",
      count: products.filter(hasOffer).length,
    },
  ];

  function handleFilterChange(values: ShopFilterValues) {
    setFilters(values);
    setVisibleCount(12);
  }

  function clearFilters() {
    setFilters(defaultFilters);
    setQuery("");
    setSort("featured");
    setVisibleCount(12);
  }

  return (
    <section className="section-spacing">
      <Container>

        {/* Collection Tabs */}
        <div className="mb-8 flex flex-wrap gap-3">
          {collections.map((collection) => {
            const active =
              collection.id === "offers"
                ? filters.offersOnly
                : !filters.offersOnly &&
                  filters.category === collection.id;

            return (
              <button
                key={collection.id}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  handleFilterChange({
                    ...filters,
                    category:
                      collection.id === "offers"
                        ? "all"
                        : collection.id,
                    offersOnly: collection.id === "offers",
                  })
                }
                className={`rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white hover:bg-mint"
                }`}
              >
                {collection.name} ({collection.count})
              </button>
            );
          })}
        </div>

        {/* Shop Layout */}
        <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">

          {/* Sticky Desktop Sidebar */}
          <aside
            aria-label="Product filters"
            className="hidden rounded-xl border border-border bg-white p-5 lg:sticky lg:top-28 lg:block lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto"
          >
            <ShopFilters
              filters={filters}
              onChange={handleFilterChange}
              onClear={clearFilters}
            />
          </aside>

          {/* Product Catalogue */}
          <div className="min-w-0 space-y-6">

            {/* Toolbar */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p
                  aria-live="polite"
                  className="text-sm font-medium text-muted"
                >
                  {filteredProducts.length} products found
                </p>

                <div className="flex flex-wrap items-center gap-3">

                  {/* Mobile Filters Button */}
                  <button
                    type="button"
                    onClick={() => setFilterOpen(true)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-white px-4 text-sm font-medium lg:hidden"
                  >
                    <FiFilter size={18} aria-hidden="true" />
                    Filters
                  </button>

                  {/* Sorting */}
                  <select
                    aria-label="Sort products"
                    value={sort}
                    onChange={(event) => {
                      setSort(event.target.value as SortOption);
                      setVisibleCount(12);
                    }}
                    className="min-h-11 rounded-lg border border-border bg-white px-3 text-sm"
                  >
                    <option value="featured">
                      Featured
                    </option>

                    <option value="price-low">
                      Price: Low to High
                    </option>

                    <option value="price-high">
                      Price: High to Low
                    </option>

                    <option value="name">
                      Name: A–Z
                    </option>
                  </select>
                </div>
              </div>

              {/* Catalogue Search */}
              <div className="flex items-center gap-3 rounded-lg border border-border bg-white px-4">
                <FiSearch
                  className="shrink-0 text-muted"
                  aria-hidden="true"
                />

                <input
                  type="search"
                  aria-label="Search catalogue"
                  placeholder="Search products..."
                  maxLength={100}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setVisibleCount(12);
                  }}
                  className="min-h-12 min-w-0 flex-1 bg-transparent text-sm"
                />
              </div>
            </div>

            {/* Product Results */}
            {filteredProducts.length > 0 ? (
              <>
                <ProductGrid
                  products={visibleProducts}
                  className="grid grid-cols-1 gap-4 min-[375px]:grid-cols-2 xl:grid-cols-3"
                />

                {/* Pagination */}
                <div className="flex flex-col items-center gap-3 py-4">
                  <p className="text-sm text-muted">
                    Showing {visibleProducts.length} of{" "}
                    {filteredProducts.length} products
                  </p>

                  {visibleCount < filteredProducts.length && (
                    <Button
                      variant="outline"
                      onClick={() =>
                        setVisibleCount((current) => current + 12)
                      }
                    >
                      Load more products
                    </Button>
                  )}
                </div>
              </>
            ) : (

              /* Empty Results */
              <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-white px-6 py-16 text-center">
                <FiShoppingBag
                  size={48}
                  className="text-primary"
                  aria-hidden="true"
                />

                <h2 className="font-heading text-xl font-bold">
                  No products found
                </h2>

                <p className="text-sm text-muted">
                  Try another search or clear your filters.
                </p>

                <Button onClick={clearFilters}>
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Mobile Filter Drawer */}
      <Drawer
        title="Product filters"
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        side="left"
      >
        <ShopFilters
          filters={filters}
          onChange={handleFilterChange}
          onClear={clearFilters}
        />

        <Button
          className="mt-8 w-full"
          onClick={() => setFilterOpen(false)}
        >
          Show {filteredProducts.length} products
        </Button>
      </Drawer>
    </section>
  );
}