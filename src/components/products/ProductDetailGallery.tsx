"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/content";

interface ProductDetailGalleryProps {
  mainImage: ImageAsset;
  galleryImages?: ImageAsset[];
}

export function ProductDetailGallery({
  mainImage,
  galleryImages = [],
}: ProductDetailGalleryProps) {
  const allImages = [mainImage, ...galleryImages];
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const current = allImages[activeIndex] ?? mainImage;
  const isCurrentFailed = Boolean(failedSrcs[current.src]);

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-light-surface-container aspect-square sm:aspect-[4/3]">
        {isCurrentFailed ? (
          <div className="flex h-full w-full items-center justify-center p-6 text-center bg-light-surface-container">
            <p className="font-headline text-title-md text-light-primary">
              {current.alt}
            </p>
          </div>
        ) : (
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            onError={() =>
              setFailedSrcs((prev) => ({ ...prev, [current.src]: true }))
            }
            className="w-full h-full object-cover object-center transition-opacity duration-200"
          />
        )}
      </div>

      {allImages.length > 1 ? (
        <div
          className="flex items-center gap-3 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Product gallery views"
        >
          {allImages.map((img, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={img.src}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`View image ${idx + 1}: ${img.alt}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "relative w-20 h-20 shrink-0 overflow-hidden rounded-lg border transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isSelected
                    ? "border-2 border-light-primary ring-2 ring-light-primary/20"
                    : "border-border-subtle opacity-75 hover:opacity-100"
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="80px"
                  className="object-cover object-center"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
