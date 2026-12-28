"use client";

import { FiMinus, FiPlus } from "react-icons/fi";
import type { ProductUnit } from "@/types/product";

import {
  formatQuantity,
  getStep,
  MAX_QUANTITY,
  normalizeQuantity,
} from "@/lib/pricing";

interface QuantitySelectorProps {
  unit: ProductUnit;
  quantity: number;
  onChange: (quantity: number) => void;
}

export default function QuantitySelector({
  unit,
  quantity,
  onChange,
}: QuantitySelectorProps) {
  const step = getStep(unit);

  const updateQuantity = (value: number) => {
    onChange(normalizeQuantity(value, unit));
  };

  return (
    <div
      role="group"
      aria-label={unit === "kg" ? "Select weight" : "Select quantity"}
      className="inline-flex items-center rounded-lg border border-border bg-white"
    >
      <button
        type="button"
        aria-label="Decrease amount"
        disabled={quantity <= step}
        onClick={() => updateQuantity(quantity - step)}
        className="grid size-11 place-items-center rounded-l-lg hover:bg-mint disabled:opacity-40"
      >
        <FiMinus size={18} />
      </button>

      <span
        aria-live="polite"
        className="min-w-24 px-3 text-center text-sm font-semibold"
      >
        {formatQuantity(quantity, unit)}
      </span>

      <button
        type="button"
        aria-label="Increase amount"
        disabled={quantity >= MAX_QUANTITY}
        onClick={() => updateQuantity(quantity + step)}
        className="grid size-11 place-items-center rounded-r-lg hover:bg-mint disabled:opacity-40"
      >
        <FiPlus size={18} />
      </button>
    </div>
  );
}