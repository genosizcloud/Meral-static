"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BusinessVertical } from "@/types/content";

interface BusinessVerticalsCarouselProps {
  verticals: BusinessVertical[];
}

interface VerticalCardContentProps {
  vertical: BusinessVertical;
  isActive: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
  sizes: string;
  priority?: boolean;
  compactText?: boolean;
  onActivate: () => void;
  wasDraggedRef: React.MutableRefObject<boolean>;
  prefersReducedMotion: boolean | null;
}

interface MobileStaircaseCardProps {
  vertical: BusinessVertical;
  idx: number;
  isActive: boolean;
  isExpanded: boolean;
  onToggleExpand: () => void;
  progress: MotionValue<number>;
  prefersReducedMotion: boolean | null;
  onActivate: () => void;
  wasDraggedRef: React.MutableRefObject<boolean>;
  cardRef: (el: HTMLDivElement | null) => void;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

function VerticalCardContent({
  vertical,
  isActive,
  isExpanded,
  onToggleExpand,
  sizes,
  priority = false,
  compactText = false,
  onActivate,
  wasDraggedRef,
  prefersReducedMotion,
}: VerticalCardContentProps) {
  const frameRef = useRef<HTMLElement | null>(null);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const smoothTiltX = useSpring(tiltX, { stiffness: 260, damping: 24, mass: 0.5 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 260, damping: 24, mass: 0.5 });

  const rotateY = useTransform(smoothTiltX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothTiltY, [-0.5, 0.5], [5, -5]);

  const handleFramePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !frameRef.current) {
      return;
    }
    const rect = frameRef.current.getBoundingClientRect();
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleFramePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div style={{ perspective: "1200px" }} className="h-full">
      <motion.article
        ref={frameRef}
        onPointerMove={handleFramePointerMove}
        onPointerLeave={handleFramePointerLeave}
        onClick={(e) => {
          if (wasDraggedRef.current) {
            e.preventDefault();
            return;
          }
          onActivate();
        }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={cn(
          "group border-beam-card h-full transition-shadow duration-300 will-change-transform",
          isActive || isExpanded
            ? "border-beam-card-active shadow-[0_22px_48px_-14px_rgba(0,57,28,0.24),0_6px_0_0_rgba(0,57,28,0.08)]"
            : "border-beam-card-inactive shadow-[0_14px_34px_-12px_rgba(0,57,28,0.16),0_4px_0_0_rgba(0,57,28,0.06)] hover:shadow-[0_22px_46px_-14px_rgba(0,57,28,0.22),0_6px_0_0_rgba(0,57,28,0.08)]"
        )}
      >
        <div className="border-beam-inner flex flex-col justify-between bg-white">
          {/* 3D Image Frame */}
          <div className="p-2.5 sm:p-3 pb-0">
            <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden rounded-xl bg-light-surface-container shadow-[0_8px_18px_-8px_rgba(0,57,28,0.22)] ring-1 ring-black/5">
              <Image
                src={vertical.image.src}
                alt={vertical.image.alt}
                width={vertical.image.width}
                height={vertical.image.height}
                sizes={sizes}
                priority={priority}
                draggable={false}
                className={cn(
                  "h-full w-full object-cover transition-transform duration-500 ease-surface-enter select-none group-hover:scale-[1.06]",
                  vertical.id === "food-exports" ? "object-[50%_20%]" : "object-center"
                )}
              />
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/25 via-transparent to-transparent transition-opacity duration-300",
                  isActive || isExpanded
                    ? "opacity-55"
                    : "opacity-30 group-hover:opacity-50"
                )}
              />
            </div>
          </div>

          {/* Title Row + Dropdown Toggle */}
          <div
            className={cn(
              "flex flex-col bg-white",
              compactText ? "p-5 pt-4 xl:p-5 xl:pt-4" : "p-5 pt-4 sm:p-6 sm:pt-4"
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between gap-3",
                compactText ? "min-h-[56px]" : "min-h-[48px]"
              )}
            >
              <h3
                className={cn(
                  "font-headline font-semibold text-light-primary text-balance",
                  compactText
                    ? "text-[20px] leading-[26px] xl:text-[22px] xl:leading-[28px]"
                    : "text-[19px] leading-[25px] sm:text-headline-md"
                )}
              >
                {vertical.title}
              </h3>

              <button
                type="button"
                aria-expanded={isExpanded}
                aria-label={`${isExpanded ? "Hide" : "Show"} details for ${vertical.title}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onActivate();
                  onToggleExpand();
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

            {/* Expandable Dropdown Details */}
            <AnimatePresence initial={false}>
              {isExpanded ? (
                <motion.div
                  key="dropdown-details"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : { duration: 0.32, ease: EASE_LUXURY }
                  }
                  className="overflow-hidden"
                >
                  <div className="pt-3 mt-3 border-t border-border-subtle flex flex-col gap-3.5">
                    <p
                      className={cn(
                        "font-body text-slate-muted text-pretty",
                        compactText
                          ? "text-body-sm xl:text-[14px] xl:leading-[22px]"
                          : "text-body-sm sm:text-body-md"
                      )}
                    >
                      {vertical.description}
                    </p>

                    <Link
                      href={vertical.href}
                      draggable={false}
                      onClick={(e) => {
                        if (wasDraggedRef.current) {
                          e.preventDefault();
                          return;
                        }
                        e.stopPropagation();
                      }}
                      className="inline-flex items-center gap-2 font-label text-label-lg text-accent hover:text-light-primary transition-colors duration-200 w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                    >
                      <span>Explore More</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/**
 * Mobile/Tablet card driven continuously by vertical scroll progress:
 * cards to the right sit lower like a staircase and climb into level focus as you scroll down.
 */
function MobileStaircaseCard({
  vertical,
  idx,
  isActive,
  isExpanded,
  onToggleExpand,
  progress,
  prefersReducedMotion,
  onActivate,
  wasDraggedRef,
  cardRef,
}: MobileStaircaseCardProps) {
  const y = useTransform(progress, (p) => {
    if (prefersReducedMotion) return 0;
    const offset = idx - p;
    if (offset >= 0) {
      return Math.min(44, offset * 20);
    }
    return Math.max(-18, offset * 12);
  });

  const scale = useTransform(progress, (p) => {
    if (prefersReducedMotion) return 1;
    const absOffset = Math.abs(idx - p);
    return Math.max(0.88, 1 - absOffset * 0.055);
  });

  const rotateY = useTransform(progress, (p) => {
    if (prefersReducedMotion) return 0;
    const offset = idx - p;
    return Math.max(-6, Math.min(6, offset * -3.5));
  });

  const opacity = useTransform(progress, (p) => {
    if (prefersReducedMotion) return 1;
    const absOffset = Math.abs(idx - p);
    return Math.max(0.65, 1 - absOffset * 0.16);
  });

  return (
    <motion.div
      ref={cardRef}
      data-slot="vertical-mobile-card"
      data-active={isActive}
      style={{
        y,
        scale,
        rotateY,
        opacity,
        transformStyle: "preserve-3d",
      }}
      className="w-[80%] sm:w-[62%] md:w-[54%] shrink-0 will-change-transform"
    >
      <VerticalCardContent
        vertical={vertical}
        isActive={isActive}
        isExpanded={isExpanded}
        onToggleExpand={onToggleExpand}
        sizes="(max-width: 640px) 80vw, 56vw"
        onActivate={onActivate}
        wasDraggedRef={wasDraggedRef}
        prefersReducedMotion={prefersReducedMotion}
      />
    </motion.div>
  );
}

export function BusinessVerticalsCarousel({
  verticals,
}: BusinessVerticalsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [maxMobileScroll, setMaxMobileScroll] = useState(0);
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollStageRef = useRef<HTMLDivElement | null>(null);
  const mobileViewportRef = useRef<HTMLDivElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pointerStartXRef = useRef<number | null>(null);
  const wasDraggedRef = useRef(false);

  const prefersReducedMotion = useReducedMotion();
  const inView = useInView(rootRef, { once: false, amount: 0.25 });

  const total = verticals.length;

  const toggleExpand = useCallback((id: string) => {
    setHasInteracted(true);
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsCompactViewport(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: mobileScrollStageRef,
    offset: ["start start", "end end"],
  });

  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.45,
  });

  const rawCardProgress = useTransform(
    prefersReducedMotion ? scrollYProgress : smoothScrollProgress,
    [0, 1],
    [0, Math.max(0, total - 1)]
  );

  const staticProgress = useMotionValue(0);
  const mobileCardProgress = prefersReducedMotion ? staticProgress : rawCardProgress;

  const mobileTrackX = useTransform(
    mobileCardProgress,
    [0, Math.max(1, total - 1)],
    [0, -maxMobileScroll]
  );

  useMotionValueEvent(rawCardProgress, "change", (latest) => {
    if (!isCompactViewport || prefersReducedMotion || total <= 1) return;
    const rounded = Math.max(0, Math.min(total - 1, Math.round(latest)));
    setActiveIndex((prev) => (prev !== rounded ? rounded : prev));
  });

  const scrollMobileToCard = useCallback(
    (index: number) => {
      const stage = mobileScrollStageRef.current;
      if (!stage || total <= 1) return;
      const stageTop = stage.getBoundingClientRect().top + window.scrollY;
      const scrollableDistance = Math.max(0, stage.offsetHeight - window.innerHeight);
      const ratio = index / (total - 1);
      const targetY = stageTop + scrollableDistance * ratio;
      window.scrollTo({
        top: targetY,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [prefersReducedMotion, total]
  );

  const goToIndex = useCallback(
    (next: number, markManual = true) => {
      if (total === 0) return;
      if (markManual) setHasInteracted(true);
      const wrapped = ((next % total) + total) % total;
      setActiveIndex(wrapped);
      staticProgress.set(wrapped);

      if (isCompactViewport && !prefersReducedMotion) {
        scrollMobileToCard(wrapped);
      }
    },
    [isCompactViewport, prefersReducedMotion, scrollMobileToCard, staticProgress, total]
  );

  const goPrev = useCallback(() => {
    goToIndex(activeIndex - 1);
  }, [activeIndex, goToIndex]);

  const goNext = useCallback(() => {
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex]);

  useEffect(() => {
    if (
      isCompactViewport ||
      prefersReducedMotion ||
      !inView ||
      isHovered ||
      isFocused ||
      hasInteracted ||
      total <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [
    isCompactViewport,
    prefersReducedMotion,
    inView,
    isHovered,
    isFocused,
    hasInteracted,
    total,
  ]);

  const updateMobileTrackMetrics = useCallback(() => {
    const viewport = mobileViewportRef.current;
    const track = mobileTrackRef.current;
    if (!viewport || !track) return;

    const style = window.getComputedStyle(viewport);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const padRight = parseFloat(style.paddingRight) || 0;
    const innerWidth = Math.max(0, viewport.clientWidth - padLeft - padRight);
    const maxScroll = Math.max(0, track.scrollWidth - innerWidth);
    setMaxMobileScroll(maxScroll);
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(updateMobileTrackMetrics);
    const viewport = mobileViewportRef.current;
    let observer: ResizeObserver | null = null;

    if (viewport && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(updateMobileTrackMetrics);
      observer.observe(viewport);
    }
    window.addEventListener("resize", updateMobileTrackMetrics);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("resize", updateMobileTrackMetrics);
    };
  }, [updateMobileTrackMetrics]);

  const handleDesktopPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    pointerStartXRef.current = e.clientX;
    wasDraggedRef.current = false;
  };

  const handleDesktopPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const startX = pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (startX === null) return;

    const deltaX = e.clientX - startX;
    if (Math.abs(deltaX) > 36) {
      wasDraggedRef.current = true;
      goToIndex(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
      window.setTimeout(() => {
        wasDraggedRef.current = false;
      }, 60);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const headerControls = (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
      <div className="max-w-2xl flex flex-col gap-3 sm:gap-4">
        <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
          WHAT WE DO
        </p>
        <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
          Connecting Markets. Creating Opportunities.
        </h2>
      </div>

      <div className="flex items-center gap-4 self-start md:self-end shrink-0">
        <span
          aria-live="polite"
          className="font-label text-label-md tracking-[0.14em] text-slate-muted tabular-nums"
        >
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous business vertical"
            className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-border-subtle bg-white text-light-primary shadow-[0_2px_8px_-2px_rgba(29,27,26,0.08)] hover:bg-light-primary hover:text-white hover:border-light-primary transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next business vertical"
            className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-border-subtle bg-white text-light-primary shadow-[0_2px_8px_-2px_rgba(29,27,26,0.08)] hover:bg-light-primary hover:text-white hover:border-light-primary transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );

  const paginationDots = (
    <div
      role="tablist"
      aria-label="Select business vertical"
      className="flex items-center justify-center gap-2.5"
    >
      {verticals.map((vertical, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={vertical.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Show ${vertical.title}`}
            onClick={() => goToIndex(idx)}
            className={cn(
              "h-2 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              isActive
                ? "w-8 bg-light-primary"
                : "w-2 bg-border-subtle hover:bg-slate-muted"
            )}
          />
        );
      })}
    </div>
  );

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="What We Do Business Verticals"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={() => setIsFocused(false)}
      onKeyDown={handleKeyDown}
    >
      {/* DESKTOP (1024px+): 4-card 3D perspective stage */}
      <div className="hidden lg:flex flex-col gap-12">
        {headerControls}

        <div
          data-slot="verticals-desktop-stage"
          onPointerDown={handleDesktopPointerDown}
          onPointerUp={handleDesktopPointerUp}
          className="grid grid-cols-4 gap-5 xl:gap-6 items-start cursor-grab active:cursor-grabbing py-4"
          style={{ perspective: "1400px" }}
        >
          {verticals.map((vertical, idx) => {
            const offset = idx - activeIndex;
            const isActive = idx === activeIndex;
            const absOffset = Math.abs(offset);
            const rotateY = prefersReducedMotion
              ? 0
              : Math.max(-6, Math.min(6, offset * -2.8));
            const scale = prefersReducedMotion
              ? 1
              : isActive
                ? 1.025
                : Math.max(0.96, 1 - absOffset * 0.018);
            const translateY = prefersReducedMotion
              ? 0
              : isActive
                ? -6
                : absOffset * 3;

            return (
              <motion.div
                key={vertical.id}
                data-slot="vertical-3d-card"
                data-active={isActive}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: EASE_LUXURY,
                }}
                style={{
                  zIndex: isActive ? 20 : 10 - absOffset,
                  transformStyle: "preserve-3d",
                }}
              >
                <motion.div
                  animate={{
                    rotateY,
                    scale,
                    y: translateY,
                    opacity: 1,
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { y: -8, scale: isActive ? 1.035 : 1 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 26,
                    mass: 0.9,
                  }}
                  className="will-change-transform"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <VerticalCardContent
                    vertical={vertical}
                    isActive={isActive}
                    isExpanded={Boolean(expandedIds[vertical.id])}
                    onToggleExpand={() => toggleExpand(vertical.id)}
                    compactText
                    sizes="(max-width: 1280px) 24vw, 295px"
                    onActivate={() => goToIndex(idx)}
                    wasDraggedRef={wasDraggedRef}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {paginationDots}
      </div>

      {/* MOBILE & TABLET (< 1024px): Scroll-driven sticky horizontal staircase */}
      <div
        ref={mobileScrollStageRef}
        className={cn(
          "lg:hidden relative",
          prefersReducedMotion ? "" : "min-h-[250vh]"
        )}
      >
        <div
          className={cn(
            "flex flex-col justify-center gap-6",
            prefersReducedMotion ? "" : "sticky top-0 min-h-[100svh] py-6"
          )}
        >
          {headerControls}

          <div
            ref={mobileViewportRef}
            data-slot="verticals-mobile-carousel"
            className="overflow-hidden -mx-5 px-5 sm:-mx-8 sm:px-8 pt-2 pb-12"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              ref={mobileTrackRef}
              style={{ x: mobileTrackX }}
              className="flex items-start gap-4 sm:gap-5 will-change-transform"
            >
              {verticals.map((vertical, idx) => (
                <MobileStaircaseCard
                  key={vertical.id}
                  vertical={vertical}
                  idx={idx}
                  isActive={idx === activeIndex}
                  isExpanded={Boolean(expandedIds[vertical.id])}
                  onToggleExpand={() => toggleExpand(vertical.id)}
                  progress={mobileCardProgress}
                  prefersReducedMotion={prefersReducedMotion}
                  onActivate={() => goToIndex(idx)}
                  wasDraggedRef={wasDraggedRef}
                  cardRef={(el) => {
                    mobileCardRefs.current[idx] = el;
                  }}
                />
              ))}
            </motion.div>
          </div>

          {paginationDots}
        </div>
      </div>
    </div>
  );
}
