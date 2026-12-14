"use client";

import Image, { type StaticImageData } from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { useInquiryModal } from "@/components/common/InquiryModal";
import { cn } from "@/lib/utils";
import slide1DuplexBoxes from "../../../public/images/hero/hero_slide_1.webp";
import slide2StandUpPouches from "../../../public/images/hero/hero_slide_2.webp";
import slide3SquarePackets from "../../../public/images/hero/hero_slide_3.webp";

interface HeroSlide {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    subject?: string;
  };
  image: StaticImageData;
  imageAlt: string;
  desktopObjectPosition: string;
  mobileObjectPosition: string;
}

interface HeroStat {
  id: string;
  value: number;
  suffix?: string;
  label: string;
}

const AUTOPLAY_INTERVAL_MS = 3000;
const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

const HERO_STATS: HeroStat[] = [
  { id: "shipments", value: 150, suffix: "+", label: "Shipments Completed" },
  { id: "orders", value: 400, suffix: "+", label: "Orders Served" },
  { id: "products", value: 25, suffix: "+", label: "Export Products" },
];

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "taste-n-pick-frozen-boxes",
    eyebrow: "Kochi, Kerala · International Trade",
    heading: "Connecting Quality. Across Borders.",
    description:
      "Bringing exceptional food products and global trade opportunities from India to the world.",
    primaryCta: {
      label: "Explore Our Business",
      href: "#business",
    },
    secondaryCta: {
      label: "Partner With Us",
    },
    image: slide1DuplexBoxes,
    imageAlt:
      "Taste n Pick frozen duplex boxes featuring Malabar Porotta, Crispy Vegetable Samosas, and Angamaly Mango Curry on dark stone",
    desktopObjectPosition: "lg:object-[76%_50%]",
    mobileObjectPosition: "object-[95%_55%] sm:object-[88%_54%]",
  },
  {
    id: "taste-n-pick-spice-pouches",
    eyebrow: "Taste n Pick · Whole Spices & Pantry",
    heading: "Kerala Spices. Graded for Global Shelves.",
    description:
      "Whole green cardamom, Malabar black pepper, and golden turmeric sourced from trusted growers in export-ready pouches.",
    primaryCta: {
      label: "Explore Spices & Pantry",
      href: "/products/catalog?category=dried",
    },
    secondaryCta: {
      label: "Partner With Us",
      subject: "Kerala Spices & Pantry Export Inquiry",
    },
    image: slide2StandUpPouches,
    imageAlt:
      "Taste n Pick stand-up spice pouches featuring Whole Green Cardamom, Malabar Black Pepper, and Golden Turmeric Powder",
    desktopObjectPosition: "lg:object-[75%_50%]",
    mobileObjectPosition: "object-[94%_54%] sm:object-[86%_52%]",
  },
  {
    id: "taste-n-pick-snack-packets",
    eyebrow: "Taste n Pick · Authentic Indian Snacks",
    heading: "Heritage Flavours. Retail-Ready Reach.",
    description:
      "Kerala banana chips, spiced tapioca crisps, and roasted masala mixes crafted for international retail and foodservice partners.",
    primaryCta: {
      label: "View Product Catalog",
      href: "/products/catalog",
    },
    secondaryCta: {
      label: "Partner With Us",
      subject: "Taste n Pick Retail & Snack Distribution Inquiry",
    },
    image: slide3SquarePackets,
    imageAlt:
      "Taste n Pick snack packets featuring Kerala Banana Chips, Spiced Tapioca Crisps, and Roasted Masala Mix",
    desktopObjectPosition: "lg:object-[76%_50%]",
    mobileObjectPosition: "object-[95%_55%] sm:object-[88%_54%]",
  },
];

function AnimatedStatCounter({
  value,
  suffix = "",
  label,
  prefersReducedMotion,
}: HeroStat & { prefersReducedMotion: boolean | null }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let stopAnim: (() => void) | null = null;
    const delayTimer = window.setTimeout(() => {
      const controls = animate(0, value, {
        duration: 1.5,
        ease: EASE_CINEMATIC,
        onUpdate: (latest) => {
          setDisplayValue(Math.round(latest));
        },
      });
      stopAnim = () => controls.stop();
    }, 1850);

    return () => {
      window.clearTimeout(delayTimer);
      stopAnim?.();
    };
  }, [value, prefersReducedMotion]);

  const shownValue = prefersReducedMotion ? value : displayValue;

  return (
    <div className="flex flex-col gap-1 min-w-0">
      <div className="font-display text-[20px] sm:text-[26px] leading-none text-white tabular-nums tracking-tight">
        <span>{shownValue}</span>
        {suffix ? <span className="text-peach-light">{suffix}</span> : null}
      </div>
      <span className="font-label text-[10px] sm:text-[11px] leading-tight uppercase tracking-[0.1em] text-warm-sand/85 sm:whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

export function HeroSlider() {
  const { openInquiryModal } = useInquiryModal();
  const prefersReducedMotion = useReducedMotion();

  const [slideState, setSlideState] = useState<{
    index: number;
    direction: 1 | -1;
  }>({
    index: 0,
    direction: 1,
  });
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const total = HERO_SLIDES.length;
  const activeIndex = slideState.index;
  const direction = slideState.direction;
  const activeSlide = HERO_SLIDES[activeIndex];

  const goToSlide = useCallback(
    (next: number, explicitDir?: 1 | -1) => {
      setSlideState((prev) => {
        const target = ((next % total) + total) % total;
        const dir: 1 | -1 =
          explicitDir ?? (target >= prev.index ? 1 : -1);
        return { index: target, direction: dir };
      });
    },
    [total]
  );

  const goPrev = useCallback(() => {
    setSlideState((prev) => ({
      index: (prev.index - 1 + total) % total,
      direction: -1,
    }));
  }, [total]);

  const goNext = useCallback(() => {
    setSlideState((prev) => ({
      index: (prev.index + 1) % total,
      direction: 1,
    }));
  }, [total]);

  useEffect(() => {
    if (isPaused || total <= 1) return;

    const timer = window.setInterval(() => {
      setSlideState((prev) => ({
        index: (prev.index + 1) % total,
        direction: 1,
      }));
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex, total]);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    const endX = e.changedTouches[0]?.clientX;
    const endY = e.changedTouches[0]?.clientY;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (
      startX === null ||
      startY === null ||
      endX === undefined ||
      endY === undefined
    ) {
      return;
    }

    const deltaX = endX - startX;
    const deltaY = endY - startY;

    if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      id="home"
      role="region"
      aria-roledescription="carousel"
      aria-label="Meral Exports Featured Showcase"
      tabIndex={0}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      className="relative w-full lg:min-h-[88vh] flex flex-col justify-between bg-forest-deep overflow-hidden border-b border-dark-outline-variant/40 outline-none focus-visible:ring-2 focus-visible:ring-peach-light focus-visible:ring-inset"
    >
      {/* DESKTOP (lg+): Full-Bleed Background Image Slider Stack */}
      <div
        className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={`desktop-${activeSlide.id}`}
            custom={direction}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0.25, x: direction > 0 ? "7%" : "-7%", scale: 1.035 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, x: "0%", scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction > 0 ? "-5%" : "5%", scale: 1.01 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.3 }
                : {
                    x: { duration: 0.72, ease: EASE_CINEMATIC },
                    opacity: { duration: 0.55, ease: "easeOut" },
                    scale: { duration: 3.3, ease: "linear" },
                  }
            }
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              fill
              priority
              loading="eager"
              sizes="(min-width: 1024px) 100vw, 1px"
              className={cn("object-cover", activeSlide.desktopObjectPosition)}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* DESKTOP Readability Overlay */}
      <div
        className="hidden lg:block absolute inset-0 z-[2] pointer-events-none bg-gradient-to-r from-forest-deep/94 via-forest-deep/65 to-forest-deep/15"
        aria-hidden="true"
      />

      {/* Preload remaining slides lazily after primary slide */}
      <div className="hidden" aria-hidden="true">
        {HERO_SLIDES.slice(1).map((slide) => (
          <Image
            key={`preload-${slide.id}`}
            src={slide.image}
            alt=""
            width={slide.image.width}
            height={slide.image.height}
            sizes="100vw"
            loading="lazy"
          />
        ))}
      </div>

      {/* Desktop top breathing spacer */}
      <div className="hidden lg:block relative z-10 h-20" aria-hidden="true" />

      {/* Main Left-Aligned Editorial Content — sits right below fixed header on mobile */}
      <Container className="relative z-10 pt-24 pb-5 sm:pt-28 sm:pb-6 lg:py-14 lg:my-auto">
        <div className="max-w-xl lg:max-w-[580px] grid items-start lg:items-center">
          {/* Invisible grid sizers reserve exact height of tallest slide at every breakpoint so Hero never shifts layout */}
          {HERO_SLIDES.map((slide) => (
            <div
              key={`sizer-${slide.id}`}
              aria-hidden="true"
              className="col-start-1 row-start-1 invisible pointer-events-none select-none flex flex-col gap-3.5 sm:gap-5 lg:gap-6"
            >
              <p className="font-label text-label-sm sm:text-label-md uppercase tracking-widest">
                {slide.eyebrow}
              </p>
              <p className="font-display text-display-xl-mobile sm:text-[42px] sm:leading-[48px] lg:text-display-xl text-balance">
                {slide.heading}
              </p>
              <p className="font-body text-[15px] leading-[23px] sm:text-body-lg text-pretty max-w-lg">
                {slide.description}
              </p>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1.5 w-fit">
                <span className="inline-flex items-center justify-center gap-2 rounded-md border border-transparent min-h-[42px] sm:min-h-[46px] px-4 sm:px-6 py-3 font-label text-label-lg text-[13px] sm:text-label-lg">
                  <span>{slide.primaryCta.label}</span>
                </span>
                <span className="inline-flex items-center justify-center gap-2 rounded-md border border-transparent min-h-[42px] sm:min-h-[46px] px-4 sm:px-6 py-3 font-label text-label-lg text-[13px] sm:text-label-lg">
                  <span>{slide.secondaryCta.label}</span>
                  <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </div>
            </div>
          ))}

          <div className="col-start-1 row-start-1 min-h-[215px] sm:min-h-[245px] lg:min-h-[300px] flex flex-col justify-start lg:justify-center">
            <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: -6,
                      transition: { duration: 0.18, ease: "easeIn" },
                    }
              }
              className="flex flex-col gap-3.5 sm:gap-5 lg:gap-6"
            >
              <motion.p
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.38,
                  delay: prefersReducedMotion ? 0 : 0.04,
                  ease: EASE_CINEMATIC,
                }}
                className="font-label text-label-sm sm:text-label-md uppercase tracking-widest text-peach-light"
              >
                {activeSlide.eyebrow}
              </motion.p>

              <motion.h1
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : 0.1,
                  ease: EASE_CINEMATIC,
                }}
                className="font-display text-display-xl-mobile sm:text-[42px] sm:leading-[48px] lg:text-display-xl text-white text-balance"
              >
                {activeSlide.heading}
              </motion.h1>

              <motion.p
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : 0.18,
                  ease: EASE_CINEMATIC,
                }}
                className="font-body text-[15px] leading-[23px] sm:text-body-lg text-warm-sand text-pretty max-w-lg"
              >
                {activeSlide.description}
              </motion.p>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.42,
                  delay: prefersReducedMotion ? 0 : 0.25,
                  ease: EASE_CINEMATIC,
                }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocusCapture={() => setIsPaused(true)}
                onBlurCapture={() => setIsPaused(false)}
                className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1.5 w-fit"
              >
                <Button
                  href={activeSlide.primaryCta.href}
                  variant="secondary"
                  className="px-4 sm:px-6 text-[13px] sm:text-label-lg min-h-[42px] sm:min-h-[46px]"
                >
                  {activeSlide.primaryCta.label}
                </Button>

                <Button
                  variant="outline-light"
                  withArrow
                  onClick={() =>
                    openInquiryModal(
                      activeSlide.secondaryCta.subject
                        ? { subject: activeSlide.secondaryCta.subject }
                        : undefined
                    )
                  }
                  className="px-4 sm:px-6 text-[13px] sm:text-label-lg min-h-[42px] sm:min-h-[46px]"
                >
                  {activeSlide.secondaryCta.label}
                </Button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
          </div>
        </div>
      </Container>

      {/* MOBILE & TABLET (< lg): Dedicated Unobscured Product Image Showcase Stage */}
      <div className="lg:hidden relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-forest-deep">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={`mobile-${activeSlide.id}`}
            custom={direction}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0.3, x: direction > 0 ? "8%" : "-8%" }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, x: "0%" }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: direction > 0 ? "-6%" : "6%" }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.25 }
                : {
                    x: { duration: 0.65, ease: EASE_CINEMATIC },
                    opacity: { duration: 0.45, ease: "easeOut" },
                  }
            }
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              fill
              priority
              loading="eager"
              sizes="(max-width: 1023px) 100vw, 1px"
              className={cn("object-cover", activeSlide.mobileObjectPosition)}
            />
          </motion.div>
        </AnimatePresence>

        {/* Seamless Top & Bottom Feather Gradients blending into forest-deep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-forest-deep to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-forest-deep to-transparent z-10"
        />
      </div>

      {/* Bottom Bar: Counting Trade Metrics (Left) · Animated Dots (Center) · Arrows (Right) */}
      <Container className="relative z-10 pt-3 pb-6 sm:pt-4 sm:pb-8 lg:pt-0 lg:pb-10">
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-12 lg:items-end w-full">
          {/* Bottom-Left: Animated Counting Trade Metrics */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-6 border-t border-white/15 pt-4 lg:border-t-0 lg:pt-0 w-full max-w-md lg:max-w-none">
            {HERO_STATS.map((stat) => (
              <AnimatedStatCounter
                key={stat.id}
                {...stat}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>

          {/* Bottom-Center Dots + Bottom-Right Arrows */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            className="lg:col-span-7 grid grid-cols-3 lg:grid-cols-2 items-center w-full"
          >
            <div className="lg:hidden" aria-hidden="true" />

            <div
              className="justify-self-center lg:justify-self-start lg:-translate-x-1/2 flex items-center gap-2"
              role="tablist"
              aria-label="Select hero slide"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.heading}`}
                    onClick={() =>
                      goToSlide(idx, idx >= activeIndex ? 1 : -1)
                    }
                    className={cn(
                      "relative h-2 rounded-full overflow-hidden transition-[width,background-color] duration-400 ease-surface-enter cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-peach-light",
                      isSelected
                        ? "w-8 sm:w-10 bg-white/25"
                        : "w-2 bg-white/35 hover:bg-white/65"
                    )}
                  >
                    {isSelected ? (
                      isPaused || prefersReducedMotion ? (
                        <span className="block h-full w-full rounded-full bg-peach-light" />
                      ) : (
                        <motion.span
                          key={`dot-fill-${activeIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: AUTOPLAY_INTERVAL_MS / 1000,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left" }}
                          className="block h-full w-full rounded-full bg-peach-light"
                        />
                      )
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="justify-self-end flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous hero slide"
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/30 bg-forest-deep/40 text-white backdrop-blur-xs hover:bg-white hover:text-forest-deep hover:border-white transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-peach-light"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next hero slide"
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/30 bg-forest-deep/40 text-white backdrop-blur-xs hover:bg-white hover:text-forest-deep hover:border-white transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-peach-light"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
