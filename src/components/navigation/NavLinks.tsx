"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
  type WheelEvent,
} from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { SegmentedNav } from "@/components/ui/segmented-tabs";
import { cn } from "@/lib/utils";

function isActiveRoute(pathname: string, href: string): boolean {
  const cleanHref = href.split("#")[0];
  if (cleanHref === "/") return pathname === "/";
  if (cleanHref === "/products") {
    return pathname === "/products" || pathname.startsWith("/products/");
  }
  return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
}

export function DesktopNavLinks() {
  const pathname = usePathname();
  const activeItem = PRIMARY_NAV_ITEMS.find((item) =>
    isActiveRoute(pathname, item.href)
  );

  return (
    <div className="hidden lg:flex">
      <SegmentedNav
        items={PRIMARY_NAV_ITEMS}
        activeHref={activeItem?.href ?? null}
      />
    </div>
  );
}

interface MobileNavLinksProps {
  onNavigate: () => void;
}

export function MobileNavLinks({ onNavigate }: MobileNavLinksProps) {
  const pathname = usePathname();
  const router = useRouter();

  const initialIndex = Math.max(
    0,
    PRIMARY_NAV_ITEMS.findIndex((item) => isActiveRoute(pathname, item.href))
  );
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const navTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const lastWheelRef = useRef(0);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  const stepIndex = useCallback((delta: number) => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
    setSelectedIndex((prev) => {
      const next = prev + delta;
      return Math.max(0, Math.min(PRIMARY_NAV_ITEMS.length - 1, next));
    });
  }, []);

  const handleSelectItem = (idx: number, href: string) => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }

    if (idx === selectedIndex) {
      onNavigate();
      router.push(href);
      return;
    }

    setSelectedIndex(idx);
    navTimerRef.current = window.setTimeout(() => {
      onNavigate();
      router.push(href);
    }, 420);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const startY = touchStartYRef.current;
    const endY = e.changedTouches[0]?.clientY;
    touchStartYRef.current = null;
    if (startY === null || endY === undefined) return;
    const deltaY = startY - endY;
    if (Math.abs(deltaY) >= 20) {
      stepIndex(deltaY > 0 ? 1 : -1);
    }
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastWheelRef.current < 160 || Math.abs(e.deltaY) < 8) return;
    lastWheelRef.current = now;
    stepIndex(e.deltaY > 0 ? 1 : -1);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      stepIndex(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      stepIndex(-1);
    }
  };

  return (
    <nav
      id="mobile-nav-drawer"
      aria-label="Mobile Navigation"
      className="lg:hidden bg-light-surface border-t border-border-subtle px-5 py-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <span className="font-label text-label-sm uppercase tracking-[0.14em] text-slate-muted">
          Select Destination
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous navigation item"
            disabled={selectedIndex === 0}
            onClick={() => stepIndex(-1)}
            className="w-7 h-7 rounded-full border border-border-subtle bg-light-surface-container flex items-center justify-center text-light-primary disabled:opacity-35 transition-opacity"
          >
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next navigation item"
            disabled={selectedIndex === PRIMARY_NAV_ITEMS.length - 1}
            onClick={() => stepIndex(1)}
            className="w-7 h-7 rounded-full border border-border-subtle bg-light-surface-container flex items-center justify-center text-light-primary disabled:opacity-35 transition-opacity"
          >
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        className="relative h-[190px] overflow-hidden select-none touch-pan-x"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-[76px] h-[38px] rounded-full bg-light-surface-container border border-border-subtle shadow-[inset_0_1px_2px_rgba(29,27,26,0.04)]"
        />

        <div
          className="picker-track relative z-10 flex flex-col items-center pt-[76px]"
          style={{ "--i": selectedIndex } as CSSProperties}
        >
          {PRIMARY_NAV_ITEMS.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            const isCurrentRoute = isActiveRoute(pathname, item.href);
            return (
              <button
                key={item.href}
                type="button"
                aria-current={isCurrentRoute ? "page" : undefined}
                onClick={() => handleSelectItem(idx, item.href)}
                className={cn(
                  "h-[38px] shrink-0 w-full flex items-center justify-center gap-2 rounded-full font-body text-body-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isSelected
                    ? "active text-light-primary font-semibold"
                    : "text-charcoal"
                )}
              >
                <span>{item.mobileLabel ?? item.label}</span>
                {isCurrentRoute ? (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-light-secondary shrink-0"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-light-surface via-light-surface/80 to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-light-surface via-light-surface/80 to-transparent z-20"
        />
      </div>

      <Link
        href="/contact"
        onClick={onNavigate}
        className="sm:hidden mt-1 w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-accent text-on-accent font-label text-label-lg hover:bg-light-primary transition-colors duration-200"
      >
        <span>Let&apos;s Connect</span>
      </Link>
    </nav>
  );
}
