"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { BrandShowcaseCard } from "@/components/common/BrandShowcaseCard";
import { CategoryTabs, type TabOption } from "@/components/common/CategoryTabs";
import { Container } from "@/components/common/Container";
import { PartnershipCTA } from "@/components/common/PartnershipCTA";
import { PerspectiveGallery } from "@/components/products/PerspectiveGallery";
import { ProductCard } from "@/components/products/ProductCard";
import { DRIED_SUBCATEGORIES, FROZEN_SUBCATEGORIES } from "@/data/products";
import { cn } from "@/lib/utils";
import type { BrandInfo, Product } from "@/types/content";

export type CatalogFilter =
  | "all"
  | "taste-n-pick"
  | "vanameya"
  | "frozen"
  | "dried";

const CATALOG_TABS: TabOption<CatalogFilter>[] = [
  { value: "all", label: "All Products" },
  { value: "taste-n-pick", label: "Taste n Pick" },
  { value: "vanameya", label: "Vanameya" },
  { value: "frozen", label: "Frozen Foods" },
  { value: "dried", label: "Dried & Spices" },
];

function normalizeCategoryParam(raw: string | null): CatalogFilter {
  if (!raw) return "all";
  const val = raw.toLowerCase();
  if (val === "spices" || val === "dried") return "dried";
  if (val === "frozen") return "frozen";
  if (val === "taste-n-pick") return "taste-n-pick";
  if (val === "vanameya") return "vanameya";
  return "all";
}

const PAGE_SIZE = 16;

interface CatalogClientProps {
  products: Product[];
  brands: BrandInfo[];
}

export function CatalogClient({ products, brands }: CatalogClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const didInitialScroll = useRef(false);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const rawCategory = searchParams.get("category");
  const activeFilter = normalizeCategoryParam(rawCategory);

  useEffect(() => {
    if (rawCategory && !didInitialScroll.current) {
      didInitialScroll.current = true;
      const catalogEl = document.getElementById("catalog");
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [rawCategory]);

  function handleFilterChange(nextFilter: CatalogFilter) {
    setSelectedSubcategory("all");
    setFlippedId(null);
    setVisibleCount(PAGE_SIZE);
    const params = new URLSearchParams(searchParams.toString());
    if (nextFilter === "all") {
      params.delete("category");
    } else {
      params.set("category", nextFilter);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const baseFiltered = products.filter((product) => {
    if (activeFilter === "all") return true;
    return product.brand === activeFilter || product.category === activeFilter;
  });

  const subcategoryOptions = (() => {
    if (activeFilter === "frozen") return [...FROZEN_SUBCATEGORIES];
    if (activeFilter === "dried") return [...DRIED_SUBCATEGORIES];
    if (activeFilter === "taste-n-pick") {
      return [
        { slug: "all", label: "All Taste n Pick" },
        ...FROZEN_SUBCATEGORIES.slice(1),
        { slug: "dried-snacks", label: "Dried Snacks" },
      ];
    }
    if (activeFilter === "all") {
      return [
        { slug: "all", label: "All Products" },
        ...FROZEN_SUBCATEGORIES.slice(1),
        { slug: "dried-snacks", label: "Dried Snacks" },
        { slug: "spices-produce", label: "Spices & Produce" },
      ];
    }
    return [];
  })();

  const showSubcategories = subcategoryOptions.length > 0;

  const effectiveSubcategory = showSubcategories
    ? selectedSubcategory
    : "all";

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = baseFiltered.filter((product) => {
    const matchesSub =
      effectiveSubcategory === "all" ||
      product.subcategorySlug === effectiveSubcategory;
    if (!matchesSub) return false;
    if (!normalizedQuery) return true;
    return (
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.subcategory.toLowerCase().includes(normalizedQuery) ||
      product.brandName.toLowerCase().includes(normalizedQuery) ||
      product.shortDescription.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <>
      <PerspectiveGallery />

      {/* INTERACTIVE PRODUCT CATALOG (#F0EAE1) */}
      <section
        id="catalog"
        className="bg-light-surface-container py-16 lg:py-20 border-b border-border-subtle"
      >
        <Container className="flex flex-col gap-8 lg:gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-3">
              <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                EXPORT CATALOG
              </p>
              <h2 className="font-display text-display-md-mobile lg:text-display-lg text-light-primary">
                Export Product Portfolio
              </h2>
            </div>

            <CategoryTabs
              ariaLabel="Filter catalog by brand or category"
              options={CATALOG_TABS}
              activeValue={activeFilter}
              onChange={handleFilterChange}
            />
          </div>

          {showSubcategories ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filter products by subcategory"
              >
                {subcategoryOptions.map((sub) => {
                  const count =
                    sub.slug === "all"
                      ? baseFiltered.length
                      : baseFiltered.filter((p) => p.subcategorySlug === sub.slug)
                          .length;
                  const active = effectiveSubcategory === sub.slug;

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
            </div>
          ) : null}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setFlippedId(null);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search products, spices, or subcategories..."
                aria-label="Search export product portfolio"
                className="w-full rounded-full border border-border-subtle bg-white pl-10 pr-9 py-2 font-body text-body-sm text-charcoal placeholder:text-slate-muted focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear product search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-6 h-6 rounded-full text-slate-muted hover:text-charcoal cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <p className="font-label text-label-sm uppercase tracking-wider text-slate-muted tabular-nums">
              Showing {filteredProducts.length} of {baseFiltered.length}
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-card border border-border-subtle bg-white p-8 text-center flex flex-col items-center gap-3">
              <p className="font-headline text-headline-md text-light-primary">
                No matching products found
              </p>
              <p className="font-body text-body-sm text-slate-muted">
                Try clearing your search or switching category filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSubcategory("all");
                }}
                className="rounded-full border border-light-primary px-4 py-1.5 font-label text-label-sm text-light-primary hover:bg-light-primary hover:text-white transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-7 items-stretch">
                {filteredProducts.slice(0, visibleCount).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="action"
                    surface="white"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    isFlipped={flippedId === product.id}
                    onFlipToggle={() =>
                      setFlippedId((prev) =>
                        prev === product.id ? null : product.id
                      )
                    }
                    onUnflip={() =>
                      setFlippedId((prev) => (prev === product.id ? null : prev))
                    }
                  />
                ))}
              </div>

              {visibleCount < filteredProducts.length ? (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="inline-flex items-center gap-2 rounded-full border border-light-primary bg-white px-6 py-2.5 font-label text-label-md text-light-primary hover:bg-light-primary hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span>
                      Load More Products ({filteredProducts.length - visibleCount}{" "}
                      remaining)
                    </span>
                  </button>
                </div>
              ) : null}
            </>
          )}
        </Container>
      </section>

      {/* DEDICATED BRAND IDENTITY SECTION (#00391C) */}
      <section
        id="brands"
        className="bg-forest-deep text-on-forest-deep py-16 lg:py-24 border-b border-dark-outline-variant/50"
      >
        <Container className="flex flex-col gap-10 lg:gap-14">
          <div className="max-w-2xl flex flex-col gap-4">
            <p className="font-label text-label-md uppercase tracking-widest text-peach-light">
              OUR BRANDS
            </p>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-white text-balance">
              Distinct Brands. One Global Vision.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-start">
            {brands.map((brand) => (
              <BrandShowcaseCard
                key={brand.slug}
                brand={brand}
                showActions={false}
              />
            ))}
          </div>
        </Container>
      </section>

      <PartnershipCTA actionMode="modal" withShader />
    </>
  );
}
