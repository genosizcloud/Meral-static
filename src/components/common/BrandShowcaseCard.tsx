import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BrandInfo } from "@/types/content";

interface BrandShowcaseCardProps {
  brand: BrandInfo;
  onInquire?: () => void;
  showActions?: boolean;
  className?: string;
}

export function BrandShowcaseCard({
  brand,
  onInquire,
  showActions = true,
  className,
}: BrandShowcaseCardProps) {
  return (
    <article
      className={cn(
        "group bg-white text-charcoal rounded-card border border-border-subtle overflow-hidden flex flex-col justify-between h-full shadow-[0_12px_32px_-14px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(0,0,0,0.3)]",
        className
      )}
    >
      <div className="p-3 pb-0">
        <div className="overflow-hidden rounded-xl aspect-[16/9] bg-light-surface-container">
          <Image
            src={brand.image.src}
            alt={brand.image.alt}
            width={brand.image.width}
            height={brand.image.height}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-surface-enter group-hover:scale-[1.04]"
          />
        </div>
      </div>

      <div className="p-5 sm:p-7 lg:p-9 flex flex-col gap-4 sm:gap-5 flex-1 justify-between">
        <div className="flex flex-col gap-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 border-b border-border-subtle pb-4">
            <h3 className="font-display text-display-md-mobile lg:text-[30px] lg:leading-[36px] text-charcoal">
              {brand.name}
            </h3>
            <span className="inline-flex w-fit items-center rounded-full bg-light-surface border border-border-subtle px-3 py-1 font-label text-label-sm uppercase tracking-wider text-slate-muted">
              {brand.categoryLabel}
            </span>
          </div>
          <p className="font-body text-body-md text-slate-muted text-pretty">
            {brand.description}
          </p>
        </div>

        {showActions ? (
          <div className="pt-2">
            {brand.slug === "taste-n-pick" ? (
              <Link
                href="/products/catalog?category=taste-n-pick"
                className="inline-flex items-center gap-2 font-label text-label-lg text-charcoal hover:text-accent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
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
                className="inline-flex items-center gap-2 font-label text-label-lg text-charcoal hover:text-accent transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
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
                className="inline-flex items-center gap-2 font-label text-label-lg text-charcoal hover:text-accent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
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
    </article>
  );
}
