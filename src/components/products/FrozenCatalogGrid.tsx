"use client";

import { useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { FROZEN_SUBCATEGORIES } from "@/data/products";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/content";

const PAGE_SIZE = 16;

interface FrozenCatalogGridProps {
  products: Product[];
}

export function FrozenCatalogGrid({ products }: FrozenCatalogGridProps) {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all");
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const visibleProducts = products.filter(
    (p) =>
      selectedSubcategory === "all" || p.subcategorySlug === selectedSubcategory
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter frozen products by subcategory"
        >
          {FROZEN_SUBCATEGORIES.map((sub) => {
            const count =
              sub.slug === "all"
                ? products.length
                : products.filter((p) => p.subcategorySlug === sub.slug).length;
            const active = selectedSubcategory === sub.slug;

            return (
              <button
                key={sub.slug}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedSubcategory(sub.slug);
                  setFlippedId(null);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-label text-label-sm transition-colors duration-150 cursor-pointer border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  active
                    ? "bg-light-primary text-white border-light-primary"
                    : "bg-white text-charcoal border-border-subtle hover:border-light-primary"
                )}
              >
                <span>{sub.label}</span>
                <span
                  className={cn(
                    "tabular-nums text-[11px]",
                    active ? "text-peach-light" : "text-slate-muted"
                  )}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-label text-label-sm uppercase tracking-wider text-slate-muted tabular-nums">
          {visibleProducts.length} {visibleProducts.length === 1 ? "item" : "items"}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-7 items-stretch">
        {visibleProducts.slice(0, visibleCount).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            surface="white"
            sizes="(max-width: 1024px) 50vw, 25vw"
            isFlipped={flippedId === product.id}
            onFlipToggle={() =>
              setFlippedId((prev) => (prev === product.id ? null : product.id))
            }
            onUnflip={() =>
              setFlippedId((prev) => (prev === product.id ? null : prev))
            }
          />
        ))}
      </div>

      {visibleCount < visibleProducts.length ? (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-full border border-light-primary bg-white px-6 py-2.5 font-label text-label-md text-light-primary hover:bg-light-primary hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>
              Load More Products ({visibleProducts.length - visibleCount}{" "}
              remaining)
            </span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
