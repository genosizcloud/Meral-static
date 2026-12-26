"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import { CategoryTabs, type TabOption } from "@/components/common/CategoryTabs";
import { Container } from "@/components/common/Container";
import { useInquiryModal } from "@/components/common/InquiryModal";
import { MarketCard } from "@/components/common/MarketCard";
import { PartnershipCTA } from "@/components/common/PartnershipCTA";
import { HERO_MEDIA } from "@/data/site-content";
import { cn } from "@/lib/utils";
import type { SupplyChainCapability, TradeMarket } from "@/types/content";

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

type MarketFilter = "all" | "active" | "expansion";

const MARKET_TABS: TabOption<MarketFilter>[] = [
  { value: "all", label: "All Markets" },
  { value: "active", label: "Active Operations" },
  { value: "expansion", label: "Target Expansion" },
];

interface GlobalLogisticsClientProps {
  markets: TradeMarket[];
  capabilities: SupplyChainCapability[];
}

export function GlobalLogisticsClient({
  markets,
  capabilities,
}: GlobalLogisticsClientProps) {
  const [marketFilter, setMarketFilter] = useState<MarketFilter>("all");
  const { openInquiryModal } = useInquiryModal();

  const visibleMarkets = markets.filter(
    (m) => marketFilter === "all" || m.status === marketFilter
  );

  return (
    <>
      {/* FULL-BLEED LOGISTICS HERO */}
      <section className="relative w-full min-h-[75vh] sm:min-h-[82vh] lg:min-h-[88vh] flex items-center bg-forest-deep overflow-hidden border-b border-dark-outline-variant/40">
        <Image
          src={HERO_MEDIA.logistics.src}
          alt={HERO_MEDIA.logistics.alt}
          width={HERO_MEDIA.logistics.width}
          height={HERO_MEDIA.logistics.height}
          sizes="100vw"
          priority
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-forest-deep/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-forest-deep/94 lg:via-forest-deep/80 lg:to-forest-deep/35"
          aria-hidden="true"
        />

        <Container className="relative z-10 pt-28 pb-20 lg:pt-32 lg:pb-28">
          <div className="max-w-2xl flex flex-col gap-6">
            <p className="font-label text-label-md uppercase tracking-widest text-peach-light">
              GLOBAL LOGISTICS &amp; SHIPPING
            </p>
            <h1 className="font-display text-display-xl-mobile sm:text-[48px] sm:leading-[54px] lg:text-display-xl text-white text-balance">
              From Kochi. To Global Ports.
            </h1>
            <p className="font-body text-body-lg text-warm-sand text-pretty max-w-prose">
              Coordinating international food exports, global sourcing, and cold-chain distribution from Kerala’s maritime gateway to destination markets worldwide.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Button href="#global-map" variant="secondary">
                Explore Trade Routes
              </Button>

              <Button
                variant="outline-light"
                withArrow
                onClick={() => openInquiryModal()}
              >
                Discuss Shipping
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* INTERNATIONAL TRADE NETWORK & MAP (#FFFFFF) */}
      <section
        id="global-map"
        className="bg-white py-20 lg:py-24 border-b border-border-subtle"
      >
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-4 max-w-2xl">
              <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                TRADE CORRIDORS
              </p>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
                From India. For the World.
              </h2>
              <p className="font-body text-body-md text-slate-muted text-pretty">
                Meral operates established export channels into the United Kingdom while building strategic distribution partnerships across Canada, Australia, the United States, and Germany.
              </p>
            </div>

            <CategoryTabs
              ariaLabel="Filter trade markets"
              options={MARKET_TABS}
              activeValue={marketFilter}
              onChange={setMarketFilter}
            />
          </div>

          <LazyWorldMap dataset={undefined} statusFilter={marketFilter} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {visibleMarkets.map((market) => (
              <MarketCard key={market.id} market={market} />
            ))}
          </div>
        </Container>
      </section>

      {/* SHIPPING & SUPPLY CHAIN CAPABILITIES (#FAF7F2) */}
      <section className="bg-light-surface py-20 lg:py-24 border-b border-border-subtle">
        <Container className="flex flex-col gap-12 lg:gap-14">
          <div className="max-w-2xl flex flex-col gap-4">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              SUPPLY CHAIN DISCIPLINE
            </p>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              Structured Execution Across Every Mile.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {capabilities.map((cap) => (
              <article
                key={cap.id}
                className="group bg-white rounded-card overflow-hidden border border-border-subtle flex flex-col justify-between h-full shadow-[0_4px_18px_-6px_rgba(29,27,26,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(0,57,28,0.12)]"
              >
                <div className="p-3 pb-0">
                  <div className="overflow-hidden rounded-xl aspect-[4/3] bg-light-surface-container">
                    <Image
                      src={cap.image.src}
                      alt={cap.image.alt}
                      width={cap.image.width}
                      height={cap.image.height}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className={cn(
                        "w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-400 ease-surface-enter",
                        cap.id === "origin-consolidation"
                          ? "object-[50%_38%]"
                          : cap.id === "cross-border-fulfillment"
                            ? "object-[50%_20%]"
                            : "object-center"
                      )}
                    />
                  </div>
                </div>
                <div className="p-7 pt-5 flex flex-col gap-4 flex-1 justify-between">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-headline text-headline-lg text-light-primary">
                      {cap.title}
                    </h3>
                    <p className="font-body text-body-md text-slate-muted text-pretty">
                      {cap.description}
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-border-subtle">
                    <button
                      type="button"
                      onClick={() =>
                        openInquiryModal({
                          subject: `Logistics — ${cap.title}`,
                        })
                      }
                      className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-accent transition-colors duration-200 cursor-pointer"
                    >
                      <span>Inquire Now</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <PartnershipCTA actionMode="modal" withShader />
    </>
  );
}
