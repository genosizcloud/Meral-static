"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/common/Button";
import { DesktopNavLinks, MobileNavLinks } from "@/components/navigation/NavLinks";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    let ticking = false;

    const updateScrollState = () => {
      const currentY = Math.max(0, window.scrollY);
      const lastY = lastScrollYRef.current;
      const delta = currentY - lastY;

      setIsScrolled(currentY > 12);

      if (currentY <= 72) {
        setHiddenOnScroll(false);
        lastScrollYRef.current = currentY;
      } else if (delta > 28) {
        setHiddenOnScroll(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -20) {
        setHiddenOnScroll(false);
        lastScrollYRef.current = currentY;
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollState);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHeaderHidden = hiddenOnScroll && !mobileOpen;

  return (
    <header
      onFocusCapture={() => setHiddenOnScroll(false)}
      className={cn(
        "fixed top-0 inset-x-0 z-50 px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3.5 pb-1 pointer-events-none transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] will-change-transform motion-reduce:transition-none",
        isHeaderHidden ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div
        className={cn(
          "liquid-glass-header pointer-events-auto mx-auto w-full max-w-7xl transition-[border-radius,box-shadow,background] duration-300",
          mobileOpen
            ? "rounded-2xl liquid-glass-header-scrolled liquid-glass-header-open"
            : "rounded-2xl lg:rounded-full",
          isScrolled ? "liquid-glass-header-scrolled" : ""
        )}
      >
        <div className="relative z-10 px-4 sm:px-6 lg:px-7 py-2.5 sm:py-3 flex items-center justify-between gap-4 lg:gap-6">
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            aria-label="Meral Exports & Imports Home"
          >
            <Image
              src={SITE_CONFIG.logo.src}
              alt={SITE_CONFIG.logo.alt}
              width={SITE_CONFIG.logo.width}
              height={SITE_CONFIG.logo.height}
              sizes="(max-width: 640px) 100px, 130px"
              priority
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          <DesktopNavLinks />

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <Button
                href="/contact"
                variant="secondary"
                className="rounded-full min-h-[40px] px-5 py-2 shadow-[0_6px_16px_-6px_rgba(166,75,42,0.45),inset_0_1px_0_rgba(255,255,255,0.28)]"
              >
                Let&apos;s Connect
              </Button>
            </div>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/75 bg-white/60 backdrop-blur-sm text-light-primary hover:bg-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <MobileNavLinks onNavigate={() => setMobileOpen(false)} />
        ) : null}
      </div>
    </header>
  );
}
