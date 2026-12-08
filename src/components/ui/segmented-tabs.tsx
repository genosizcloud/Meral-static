"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { cn } from "@/lib/utils";

export interface SegmentedTabOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SegmentedNavItem {
  href: string;
  label: string;
}

type PillMetrics = {
  left: number;
  width: number;
};

const SLIDE_TRANSITION =
  "left 0.4s cubic-bezier(0.65, 0, 0.35, 1), width 0.4s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.2s ease";

function useSlidingPill(activeKey: string | null) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const activeKeyRef = useRef<string | null>(activeKey);
  const hasMeasuredRef = useRef(false);

  const [pill, setPill] = useState<PillMetrics | null>(null);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    activeKeyRef.current = activeKey;
  }, [activeKey]);

  const setItemRef = useCallback(
    (key: string) => (el: HTMLElement | null) => {
      if (el) {
        itemRefs.current.set(key, el);
      } else {
        itemRefs.current.delete(key);
      }
    },
    []
  );

  const measureKey = useCallback((key: string | null) => {
    if (!key) {
      setPill(null);
      return;
    }
    const target = itemRefs.current.get(key);
    if (!target) {
      setPill(null);
      return;
    }
    setPill({
      left: target.offsetLeft,
      width: target.offsetWidth,
    });
  }, []);

  const moveToElement = useCallback(
    (target: HTMLElement) => {
      if (!hasMeasuredRef.current) {
        hasMeasuredRef.current = true;
      }
      setCanAnimate(true);
      setPill({
        left: target.offsetLeft,
        width: target.offsetWidth,
      });
    },
    []
  );

  useEffect(() => {
    let outerRaf = 0;
    let innerRaf = 0;

    outerRaf = window.requestAnimationFrame(() => {
      measureKey(activeKey);
      if (!hasMeasuredRef.current) {
        hasMeasuredRef.current = true;
        innerRaf = window.requestAnimationFrame(() => {
          setCanAnimate(true);
        });
      }
    });

    return () => {
      window.cancelAnimationFrame(outerRaf);
      window.cancelAnimationFrame(innerRaf);
    };
  }, [activeKey, measureKey]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleResize = () => measureKey(activeKeyRef.current);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(handleResize);
      observer.observe(container);
    }
    window.addEventListener("resize", handleResize);

    let active = true;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) handleResize();
      });
    }

    return () => {
      active = false;
      observer?.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [measureKey]);

  return {
    containerRef,
    itemRefs,
    setItemRef,
    pill,
    canAnimate,
    moveToElement,
  };
}

export interface SegmentedTabsProps<T extends string = string> {
  items: ReadonlyArray<SegmentedTabOption<T>>;
  value: T;
  onValueChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
  itemClassName?: string;
}

export function SegmentedTabs<T extends string = string>({
  items,
  value,
  onValueChange,
  ariaLabel = "Segmented tabs",
  className,
  itemClassName,
}: SegmentedTabsProps<T>) {
  const { containerRef, itemRefs, setItemRef, pill, canAnimate, moveToElement } =
    useSlidingPill(value);

  const handleClick = (item: SegmentedTabOption<T>, e: MouseEvent<HTMLButtonElement>) => {
    moveToElement(e.currentTarget);
    onValueChange(item.value);
  };

  const handleKeyDown = (idx: number, e: KeyboardEvent<HTMLButtonElement>) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % items.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + items.length) % items.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = items.length - 1;

    if (nextIdx === null) return;
    e.preventDefault();
    const nextItem = items[nextIdx];
    const nextEl = itemRefs.current.get(nextItem.value);
    if (nextEl) {
      nextEl.focus();
      moveToElement(nextEl);
    }
    onValueChange(nextItem.value);
  };

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      data-slot="segmented-tabs"
      className={cn(
        "relative inline-flex items-center p-1 rounded-full bg-light-surface-container border border-border-subtle shadow-[inset_0_1px_2px_rgba(29,27,26,0.04)]",
        className
      )}
    >
      <span
        aria-hidden="true"
        data-slot="segmented-pill"
        className={cn(
          "pointer-events-none absolute top-1 bottom-1 z-0 rounded-full bg-light-primary shadow-sm motion-reduce:!transition-none",
          pill ? "opacity-100" : "opacity-0"
        )}
        style={{
          left: pill ? `${pill.left}px` : "4px",
          width: pill ? `${pill.width}px` : "0px",
          transition: canAnimate ? SLIDE_TRANSITION : "none",
        }}
      />

      {items.map((item, idx) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            ref={setItemRef(item.value)}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={(e) => handleClick(item, e)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className={cn(
              "relative z-10 inline-flex items-center justify-center rounded-full px-4 py-1.5 font-body text-body-sm font-medium whitespace-nowrap select-none cursor-pointer",
              "transition-colors duration-[360ms] delay-[60ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              active
                ? pill
                  ? "text-white"
                  : "bg-light-primary text-white"
                : "text-charcoal hover:text-light-primary",
              itemClassName
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export interface SegmentedNavProps {
  items: ReadonlyArray<SegmentedNavItem>;
  activeHref: string | null;
  ariaLabel?: string;
  className?: string;
  itemClassName?: string;
}

export function SegmentedNav({
  items,
  activeHref,
  ariaLabel = "Primary Navigation",
  className,
  itemClassName,
}: SegmentedNavProps) {
  const [pendingState, setPendingState] = useState<{
    href: string;
    fromRouteHref: string | null;
  } | null>(null);

  // Keep optimistic highlight immediately on click, and discard automatically once the route catches up.
  const effectiveActiveHref =
    pendingState && pendingState.fromRouteHref === activeHref
      ? pendingState.href
      : activeHref;

  const { containerRef, setItemRef, pill, canAnimate, moveToElement } =
    useSlidingPill(effectiveActiveHref);

  return (
    <nav
      ref={containerRef}
      aria-label={ariaLabel}
      data-slot="segmented-nav"
      className={cn(
        "relative inline-flex items-center gap-0.5 p-1 rounded-full bg-light-surface-container border border-border-subtle shadow-[inset_0_1px_2px_rgba(29,27,26,0.04)]",
        className
      )}
    >
      <span
        aria-hidden="true"
        data-slot="segmented-pill"
        className={cn(
          "pointer-events-none absolute top-1 bottom-1 z-0 rounded-full bg-light-primary shadow-sm motion-reduce:!transition-none",
          pill ? "opacity-100" : "opacity-0"
        )}
        style={{
          left: pill ? `${pill.left}px` : "4px",
          width: pill ? `${pill.width}px` : "0px",
          transition: canAnimate ? SLIDE_TRANSITION : "none",
        }}
      />

      {items.map((item) => {
        const active = item.href === effectiveActiveHref;
        return (
          <Link
            key={item.href}
            ref={setItemRef(item.href)}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onClick={(e) => {
              moveToElement(e.currentTarget);
              if (item.href !== activeHref) {
                setPendingState({
                  href: item.href,
                  fromRouteHref: activeHref,
                });
              }
            }}
            className={cn(
              "relative z-10 inline-flex items-center justify-center rounded-full px-3 xl:px-4 py-1.5 font-body text-body-sm font-medium whitespace-nowrap select-none",
              "transition-colors duration-[360ms] delay-[60ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              active
                ? pill
                  ? "text-white"
                  : "bg-light-primary text-white"
                : "text-charcoal hover:text-light-primary",
              itemClassName
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
