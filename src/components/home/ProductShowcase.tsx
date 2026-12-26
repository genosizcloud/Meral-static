"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { CategoryTabs, type TabOption } from "@/components/common/CategoryTabs";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types/content";

type ShowcaseFilter = "all" | "frozen" | "spices";

const SHOWCASE_TABS: TabOption<ShowcaseFilter>[] = [
  { value: "all", label: "All Products" },
  { value: "frozen", label: "Frozen Foods" },
  { value: "spices", label: "Spices & Produce" },
];

const AUTO_SLIDE_PX_PER_SEC = 52;

interface ProductShowcaseProps {
  products: Product[];
}

export function ProductShowcase({ products }: ProductShowcaseProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [filter, setFilter] = useState<ShowcaseFilter>("all");
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const offsetRef = useRef(0);
  const pendingNudgeRef = useRef(0);
  const loopWidthRef = useRef(0);
  const stepWidthRef = useRef(300);

  const isHoveredRef = useRef(false);
  const isFocusWithinRef = useRef(false);
  const isInViewRef = useRef(true);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    movedDistance: number;
    horizontalLock: boolean | null;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    movedDistance: 0,
    horizontalLock: null,
  });
  const suppressClickRef = useRef(false);

  const visibleProducts = useMemo(
    () =>
      products.filter((p) => {
        if (filter === "all") return true;
        if (filter === "frozen") return p.category === "frozen";
        return p.category === "dried";
      }),
    [products, filter]
  );

  const canSlide = visibleProducts.length > 1;

  const measureTrack = useCallback(() => {
    const track = trackRef.current;
    if (!track || !canSlide) {
      loopWidthRef.current = 0;
      return;
    }
    const count = visibleProducts.length;
    const firstEl = track.children.item(0) as HTMLElement | null;
    const secondEl = track.children.item(1) as HTMLElement | null;
    const cloneStartEl = track.children.item(count) as HTMLElement | null;

    if (firstEl && cloneStartEl) {
      loopWidthRef.current = cloneStartEl.offsetLeft - firstEl.offsetLeft;
    }
    if (firstEl && secondEl) {
      stepWidthRef.current = Math.max(
        180,
        secondEl.offsetLeft - firstEl.offsetLeft
      );
    } else if (firstEl) {
      stepWidthRef.current = Math.max(180, firstEl.offsetWidth + 16);
    }
  }, [canSlide, visibleProducts.length]);

  useEffect(() => {
    offsetRef.current = 0;
    pendingNudgeRef.current = 0;
    if (trackRef.current) {
      trackRef.current.style.transform = "translate3d(0px, 0, 0)";
    }
    measureTrack();

    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      measureTrack();
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [measureTrack, filter]);

  useEffect(() => {
    if (!canSlide) return;

    const viewport = viewportRef.current;
    let observer: IntersectionObserver | null = null;
    if (viewport && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          isInViewRef.current = entries.some((e) => e.isIntersecting);
        },
        { rootMargin: "100px" }
      );
      observer.observe(viewport);
    }

    let rafId = 0;
    let lastTime = 0;

    const tick = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
      lastTime = now;

      const track = trackRef.current;
      const loopWidth = loopWidthRef.current;

      if (track && loopWidth > 0 && isInViewRef.current) {
        const shouldAutoSlide =
          !prefersReducedMotion &&
          !isUserPaused &&
          !isHoveredRef.current &&
          !isFocusWithinRef.current &&
          !dragStateRef.current.active &&
          flippedId === null;

        if (shouldAutoSlide && dt > 0) {
          offsetRef.current += AUTO_SLIDE_PX_PER_SEC * dt;
        }

        if (Math.abs(pendingNudgeRef.current) > 0.25) {
          const ease = prefersReducedMotion ? 1 : 1 - Math.exp(-dt * 10);
          const step = pendingNudgeRef.current * ease;
          offsetRef.current += step;
          pendingNudgeRef.current -= step;
        } else if (pendingNudgeRef.current !== 0) {
          offsetRef.current += pendingNudgeRef.current;
          pendingNudgeRef.current = 0;
        }

        // Wrap seamlessly across [0, loopWidth)
        offsetRef.current =
          ((offsetRef.current % loopWidth) + loopWidth) % loopWidth;

        track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [canSlide, flippedId, isUserPaused, prefersReducedMotion]);

  function handleFilterChange(next: ShowcaseFilter) {
    setFilter(next);
    setFlippedId(null);
  }

  function handleStep(direction: -1 | 1) {
    if (!canSlide) return;
    setFlippedId(null);
    pendingNudgeRef.current += direction * stepWidthRef.current;
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (!canSlide) return;
    // Let primary mouse button or touch initiate drag
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      movedDistance: 0,
      horizontalLock: e.pointerType === "mouse" ? true : null,
    };
    suppressClickRef.current = false;
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dxTotal = e.clientX - drag.startX;
    const dyTotal = e.clientY - drag.startY;

    if (drag.horizontalLock === null) {
      if (Math.abs(dxTotal) < 6 && Math.abs(dyTotal) < 6) return;
      drag.horizontalLock = Math.abs(dxTotal) >= Math.abs(dyTotal);
      if (!drag.horizontalLock) {
        drag.active = false;
        return;
      }
    }

    const deltaX = e.clientX - drag.lastX;
    drag.lastX = e.clientX;
    drag.movedDistance += Math.abs(deltaX);

    if (drag.movedDistance > 6) {
      suppressClickRef.current = true;
    }

    const loopWidth = loopWidthRef.current;
    if (loopWidth > 0 && trackRef.current) {
      offsetRef.current =
        (((offsetRef.current - deltaX) % loopWidth) + loopWidth) % loopWidth;
      trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    }
  }

  function handlePointerEnd(e: PointerEvent<HTMLDivElement>) {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;
    drag.pointerId = null;
    if (drag.movedDistance > 6) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }
  }

  function handleClickCapture(e: MouseEvent<HTMLDivElement>) {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  return (
    <section
      id="products"
      className="bg-light-surface-container py-14 sm:py-16 lg:py-24 border-b border-border-subtle"
    >
      <Container className="flex flex-col gap-8 sm:gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              OUR PRODUCTS
            </p>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              Quality Products. Global Standards.
            </h2>
          </div>

          <CategoryTabs
            ariaLabel="Product categories"
            options={SHOWCASE_TABS}
            activeValue={filter}
            onChange={handleFilterChange}
          />
        </div>

        {/* Auto-Sliding Product Track (Mobile & Desktop) */}
        <div
          ref={viewportRef}
          id="product-grid"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured export products slider"
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onFocusCapture={() => {
            isFocusWithinRef.current = true;
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              isFocusWithinRef.current = false;
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onClickCapture={handleClickCapture}
          className="relative overflow-hidden py-2 -my-2 touch-pan-y select-none"
        >
          <div
            ref={trackRef}
            className="flex flex-nowrap items-stretch gap-3.5 sm:gap-6 lg:gap-7 will-change-transform"
          >
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className="w-[58%] sm:w-[calc((100%-48px)/3)] lg:w-[calc((100%-84px)/4)] shrink-0"
              >
                <ProductCard
                  product={product}
                  variant="elevated"
                  surface="white"
                  sizes="(max-width: 640px) 60vw, (max-width: 1024px) 33vw, 25vw"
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
              </div>
            ))}

            {canSlide
              ? visibleProducts.map((product) => (
                  <div
                    key={`clone-${product.id}`}
                    aria-hidden="true"
                    inert
                    className="w-[58%] sm:w-[calc((100%-48px)/3)] lg:w-[calc((100%-84px)/4)] shrink-0"
                  >
                    <ProductCard
                      product={product}
                      variant="elevated"
                      surface="white"
                      sizes="(max-width: 640px) 60vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </div>
                ))
              : null}
          </div>
        </div>

        {/* Slider Controls & Catalogue CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-3">
            {canSlide && !prefersReducedMotion ? (
              <button
                type="button"
                onClick={() => setIsUserPaused((prev) => !prev)}
                aria-pressed={isUserPaused}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3.5 py-2 font-label text-label-sm text-charcoal hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {isUserPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Resume Slide</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause Slide</span>
                  </>
                )}
              </button>
            ) : null}

            <Link
              href="/products/catalog"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {canSlide ? (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Slide to previous products"
                className="grid w-10 h-10 place-items-center rounded-full border border-border-subtle bg-white text-light-primary transition-colors hover:bg-light-primary hover:text-white hover:border-light-primary cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Slide to next products"
                className="grid w-10 h-10 place-items-center rounded-full border border-border-subtle bg-white text-light-primary transition-colors hover:bg-light-primary hover:text-white hover:border-light-primary cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
