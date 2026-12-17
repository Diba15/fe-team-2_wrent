"use client";

import { useState } from "react";
import type { ProductDetail } from "@/types/product";
import ProductCard from "./ProductCard";

type FilterOption = "all" | "rated" | "new";

interface CollectionSectionProps {
  products: ProductDetail[];
}

const FILTER_TABS: { key: FilterOption; label: string }[] = [
  { key: "all", label: "All Pieces" },
  { key: "rated", label: "Most Reviewed" },
  { key: "new", label: "New Arrivals" },
];

export default function CollectionSection({ products }: CollectionSectionProps) {
  const [filter, setFilter] = useState<FilterOption>("all");

  const visibleProducts = products.filter((product) => {
    if (filter === "rated") return product.reviewCount > 0;
    if (filter === "new") return product.reviewCount === 0;
    return true;
  });

  return (
    <section
      id="collection"
      className="mx-auto max-w-6xl border-t border-[#e5e5e5] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#6b6b6b] uppercase">
            Curated Edit · Season 01
          </p>
          <h2 className="mt-2 text-2xl font-light tracking-tight text-[#1a1a1a] sm:text-3xl">
            Featured Pieces to Rent
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter collection"
          className="flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`cursor-pointer border px-3.5 py-2 text-xs tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "border-[#C9A844] bg-[#C9A844] font-semibold text-white"
                    : "border-[#d4d4d4] bg-white text-[#4a4a4a] hover:border-[#C9A844] hover:bg-[#DFC98F]/25 hover:text-[#1a1a1a]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        {visibleProducts.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
