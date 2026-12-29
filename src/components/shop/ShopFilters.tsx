"use client";

import { useId } from "react";

import { categories } from "@/data/categories";

import type { ProductUnit } from "@/types/product";
import type { ShopFilterValues } from "@/lib/catalogue";

import { formatPrice } from "@/lib/pricing";

interface ShopFiltersProps {
  filters: ShopFilterValues;
  onChange: (filters: ShopFilterValues) => void;
  onClear: () => void;
}

const units: { value: ProductUnit; label: string }[] = [
  { value: "kg", label: "Kilogram (kg)" },
  { value: "piece", label: "Piece" },
  { value: "pack", label: "Pack" },
  { value: "bunch", label: "Bunch" },
];

export default function ShopFilters({
  filters,
  onChange,
  onClear,
}: ShopFiltersProps) {
  const categoryGroup = useId();

  function toggleUnit(unit: ProductUnit) {
    onChange({
      ...filters,
      units: filters.units.includes(unit)
        ? filters.units.filter((item) => item !== unit)
        : [...filters.units, unit],
    });
  }

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between gap-2">

        <h2 className="font-heading text-lg font-bold">
          Filters
        </h2>

        <button
          type="button"
          onClick={onClear}
          className="text-xs font-semibold text-primary hover:underline"
        >
          Clear all
        </button>

      </div>

      {/* Category Filter */}
      <fieldset className="space-y-3 border-t border-border pt-4">

        <legend className="pr-2 text-sm font-bold">
          Category
        </legend>

        <label className="flex cursor-pointer items-center gap-3 text-sm">

          <input
            type="radio"
            name={categoryGroup}
            checked={filters.category === "all"}
            onChange={() =>
              onChange({ ...filters, category: "all" })
            }
            className="size-4 accent-primary"
          />

          All products

        </label>

        {categories.map((category) => (
          <label
            key={category.id}
            className="flex cursor-pointer items-center gap-3 text-sm"
          >

            <input
              type="radio"
              name={categoryGroup}
              checked={filters.category === category.id}
              onChange={() =>
                onChange({
                  ...filters,
                  category: category.id,
                })
              }
              className="size-4 accent-primary"
            />

            {category.name}

          </label>
        ))}

      </fieldset>

      {/* Selling Unit Filter */}
      <fieldset className="space-y-3 border-t border-border pt-4">

        <legend className="pr-2 text-sm font-bold">
          Selling unit
        </legend>

        {units.map((unit) => (
          <label
            key={unit.value}
            className="flex cursor-pointer items-center gap-3 text-sm"
          >

            <input
              type="checkbox"
              checked={filters.units.includes(unit.value)}
              onChange={() => toggleUnit(unit.value)}
              className="size-4 accent-primary"
            />

            {unit.label}

          </label>
        ))}

      </fieldset>

      {/* Price Filter */}
      <div className="space-y-3 border-t border-border pt-4">

        <label className="block space-y-3">

          <span className="text-sm font-bold">
            Maximum unit price
          </span>

          <input
            type="range"
            min={0}
            max={500}
            step={25}
            value={filters.maxPrice}
            onChange={(event) =>
              onChange({
                ...filters,
                maxPrice: Number(event.target.value),
              })
            }
            className="w-full cursor-pointer accent-primary"
          />

        </label>

        <div className="flex justify-between text-xs font-medium text-muted">

          <span>$0.00</span>

          <span>
            {formatPrice(filters.maxPrice)}
          </span>

        </div>

      </div>

      {/* Offers Filter */}
      <div className="border-t border-border pt-4">

        <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">

          <input
            type="checkbox"
            checked={filters.offersOnly}
            onChange={(event) =>
              onChange({
                ...filters,
                offersOnly: event.target.checked,
              })
            }
            className="size-4 accent-primary"
          />

          Special offers only

        </label>

      </div>

    </div>
  );
}