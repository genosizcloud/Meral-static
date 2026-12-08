"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/content";

interface ProductUniverseFallbackProps {
  products: Product[];
  reason?: "webgl-unavailable" | "user-toggle";
  onSwitchTo3D?: () => void;
  onSelectProduct: (product: Product) => void;
}

/**
 * Editorial 2D product discovery fallback when WebGL is unavailable,
 * fails to initialize, or when the visitor opts into the 2D discovery view.
 */
export function ProductUniverseFallback({
  products,
  reason = "webgl-unavailable",
  onSwitchTo3D,
  onSelectProduct,
}: ProductUniverseFallbackProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="rounded-card border border-border-subtle bg-gradient-to-b from-light-surface to-light-surface-container p-4 sm:p-6 lg:p-8 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <p className="font-body text-body-sm text-slate-muted">
          {reason === "user-toggle"
            ? "Showing 2D visual index. Select any product to inspect verified details."
            : "Interactive 2D product index (3D WebGL view is unavailable on this device)."}
        </p>

        {reason === "user-toggle" && onSwitchTo3D ? (
          <button
            type="button"
            onClick={onSwitchTo3D}
            className="inline-flex items-center gap-1.5 rounded-full border border-light-primary bg-white px-4 py-1.5 font-label text-label-sm text-light-primary hover:bg-light-primary hover:text-white transition-colors cursor-pointer"
          >
            Return to 3D Sphere
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
        {products.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => onSelectProduct(product)}
            className="group flex flex-col text-left rounded-xl border border-border-subtle bg-white p-2 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-light-primary hover:shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-light-surface-container">
              {failedImages[product.id] ? (
                <div className="flex h-full w-full items-center justify-center p-3 text-center">
                  <span className="font-label text-label-sm text-light-primary line-clamp-2">
                    {product.name}
                  </span>
                </div>
              ) : (
                <Image
                  src={product.image.src}
                  alt={product.image.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 22vw, 16vw"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                  }
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                />
              )}
            </div>

            <div className="pt-2.5 px-1 flex items-start justify-between gap-1.5">
              <div className="min-w-0">
                <p className="font-label text-[10px] uppercase tracking-wider text-light-secondary truncate">
                  {product.category === "frozen" ? "Frozen" : "Dried"}
                </p>
                <p className="font-title text-[13px] leading-[17px] text-charcoal line-clamp-2 mt-0.5">
                  {product.name}
                </p>
              </div>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-slate-muted shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
