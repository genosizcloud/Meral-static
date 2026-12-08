"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { DesktopNavLinks, MobileNavLinks } from "@/components/navigation/NavLinks";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    let ticking = false;

    const updateScrollState = () => {
      const currentY = window.scrollY;
      const lastY = lastScrollYRef.current;
      const delta = currentY - lastY;

      if (currentY <= 64) {
        setHiddenOnScroll(false);
        lastScrollYRef.current = Math.max(0, currentY);
      } else if (Math.abs(delta) >= 6) {
        setHiddenOnScroll(delta > 0);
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
        "sticky top-0 z-50 bg-light-surface/95 backdrop-blur-md border-b border-border-subtle transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] will-change-transform motion-reduce:transition-none",
        isHeaderHidden ? "-translate-y-full pointer-events-none" : "translate-y-0"
      )}
    >
      <Container className="py-3 sm:py-3.5 flex items-center justify-between gap-4 lg:gap-6">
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
            className="h-9 sm:h-11 w-auto object-contain mix-blend-multiply"
          />
        </Link>

        <DesktopNavLinks />

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <Button
              href="/contact"
              variant="secondary"
              className="rounded-full min-h-[40px] px-5 py-2"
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
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-subtle bg-white text-light-primary hover:bg-light-surface-container focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {mobileOpen ? (
        <MobileNavLinks onNavigate={() => setMobileOpen(false)} />
      ) : null}
    </header>
  );
}
