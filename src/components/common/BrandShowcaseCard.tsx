"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BrandInfo } from "@/types/content";

interface BrandShowcaseCardProps {
  brand: BrandInfo;
  onInquire?: () => void;
  showActions?: boolean;
  className?: string;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function BrandShowcaseCard({
  brand,
  onInquire,
  showActions = true,
  className,
}: BrandShowcaseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isTasteNPick = brand.slug === "taste-n-pick";

  return (
    <article
      className={cn(
        "group relative bg-white text-charcoal rounded-card border border-border-subtle overflow-hidden flex flex-col shadow-[0_12px_32px_-14px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-16px_rgba(0,0,0,0.3)]",
        className
      )}
    >
      {/* Top Signature Accent Strip */}
      <div
        aria-hidden="true"
        className={cn(
          "h-1 w-full shrink-0",
          isTasteNPick
            ? "bg-gradient-to-r from-accent via-peach-light to-light-primary"
            : "bg-gradient-to-r from-forest-deep via-light-secondary to-peach-light"
        )}
      />

      {/* Compact Framed Logo Stage */}
      <div className="p-2.5 sm:p-3 pb-0">
        <div
          onClick={() => setIsExpanded((prev) => !prev)}
          className="relative overflow-hidden rounded-xl h-36 sm:h-44 lg:h-48 bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#FAF7F2_68%,#EFE7DC_100%)] border border-border-subtle/70 px-6 py-4 sm:px-8 sm:py-5 flex items-center justify-center cursor-pointer"
        >
          {/* Subtle Decorative Corner Framing */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-light-primary/25 rounded-tl-xs"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-light-primary/25 rounded-tr-xs"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-light-primary/25 rounded-bl-xs"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-light-primary/25 rounded-br-xs"
          />

          <Image
            src={brand.image.src}
            alt={brand.image.alt}
            width={brand.image.width}
            height={brand.image.height}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="max-h-full w-auto object-contain object-center transition-transform duration-500 ease-surface-enter group-hover:scale-[1.05]"
          />
        </div>
      </div>

      {/* Compact Header & Expandable Dropdown Content */}
      <div className="p-4 sm:p-5 lg:p-6 flex flex-col">
        <div
          onClick={() => setIsExpanded((prev) => !prev)}
          className="flex items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
            <h3 className="font-display text-[22px] leading-[28px] sm:text-[26px] sm:leading-[32px] text-charcoal">
              {brand.name}
            </h3>
            <span className="inline-flex w-fit items-center rounded-full bg-light-surface border border-border-subtle px-2.5 py-0.5 font-label text-[10px] sm:text-label-sm uppercase tracking-wider text-light-primary">
              {brand.categoryLabel}
            </span>
          </div>

          <button
            type="button"
            aria-expanded={isExpanded}
            aria-label={`${isExpanded ? "Hide" : "Show"} details for ${brand.name}`}
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded((prev) => !prev);
            }}
            className={cn(
              "inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-200 cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              isExpanded
                ? "bg-light-primary text-white border-light-primary shadow-xs"
                : "bg-light-surface text-light-primary border-border-subtle hover:bg-light-primary hover:text-white hover:border-light-primary"
            )}
          >
            <ChevronDown
              className={cn(
                "w-4 h-4 transition-transform duration-300 ease-surface-enter",
                isExpanded ? "rotate-180" : "rotate-0"
              )}
              aria-hidden="true"
            />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isExpanded ? (
            <motion.div
              key="brand-dropdown"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: "auto" }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.15 }
                  : { duration: 0.3, ease: EASE_LUXURY }
              }
              className="overflow-hidden"
            >
              <div className="pt-3.5 mt-3.5 border-t border-border-subtle flex flex-col gap-3.5">
                <p className="font-body text-body-sm sm:text-body-md text-slate-muted text-pretty">
                  {brand.description}
                </p>

                {showActions ? (
                  <div>
                    {isTasteNPick ? (
                      <Link
                        href="/products/catalog?category=taste-n-pick"
                        className="inline-flex items-center gap-2 font-label text-label-lg text-accent hover:text-light-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                      >
                        <span>View Taste n Pick Range</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    ) : onInquire ? (
                      <button
                        type="button"
                        onClick={onInquire}
                        className="inline-flex items-center gap-2 font-label text-label-lg text-accent hover:text-light-primary transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                      >
                        <span>Inquire About Vanameya</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      <Link
                        href="/products/catalog?category=vanameya"
                        className="inline-flex items-center gap-2 font-label text-label-lg text-accent hover:text-light-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                      >
                        <span>View Vanameya Range</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </article>
  );
}
