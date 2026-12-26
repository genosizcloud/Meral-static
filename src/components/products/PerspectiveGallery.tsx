"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ShaderArt } from "@/components/ui/shader-art";

interface GallerySlide {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

const GALLERY_SLIDES: GallerySlide[] = [
  {
    title: "Vegetable Samosa",
    subtitle: "Taste n Pick · Frozen Snacks",
    imageSrc: "/images/products/frozen/snacks/vegetable-samosa.webp",
    imageAlt: "Vegetable Samosa",
  },
  {
    title: "Malabar Porotta",
    subtitle: "Taste n Pick · Frozen Meals",
    imageSrc: "/images/products/frozen/meals/malabar-porotta.webp",
    imageAlt: "Malabar Porotta",
  },
  {
    title: "Angamaly Mango Curry",
    subtitle: "Taste n Pick · Frozen Curries",
    imageSrc: "/images/products/frozen/curries/angamaly-mango-curry.webp",
    imageAlt: "Angamaly Mango Curry",
  },
  {
    title: "Whole Spices",
    subtitle: "Vanameya · Export Produce",
    imageSrc: "/images/products/prod_spices_produce.jpg",
    imageAlt: "Whole Spices and Agricultural Produce",
  },
  {
    title: "Taste n Pick",
    subtitle: "Frozen & Convenience",
    imageSrc: "/images/banners/brand_taste_n_pick.jpg",
    imageAlt: "Taste n Pick Brand",
  },
  {
    title: "Vanameya",
    subtitle: "Agricultural & Pantry",
    imageSrc: "/images/banners/brand_vanameya.jpg",
    imageAlt: "Vanameya Brand",
  },
];

export function PerspectiveGallery() {
  const [active, setActive] = useState(3);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const imgRefs = useRef<Array<HTMLImageElement | null>>([]);
  const posRef = useRef(3);
  const targetRef = useRef(3);
  const wakeRef = useRef<(() => void) | null>(null);

  const selectSlide = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(GALLERY_SLIDES.length - 1, next));
    setActive(clamped);
    targetRef.current = clamped;
    wakeRef.current?.();
  }, []);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    const tick = () => {
      rafId = 0;
      const diff = targetRef.current - posRef.current;
      if (reduce || Math.abs(diff) < 0.001) {
        posRef.current = targetRef.current;
      } else {
        posRef.current += diff * 0.1;
      }

      const stageWidth = stageRef.current?.clientWidth || 800;
      const isCompact = stageWidth < 640;
      const w = isCompact
        ? Math.min(240, stageWidth * 0.72)
        : Math.min(320, stageWidth * 0.44);

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = i - posRef.current;
        const a = Math.min(Math.abs(d), 3);
        const rotateY = Math.max(-1, Math.min(1, -d)) * Math.min(a, 1.4) * 34;
        el.style.transform = `translate3d(calc(-50% + ${d * w * 0.78}px), 0, ${-a * 110}px) rotateY(${rotateY}deg) scale(${1 - a * 0.04})`;
        el.style.zIndex = String(100 - Math.round(a * 10));

        const img = imgRefs.current[i];
        if (img) {
          img.style.opacity = String(1 - Math.min(a / 4, 0.55));
        }
      });

      if (Math.abs(targetRef.current - posRef.current) >= 0.001) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    wakeRef.current = wake;
    wake();

    window.addEventListener("resize", wake, { passive: true });
    return () => {
      window.removeEventListener("resize", wake);
      if (rafId) window.cancelAnimationFrame(rafId);
      wakeRef.current = null;
    };
  }, []);

  return (
    <section
      id="perspective-gallery-hero"
      aria-roledescription="carousel"
      aria-label="Quality Products. Global Standards."
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") selectSlide(active + 1);
        if (e.key === "ArrowLeft") selectSlide(active - 1);
      }}
      className="relative border-b border-border-subtle overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
    >
      <ShaderArt
        className="relative flex min-h-[76vh] lg:min-h-[84vh] w-full flex-col items-center justify-center px-5 sm:px-8 pt-28 pb-14 sm:pt-32 sm:pb-16 text-light-on-surface"
        colors={{ base: "#FAF7F2", accent: "#1D6C3F", ink: "#00391C" }}
        intensity={0.4}
        scale={1.3}
        speed={0.7}
      >
        <p className="font-label text-label-md uppercase tracking-widest text-light-secondary mb-3">
          PORTFOLIO &amp; BRANDS
        </p>
        <h1 className="max-w-3xl text-balance text-center font-display text-display-xl-mobile sm:text-[48px] sm:leading-[54px] lg:text-display-xl text-light-primary">
          Quality Products. Global Standards.
        </h1>
        <p className="mt-4 max-w-xl text-center font-body text-body-md text-slate-muted text-pretty">
          Move the pointer across the strip, or use the arrow keys to explore Taste n Pick and Vanameya.
        </p>

        <div
          ref={stageRef}
          id="pg-stage"
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse" || !stageRef.current) return;
            const rect = stageRef.current.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            selectSlide(Math.round(ratio * (GALLERY_SLIDES.length - 1)));
          }}
          className="relative mt-10 sm:mt-12 h-60 sm:h-72 w-full max-w-5xl"
          style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
        >
          {GALLERY_SLIDES.map((slide, idx) => (
            <div
              key={slide.title}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="pg-card absolute left-1/2 top-0 h-full w-60 sm:w-80"
              style={{ willChange: "transform" }}
            >
              <button
                type="button"
                onClick={() => selectSlide(idx)}
                aria-label={`${slide.title}, ${slide.subtitle}`}
                aria-current={idx === active}
                className="group relative block w-full h-full overflow-hidden rounded-card border border-border-subtle bg-forest-deep text-left shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <Image
                  ref={(el) => {
                    imgRefs.current[idx] = el;
                  }}
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  fill
                  sizes="(max-width: 640px) 240px, 320px"
                  className="object-cover object-center"
                />
                <span className="absolute inset-x-0 bottom-0 bg-forest-deep/95 p-4 text-white">
                  <span className="block font-title text-title-md text-white">
                    {slide.title}
                  </span>
                  <span className="block font-body text-body-sm text-warm-sand">
                    {slide.subtitle}
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-4">
          <button
            type="button"
            onClick={() => selectSlide(active - 1)}
            disabled={active === 0}
            aria-label="Previous"
            className="grid w-10 h-10 place-items-center rounded-full border border-border-subtle bg-white text-light-primary outline-none transition-colors duration-200 hover:bg-light-surface-container focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <p
            className="w-16 text-center font-body text-body-sm tabular-nums text-slate-muted"
            aria-live="polite"
          >
            {active + 1} / {GALLERY_SLIDES.length}
          </p>

          <button
            type="button"
            onClick={() => selectSlide(active + 1)}
            disabled={active === GALLERY_SLIDES.length - 1}
            aria-label="Next"
            className="grid w-10 h-10 place-items-center rounded-full border border-border-subtle bg-white text-light-primary outline-none transition-colors duration-200 hover:bg-light-surface-container focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </ShaderArt>
    </section>
  );
}
