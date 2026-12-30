"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";

import Button from "@/components/ui/Button";

import { products } from "@/data/products";
import { formatPrice } from "@/lib/pricing";
import { matchesProductSearch } from "@/lib/catalogue";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const router = useRouter();

  const search = query.trim();

  const matches = search
    ? products
        .filter((product) =>
          matchesProductSearch(product, search)
        )
        .slice(0, 5)
    : [];

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!search) return;

    setShowResults(false);

    router.push(
      `/shop?q=${encodeURIComponent(search)}`
    );
  }

  return (
    <div
      className="relative w-full"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setShowResults(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setShowResults(false);
        }
      }}
    >
      {/* Search form */}
      <form
        role="search"
        data-field-group
        onSubmit={handleSearch}
        className="flex items-center gap-2 rounded-lg border border-border bg-background p-1"
      >
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search produce..."
          value={query}
          maxLength={100}
          onFocus={() => setShowResults(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setShowResults(true);
          }}
          className="min-h-11 min-w-0 flex-1 rounded-md border-0 bg-transparent px-3 text-sm placeholder:text-muted"
        />

        <Button type="submit">
          Search
        </Button>
      </form>

      {/* Search results */}
      {showResults && search && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 rounded-xl border border-border bg-white p-2 shadow-lg">
          {matches.length > 0 ? (
            <>
              {matches.map((product) => (
                <Link
                  key={product.slug}
                  href={`/shop/${product.slug}`}
                  onClick={() => setShowResults(false)}
                  className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 hover:bg-mint"
                >
                  <div className="flex items-center gap-2">
                    <FiSearch className="shrink-0 text-muted" />

                    <span className="text-sm font-medium">
                      {product.name}
                    </span>
                  </div>

                  <span className="shrink-0 text-xs font-semibold text-primary">
                    {formatPrice(product.priceCents)}
                    /{product.unit}
                  </span>
                </Link>
              ))}

              <Link
                href={`/shop?q=${encodeURIComponent(search)}`}
                onClick={() => setShowResults(false)}
                className="block border-t border-border p-3 text-center text-sm font-semibold text-primary"
              >
                View all results
              </Link>
            </>
          ) : (
            <p className="p-3 text-sm text-muted">
              No products found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}