"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import {
  Grid2x2,
  Move,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { BrandShowcaseCard } from "@/components/common/BrandShowcaseCard";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { useInquiryModal } from "@/components/common/InquiryModal";
import { PartnershipCTA } from "@/components/common/PartnershipCTA";
import type { BrandInfo, Product } from "@/types/content";
import {
  ProductCategoryFilter,
  type CategoryFilterCounts,
} from "./ProductCategoryFilter";
import { ProductDetailOverlay } from "./ProductDetailOverlay";
import { ProductUniverseFallback } from "./ProductUniverseFallback";
import {
  filterUniverseProducts,
  type SphereCategoryFilter,
} from "./sphere-math";

function UniverseLoadingSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex h-[390px] sm:h-[520px] lg:h-[620px] w-full flex-col items-center justify-center gap-4 px-6 text-center"
    >
      <div className="relative h-28 w-28 sm:h-36 sm:w-36 rounded-full border border-light-secondary/25 bg-white/70 shadow-sm flex items-center justify-center">
        <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full border-2 border-dashed border-accent/40 animate-spin motion-reduce:animate-none" />
        <span className="absolute h-3 w-3 rounded-full bg-light-primary" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-label text-label-md uppercase tracking-widest text-light-primary">
          Preparing 3D Product Universe
        </p>
        <p className="font-body text-body-sm text-slate-muted">
          Distributing our frozen and dried portfolio across the sphere...
        </p>
      </div>
    </div>
  );
}

const LazyProductSphere = dynamic(() => import("./ProductSphere"), {
  ssr: false,
  loading: () => <UniverseLoadingSkeleton />,
});

function detectWebGLSupport(): boolean {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

const subscribeNoop = () => () => {};
const getServerWebGLSnapshot = () => true;

interface ErrorBoundaryProps {
  onError: () => void;
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SphereErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface ProductUniverseProps {
  products: Product[];
  brands: BrandInfo[];
}

/**
 * Interactive 3D Product Universe showcase for the Our Brands experience.
 * Lazy-loads Three.js / React Three Fiber only on this page, provides
 * category filtering, pop-out product inspection, and graceful 2D fallback.
 */
export function ProductUniverse({ products, brands }: ProductUniverseProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { openInquiryModal } = useInquiryModal();

  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    detectWebGLSupport,
    getServerWebGLSnapshot
  );

  const [categoryFilter, setCategoryFilter] =
    useState<SphereCategoryFilter>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [hoveredProduct, setHoveredProduct] = useState<Product | null>(null);
  const [isAutoRotatePaused, setIsAutoRotatePaused] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);
  const [prefer2DFallback, setPrefer2DFallback] = useState(false);

  const counts: CategoryFilterCounts = useMemo(() => {
    const frozen = products.filter((p) => p.category === "frozen").length;
    const dried = products.filter((p) => p.category === "dried").length;
    return {
      all: products.length,
      frozen,
      dried,
    };
  }, [products]);

  const visibleProducts = useMemo(
    () => filterUniverseProducts(products, categoryFilter),
    [products, categoryFilter]
  );

  const handleFilterChange = useCallback((next: SphereCategoryFilter) => {
    setCategoryFilter(next);
    setHoveredProduct(null);
    setSelectedProduct((prev) => {
      if (!prev) return null;
      if (next === "all") return prev;
      return prev.category === next ? prev : null;
    });
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const handleWebGLFailure = useCallback(() => {
    setWebglFailed(true);
  }, []);

  const shouldShow2DFallback =
    !webglSupported || webglFailed || prefer2DFallback;

  const fallbackReason =
    prefer2DFallback && webglSupported && !webglFailed
      ? "user-toggle"
      : "webgl-unavailable";

  return (
    <>
      {/* SECTION 1 — EDITORIAL HEADER & 3D PRODUCT UNIVERSE */}
      <section className="bg-light-surface border-b border-border-subtle pt-26 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-16">
        <Container className="flex flex-col gap-6 sm:gap-8">
          {/* Top Header & Primary Catalogue CTA */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-3">
              <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                OUR BRANDS · INTERACTIVE PRODUCT UNIVERSE
              </p>
              <h1 className="font-display text-display-xl-mobile sm:text-[46px] sm:leading-[52px] lg:text-display-xl text-light-primary text-balance">
                Our Brands
              </h1>
              <p className="font-body text-body-md sm:text-body-lg text-slate-muted text-pretty">
                Explore our diverse collection of carefully sourced frozen and dried products, bringing quality and global variety together.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button href="/products/catalog" variant="secondary" withArrow>
                Explore All Products
              </Button>
            </div>
          </div>

          {/* Filter Bar & Live Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <ProductCategoryFilter
              activeFilter={categoryFilter}
              counts={counts}
              onChange={handleFilterChange}
            />

            <div className="flex flex-wrap items-center gap-3">
              <p
                aria-live="polite"
                className="font-label text-label-sm uppercase tracking-wider text-slate-muted tabular-nums"
              >
                Showing {visibleProducts.length} of {products.length} products
              </p>

              {webglSupported && !webglFailed ? (
                <button
                  type="button"
                  onClick={() => setPrefer2DFallback((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3.5 py-1.5 font-label text-label-sm text-charcoal hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {shouldShow2DFallback ? (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span>3D Sphere View</span>
                    </>
                  ) : (
                    <>
                      <Grid2x2 className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
                      <span>2D Grid View</span>
                    </>
                  )}
                </button>
              ) : null}
            </div>
          </div>

          {/* Dominant 3D Sphere Stage or Accessible 2D Fallback */}
          {shouldShow2DFallback ? (
            <ProductUniverseFallback
              products={visibleProducts}
              reason={fallbackReason}
              onSwitchTo3D={() => setPrefer2DFallback(false)}
              onSelectProduct={setSelectedProduct}
            />
          ) : (
            <div className="relative overflow-hidden rounded-card border border-border-subtle bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#FAF7F2_55%,#EDE5D9_100%)] shadow-[0_18px_50px_-20px_rgba(0,57,28,0.18)]">
              {/* Top Floating Status / Hover Pill */}
              <div className="pointer-events-none absolute inset-x-0 top-3 sm:top-4 z-10 flex items-center justify-between px-4 sm:px-6 gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white/90 backdrop-blur-xs px-3.5 py-1.5 shadow-xs">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-light-secondary shrink-0"
                  />
                  <span className="font-label text-label-sm text-light-primary truncate max-w-[220px] sm:max-w-md">
                    {hoveredProduct
                      ? `${hoveredProduct.name} · ${hoveredProduct.subcategory}`
                      : `${visibleProducts.length} ${
                          visibleProducts.length === 1 ? "Product" : "Products"
                        } · ${
                          categoryFilter === "all"
                            ? "Frozen & Dried"
                            : categoryFilter === "frozen"
                              ? "Frozen Range"
                              : "Dried Range"
                        }`}
                  </span>
                </div>
              </div>

              {/* WebGL 3D Canvas Area */}
              <div className="relative h-[390px] sm:h-[520px] lg:h-[620px] w-full">
                <SphereErrorBoundary
                  onError={handleWebGLFailure}
                  fallback={
                    <div className="p-4">
                      <ProductUniverseFallback
                        products={visibleProducts}
                        reason="webgl-unavailable"
                        onSelectProduct={setSelectedProduct}
                      />
                    </div>
                  }
                >
                  <LazyProductSphere
                    products={visibleProducts}
                    selectedProduct={selectedProduct}
                    hoveredProductId={hoveredProduct?.id ?? null}
                    isAutoRotatePaused={isAutoRotatePaused}
                    resetSignal={resetSignal}
                    reducedMotion={prefersReducedMotion}
                    onSelectProduct={setSelectedProduct}
                    onHoverChange={setHoveredProduct}
                    onWebGLFailure={handleWebGLFailure}
                  />
                </SphereErrorBoundary>
              </div>

              {/* Clean Footer Control Strip (Also Touch-Scroll Safe on Mobile) */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-white/85 backdrop-blur-xs px-4 sm:px-6 py-3">
                <div className="flex items-center gap-2 text-slate-muted">
                  <Move className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                  <p className="font-body text-body-sm">
                    <span className="hidden sm:inline">
                      Drag to rotate sphere · Click any product to inspect details
                    </span>
                    <span className="sm:hidden">
                      Swipe sphere to explore · Tap product to view
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {!prefersReducedMotion ? (
                    <button
                      type="button"
                      onClick={() => setIsAutoRotatePaused((prev) => !prev)}
                      aria-pressed={isAutoRotatePaused}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-light-surface px-3.5 py-1.5 font-label text-label-sm text-charcoal hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {isAutoRotatePaused ? (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Resume Spin</span>
                        </>
                      ) : (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Pause Spin</span>
                        </>
                      )}
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => setResetSignal((n) => n + 1)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-light-surface px-3.5 py-1.5 font-label text-label-sm text-charcoal hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset View</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Catalogue Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-border-subtle bg-light-surface-container-low px-5 py-4">
            <p className="font-body text-body-sm text-slate-muted">
              Looking for full specifications, subcategory filtering, or bulk trade packs across all {products.length} products?
            </p>
            <Button
              href="/products/catalog"
              variant="outline"
              withArrow
              className="shrink-0"
            >
              Explore All Products
            </Button>
          </div>
        </Container>
      </section>

      {/* SECTION 2 — PROPRIETARY BRAND IDENTITIES (#00391C) */}
      <section
        id="brands"
        className="bg-forest-deep text-on-forest-deep py-14 sm:py-16 lg:py-20 border-b border-dark-outline-variant/50"
      >
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-3">
              <p className="font-label text-label-md uppercase tracking-widest text-peach-light">
                PORTFOLIO BRANDS
              </p>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-white text-balance">
                Distinct Brands. One Global Vision.
              </h2>
            </div>

            <Button
              href="/products/catalog"
              variant="outline-light"
              withArrow
              className="self-start lg:self-end shrink-0"
            >
              Open Complete Catalogue
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-start">
            {brands.map((brand) => (
              <BrandShowcaseCard
                key={brand.slug}
                brand={brand}
                onInquire={
                  brand.slug === "vanameya"
                    ? () =>
                        openInquiryModal({
                          subject: "Vanameya Agricultural & Pantry Range",
                        })
                    : undefined
                }
              />
            ))}
          </div>
        </Container>
      </section>

      <PartnershipCTA actionMode="modal" withShader />

      {/* POP-OUT SELECTED PRODUCT OVERLAY */}
      <ProductDetailOverlay
        product={selectedProduct}
        onClose={handleCloseDetail}
      />
    </>
  );
}
