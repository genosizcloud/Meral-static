"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCw } from "lucide-react";
import { useInquiryModal } from "@/components/common/InquiryModal";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/content";

interface ProductCardProps {
  product: Product;
  variant?: "elevated" | "action";
  surface?: "stone" | "white";
  sizes?: string;
  isFlipped?: boolean;
  onFlipToggle?: () => void;
  onUnflip?: () => void;
}

export function ProductCard({
  product,
  surface = "white",
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw",
  isFlipped: controlledFlipped,
  onFlipToggle,
  onUnflip,
}: ProductCardProps) {
  const { openInquiryModal } = useInquiryModal();
  const prefersReducedMotion = useReducedMotion();
  const [internalFlipped, setInternalFlipped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const isFlipped =
    typeof controlledFlipped === "boolean" ? controlledFlipped : internalFlipped;

  const bgClass =
    surface === "stone" ? "bg-light-surface-container-low" : "bg-white";

  const toggleFlip = () => {
    if (onFlipToggle) {
      onFlipToggle();
    } else {
      setInternalFlipped((prev) => !prev);
    }
  };

  const unflip = () => {
    if (!isFlipped) return;
    if (onUnflip) {
      onUnflip();
    } else if (onFlipToggle) {
      onFlipToggle();
    } else {
      setInternalFlipped(false);
    }
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") {
      unflip();
    }
  };

  const handleCardKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && isFlipped) {
      e.preventDefault();
      unflip();
      return;
    }
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div
      className="h-full"
      style={{ perspective: "1200px" }}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${product.name} — ${isFlipped ? "show product image" : "flip card for product details"}`}
        onClick={toggleFlip}
        onKeyDown={handleCardKeyDown}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.2 }
            : { type: "spring", stiffness: 260, damping: 24, mass: 0.9 }
        }
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-full w-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl sm:rounded-card"
      >
        {/* FRONT FACE — Clean Image Only */}
        <article
          aria-hidden={isFlipped}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          className={cn(
            "group relative aspect-square w-full rounded-xl sm:rounded-card overflow-hidden border border-border-subtle p-1.5 sm:p-2.5 shadow-[0_4px_18px_-6px_rgba(29,27,26,0.08)] transition-shadow duration-300 hover:shadow-[0_14px_30px_-10px_rgba(0,57,28,0.16)]",
            bgClass,
            isFlipped ? "pointer-events-none" : "pointer-events-auto"
          )}
        >
          <div className="relative h-full w-full overflow-hidden rounded-lg sm:rounded-xl bg-light-surface-container">
            {imgFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-light-surface-container p-4 text-center">
                <span className="font-label text-[10px] uppercase tracking-wider text-light-secondary">
                  {product.brandName}
                </span>
                <span className="font-headline text-title-md text-light-primary line-clamp-2">
                  {product.name}
                </span>
              </div>
            ) : (
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                sizes={sizes}
                onError={() => setImgFailed(true)}
                className="object-cover object-center transition-transform duration-500 ease-surface-enter group-hover:scale-[1.05]"
              />
            )}

            <span
              aria-hidden="true"
              className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/90 backdrop-blur-xs border border-border-subtle text-light-primary shadow-xs transition-transform duration-200 group-hover:rotate-45"
            >
              <RotateCw className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
          </div>
        </article>

        {/* BACK FACE — Concise Product Details (pre-rotated 180deg) */}
        <article
          aria-hidden={!isFlipped}
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          className={cn(
            "absolute inset-0 h-full w-full rounded-xl sm:rounded-card overflow-hidden bg-forest-deep text-white border border-dark-outline-variant p-3 sm:p-5 lg:p-6 flex flex-col justify-between gap-2 sm:gap-4 shadow-[0_16px_36px_-12px_rgba(0,57,28,0.35)]",
            isFlipped ? "pointer-events-auto" : "pointer-events-none"
          )}
        >
          <div className="flex flex-col gap-1.5 sm:gap-3 min-h-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-start justify-between gap-1.5">
              <span className="font-label text-[9px] sm:text-label-sm uppercase tracking-wider text-peach-light leading-tight">
                {product.brandName} ·{" "}
                {product.category === "frozen" ? "Frozen" : "Spices & Produce"}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-5 h-5 sm:w-7 sm:h-7 rounded-full border border-white/25 bg-white/10 text-white shrink-0"
              >
                <RotateCw className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
              </span>
            </div>

            <h3 className="font-headline text-[14px] leading-[18px] sm:text-headline-lg text-white text-balance">
              {product.name}
            </h3>

            <p className="font-body text-[11px] leading-[15px] sm:text-body-sm text-warm-sand text-pretty line-clamp-2 sm:line-clamp-none">
              {product.shortDescription}
            </p>
          </div>

          <footer className="pt-2 sm:pt-3 border-t border-white/15 flex items-center justify-between gap-1.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openInquiryModal({
                  subject: `${product.brandName} — ${product.name}`,
                  showAreaSelect: false,
                });
              }}
              className="inline-flex items-center gap-1 sm:gap-1.5 rounded-md bg-accent px-2.5 py-1.5 sm:px-3.5 sm:py-2 font-label text-[11px] sm:text-[12px] text-white hover:bg-light-secondary transition-colors cursor-pointer"
            >
              <span>Inquire</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            </button>

            <Link
              href={`/products/${product.category}/${product.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-0.5 sm:gap-1 font-label text-[11px] sm:text-[12px] text-warm-sand hover:text-white transition-colors"
            >
              <span>View</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
            </Link>
          </footer>
        </article>
      </motion.div>
    </div>
  );
}
