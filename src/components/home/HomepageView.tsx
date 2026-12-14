"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { MarketCard } from "@/components/common/MarketCard";
import { PartnershipCTA } from "@/components/common/PartnershipCTA";
import { BusinessVerticalsCarousel } from "@/components/home/BusinessVerticalsCarousel";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { WhyMeralSection } from "@/components/home/WhyMeralSection";

const LazyWorldMap = dynamic(
  () => import("@/components/common/WorldMap").then((mod) => mod.WorldMap),
  {
    ssr: false,
    loading: () => (
      <div
        aria-label="Loading export markets map"
        className="w-full aspect-[2/1] rounded-card border border-border-subtle bg-light-surface-container animate-pulse"
      />
    ),
  }
);
import { HERO_MEDIA } from "@/data/site-content";
import type {
  BusinessVertical,
  LedgerPrinciple,
  Product,
  TradeMarket,
} from "@/types/content";

interface HomepageViewProps {
  verticals: BusinessVertical[];
  products: Product[];
  whyMeralPillars: LedgerPrinciple[];
  markets: TradeMarket[];
}

export function HomepageView({
  verticals,
  products,
  whyMeralPillars,
  markets,
}: HomepageViewProps) {
  return (
    <>
      {/* SECTION 1 — FULL-WIDTH CINEMATIC HERO SLIDER */}
      <HeroSlider />

      {/* SECTION 2 — WHAT WE DO (#FAF7F2) */}
      <section
        id="business"
        className="bg-light-surface py-14 sm:py-16 lg:py-24 border-b border-border-subtle overflow-x-clip"
      >
        <Container>
          <BusinessVerticalsCarousel verticals={verticals} />
        </Container>
      </section>

      {/* SECTION 4 — WHO WE ARE (#FFFFFF) */}
      <section
        id="about"
        className="bg-white py-14 sm:py-16 lg:py-24 border-b border-border-subtle"
      >
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-card border border-border-subtle bg-light-surface-container aspect-[4/5] shadow-[0_10px_30px_-12px_rgba(29,27,26,0.12)]">
              <Image
                src={HERO_MEDIA.about.src}
                alt={HERO_MEDIA.about.alt}
                width={HERO_MEDIA.about.width}
                height={HERO_MEDIA.about.height}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full object-cover object-[50%_40%]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              WHO WE ARE
            </p>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              Rooted in India. Connected to the World.
            </h2>
            <p className="font-body text-body-lg text-charcoal text-pretty max-w-prose">
              Headquartered in Kochi, Kerala—India’s historic maritime gateway—Meral Exports &amp; Imports Pvt. Ltd. is an international food trading house dedicated to bridging quality Indian produce with discerning global markets.
            </p>
            <p className="font-body text-body-md text-slate-muted text-pretty max-w-prose">
              We combine disciplined agricultural sourcing, curated domestic and international food brands, and dependable cross-border trade execution to serve institutional buyers, importers, and retail partners across continents.
            </p>
            <div className="pt-2">
              <a
                href="#business"
                className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary border-b-2 border-accent pb-1 hover:text-light-secondary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Discover Our Capabilities</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 5 — OUR PRODUCTS (#F0EAE1) */}
      <ProductShowcase products={products} />

      {/* SECTION 6 — WHY MERAL (#FAF7F2 + ShaderArt + Framed Tilt Cards) */}
      <WhyMeralSection pillars={whyMeralPillars} />

      {/* SECTION 7 — GLOBAL PRESENCE (#FFFFFF) */}
      <section id="global-presence" className="bg-white py-14 sm:py-16 lg:py-20">
        <Container className="flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-3.5 max-w-2xl">
              <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                GLOBAL PRESENCE
              </p>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
                From India. For the World.
              </h2>
              <p className="font-body text-body-md text-slate-muted text-pretty">
                Operating from our headquarters in Kochi, Kerala, Meral serves established international demand in the United Kingdom while actively developing strategic expansion across North America, Europe, and Oceania.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 rounded-full bg-light-surface border border-border-subtle px-4 py-2 self-start lg:self-end">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary inline-block" />
                <span className="font-label text-label-sm text-charcoal">
                  Active Market
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full border-[1.5px] border-accent bg-white inline-block" />
                <span className="font-label text-label-sm text-charcoal">
                  Planned Expansion
                </span>
              </div>
            </div>
          </div>

          <LazyWorldMap />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {markets.map((market) => (
              <MarketCard key={market.id} market={market} />
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 8 — PARTNER WITH MERAL (#00391C) */}
      <PartnershipCTA actionMode="modal" />
    </>
  );
}
