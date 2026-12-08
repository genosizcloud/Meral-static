"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import type { SphereCategoryFilter } from "./sphere-math";

export interface CategoryFilterCounts {
  all: number;
  frozen: number;
  dried: number;
}

interface ProductCategoryFilterProps {
  activeFilter: SphereCategoryFilter;
  counts: CategoryFilterCounts;
  onChange: (filter: SphereCategoryFilter) => void;
}

const FILTER_OPTIONS: ReadonlyArray<{
  value: SphereCategoryFilter;
  label: string;
}> = [
  { value: "all", label: "All Products" },
  { value: "frozen", label: "Frozen" },
  { value: "dried", label: "Dried" },
];

/**
 * Editorial pill filter bar for switching the 3D sphere between
 * All Products, Frozen, and Dried product collections without page reload.
 */
export function ProductCategoryFilter({
  activeFilter,
  counts,
  onChange,
}: ProductCategoryFilterProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % FILTER_OPTIONS.length;
    else if (e.key === "ArrowLeft")
      nextIndex = (index - 1 + FILTER_OPTIONS.length) % FILTER_OPTIONS.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = FILTER_OPTIONS.length - 1;

    if (nextIndex === null) return;
    e.preventDefault();
    const nextOption = FILTER_OPTIONS[nextIndex];
    buttonRefs.current[nextIndex]?.focus();
    onChange(nextOption.value);
  };

  return (
    <div
      role="tablist"
      aria-label="Filter product universe by category"
      className="inline-flex max-w-full flex-nowrap items-center gap-1 sm:gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-full bg-light-surface-container border border-border-subtle p-1 sm:p-1.5 shadow-[inset_0_1px_2px_rgba(29,27,26,0.04)]"
    >
      {FILTER_OPTIONS.map((option, index) => {
        const isActive = activeFilter === option.value;
        const count = counts[option.value];

        return (
          <button
            key={option.value}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-5 py-1.5 sm:py-2 font-label text-[11px] sm:text-label-md whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              isActive
                ? "bg-light-primary text-white shadow-xs"
                : "text-charcoal hover:text-light-primary hover:bg-white/70"
            )}
          >
            <span>{option.label}</span>
            <span
              className={cn(
                "tabular-nums text-[10px] sm:text-[11px] font-semibold",
                isActive ? "text-peach-light" : "text-slate-muted"
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
