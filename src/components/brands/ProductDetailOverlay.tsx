"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";
import type { ImageAsset, Product } from "@/types/content";

interface ProductDetailOverlayProps {
  product: Product | null;
  onClose: () => void;
}

interface ProductDetailBodyProps {
  product: Product;
  onClose: () => void;
}

function ProductDetailBody({ product, onClose }: ProductDetailBodyProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const gallery: ImageAsset[] = [
    product.image,
    ...(product.galleryImages ?? []),
  ];
  const activeImage = gallery[selectedImageIdx] ?? product.image;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
      {/* Product Image & Verified Gallery */}
      <div className="md:col-span-5 flex flex-col gap-3">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs">
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            sizes="(max-width: 768px) 90vw, 320px"
            className="object-cover object-center"
          />
        </div>

        {gallery.length > 1 ? (
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Additional product images"
          >
            {gallery.map((img, idx) => {
              const active = idx === selectedImageIdx;
              return (
                <button
                  key={img.src}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View ${img.alt}`}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={cn(
                    "relative w-14 h-14 shrink-0 overflow-hidden rounded-lg border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    active
                      ? "border-2 border-light-primary ring-2 ring-light-primary/20"
                      : "border-border-subtle opacity-75 hover:opacity-100"
                  )}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="56px"
                    className="object-cover object-center"
                  />
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Verified Product Details */}
      <div className="md:col-span-7 flex flex-col gap-4 pr-0 md:pr-4">
        <div className="flex flex-wrap items-center gap-2 pr-8">
          <span className="inline-flex items-center rounded-full bg-light-primary px-3 py-1 font-label text-label-sm uppercase tracking-wider text-white">
            {product.category === "frozen" ? "Frozen" : "Dried"}
          </span>
          <span className="inline-flex items-center rounded-full bg-white border border-border-subtle px-3 py-1 font-label text-label-sm uppercase tracking-wider text-light-secondary">
            {product.subcategory}
          </span>
          <span className="font-label text-label-sm uppercase tracking-wider text-slate-muted">
            · {product.brandName}
          </span>
        </div>

        <h2
          id="universe-detail-title"
          className="font-display text-display-md-mobile sm:text-[30px] sm:leading-[36px] text-light-primary text-balance"
        >
          {product.name}
        </h2>

        <p className="font-body text-body-md text-charcoal text-pretty">
          {product.shortDescription}
        </p>

        {product.specifications ? (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-white border border-border-subtle p-4">
            <div>
              <dt className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
                Classification
              </dt>
              <dd className="font-body text-body-sm text-charcoal mt-0.5">
                {product.specifications.classification}
              </dd>
            </div>
            <div>
              <dt className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
                Dispatch Origin
              </dt>
              <dd className="font-body text-body-sm text-charcoal mt-0.5">
                {product.specifications.origin}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
                Packaging &amp; Format
              </dt>
              <dd className="font-body text-body-sm text-slate-muted mt-0.5">
                {product.specifications.packagingNote}
              </dd>
            </div>
          </dl>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            href={`/products/${product.category}/${product.slug}`}
            variant="primary"
            withArrow
          >
            View Product Details
          </Button>
          <Button type="button" variant="outline" onClick={onClose}>
            <span className="inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to Sphere</span>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}

/**
 * Animated pop-out product detail overlay triggered when a visitor selects
 * a product node from the 3D sphere or the 2D fallback layout.
 */
export function ProductDetailOverlay({
  product,
  onClose,
}: ProductDetailOverlayProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          key="universe-product-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="universe-detail-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.24 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/55 backdrop-blur-[3px] p-3 sm:p-6"
        >
          <motion.article
            key={product.id}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.9, y: 20 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 12 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.12 }
                : { type: "spring", stiffness: 280, damping: 26, mass: 0.85 }
            }
            className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-card bg-light-surface border border-border-subtle shadow-[0_28px_70px_-18px_rgba(0,33,14,0.45)] p-5 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details and return to sphere"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full border border-border-subtle bg-white text-light-primary hover:bg-light-surface-container transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <ProductDetailBody
              key={product.id}
              product={product}
              onClose={onClose}
            />
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
