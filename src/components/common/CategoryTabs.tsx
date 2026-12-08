"use client";

import { cn } from "@/lib/utils";

export interface TabOption<T extends string = string> {
  value: T;
  label: string;
}

interface CategoryTabsProps<T extends string = string> {
  ariaLabel: string;
  options: TabOption<T>[];
  activeValue: T;
  onChange: (value: T) => void;
  className?: string;
}

export function CategoryTabs<T extends string = string>({
  ariaLabel,
  options,
  activeValue,
  onChange,
  className,
}: CategoryTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "flex flex-nowrap items-center gap-5 sm:gap-6 overflow-x-auto whitespace-nowrap border-b border-border-subtle [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {options.map((tab) => {
        const selected = tab.value === activeValue;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.value)}
            className={cn(
              "shrink-0 pb-3 border-b-2 font-label text-label-lg transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              selected
                ? "border-light-primary text-light-primary"
                : "border-transparent text-slate-muted hover:text-light-primary"
            )}
          >
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
