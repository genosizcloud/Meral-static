import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Building2, Globe, Package } from "lucide-react";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { PartnershipCTA } from "@/components/common/PartnershipCTA";
import { HERO_MEDIA, BUYER_SEGMENTS, FACILITY_GALLERY } from "@/data/site-content";
import { contentService } from "@/lib/content-service";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import type { OperationalPractice } from "@/types/content";

export const metadata: Metadata = buildPageMetadata({
  title: "About Meral Exports — Kochi, Kerala Food Export Partner",
  description:
    "Learn about Meral Exports & Imports Pvt. Ltd. in Kochi, Kerala—connecting Indian growers and certified food processors with global wholesale and retail buyers.",
  path: "/about",
  image: {
    url: HERO_MEDIA.about.src,
    width: HERO_MEDIA.about.width,
    height: HERO_MEDIA.about.height,
    alt: HERO_MEDIA.about.alt,
  },
  keywords: [
    "Meral Exports",
    "food export company in Kerala",
    "Kochi food exporters",
    "Indian food sourcing partner",
  ],
});

const PRACTICE_ICONS: Record<OperationalPractice["icon"], typeof Globe> = {
  public: Globe,
  verified: BadgeCheck,
  inventory_2: Package,
  apartment: Building2,
};

export default async function AboutPage() {
  const [principles, practices] = await Promise.all([
    contentService.getAboutPrinciples(),
    contentService.getOperationalPractices(),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      {/* SECTION 1 — EDITORIAL HERO */}
      <section className="relative w-full min-h-[54vh] sm:min-h-[62vh] lg:min-h-[68vh] flex items-center bg-forest-deep overflow-hidden border-b border-dark-outline-variant/40">
        <Image
          src={HERO_MEDIA.about.src}
          alt="Kerala agricultural spice warehouse and grading facility"
          width={HERO_MEDIA.about.width}
          height={HERO_MEDIA.about.height}
          sizes="100vw"
          priority
          className="absolute inset-0 w-full h-full object-cover object-[50%_42%]"
        />
        <div
          className="absolute inset-0 bg-forest-deep/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-forest-deep/94 lg:via-forest-deep/82 lg:to-forest-deep/35"
          aria-hidden="true"
        />

        <Container className="relative z-10 pt-28 pb-20 lg:pt-32 lg:pb-24">
          <div className="max-w-3xl flex flex-col gap-6">
            <p className="font-label text-label-md uppercase tracking-widest text-peach-light">
              About Meral Group · Kochi, Kerala
            </p>
            <h1 className="font-display text-display-xl-mobile sm:text-[48px] sm:leading-[54px] lg:text-display-xl text-white text-balance">
              A Legacy of Agricultural Provenance &amp; Transparent Trade.
            </h1>
            <p className="font-body text-body-lg text-warm-sand text-pretty max-w-prose">
              Meral Exports &amp; Imports Pvt. Ltd. is the international food trade arm of the Meral Group, connecting agricultural producers with wholesale markets around the world.
            </p>
          </div>
        </Container>
      </section>

      {/* SECTION 2 — PROVENANCE & GROUP OVERVIEW (#FFFFFF) */}
      <section className="py-20 lg:py-24 bg-white border-b border-border-subtle">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Corporate Mandate
            </p>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              Bridging Producers &amp; Global Wholesale Buyers.
            </h2>
            <p className="font-body text-body-lg text-charcoal text-pretty max-w-prose">
              Headquartered in Kochi, Kerala, Meral Exports &amp; Imports Pvt. Ltd. operates as a disciplined international trading partner built on direct grower relationships, traceable sourcing, and dependable cross-border execution.
            </p>
            <p className="font-body text-body-md text-slate-muted text-pretty max-w-prose">
              From whole agricultural commodities and aromatic Kerala spices to curated consumer food brands like Taste n Pick and Vanameya, our focus remains singular: consistent product quality backed by reliable contracts and clear trade documentation.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-card overflow-hidden border border-border-subtle bg-light-surface-container aspect-[4/3] shadow-[0_10px_30px_-12px_rgba(29,27,26,0.1)]">
              <Image
                src="/images/products/prod_spices_produce.jpg"
                alt="Graded Indian spices and agricultural produce prepared for export"
                width={1200}
                height={896}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 3 — CORE TRADE PRINCIPLES (#F0EAE1) */}
      <section className="py-20 lg:py-24 bg-light-surface-container border-b border-border-subtle">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-28">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Our Standards
            </p>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              Built on Consistency &amp; Accountability.
            </h2>
            <p className="font-body text-body-md text-slate-muted text-pretty">
              Every contract is structured to protect product integrity from farm-gate procurement to destination port clearance.
            </p>
          </div>

          <div className="lg:col-span-8 bg-white rounded-card border border-border-subtle px-6 sm:px-8 divide-y divide-border-subtle shadow-[0_4px_18px_-6px_rgba(29,27,26,0.06)]">
            {principles.map((item) => (
              <div
                key={item.title}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <h3 className="md:col-span-5 font-headline text-headline-lg text-light-primary">
                  {item.title}
                </h3>
                <p className="md:col-span-7 font-body text-body-md text-slate-muted text-pretty">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 4 — OPERATIONAL PRACTICES (2x2 GRID, #FAF7F2) */}
      <section className="py-20 lg:py-24 bg-light-surface border-b border-border-subtle">
        <Container className="flex flex-col gap-12">
          <div className="max-w-2xl flex flex-col gap-4">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Operational Discipline
            </p>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              How We Execute International Trade.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {practices.map((practice) => {
              const Icon = PRACTICE_ICONS[practice.icon];
              return (
                <article
                  key={practice.id}
                  className="bg-white border border-border-subtle rounded-card p-7 sm:p-8 flex flex-col gap-5 h-full shadow-[0_4px_18px_-6px_rgba(29,27,26,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-10px_rgba(0,57,28,0.1)]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-light-surface border border-border-subtle flex items-center justify-center text-light-primary shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-headline text-headline-lg text-light-primary">
                      {practice.title}
                    </h3>
                    <p className="font-body text-body-md text-slate-muted text-pretty">
                      {practice.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SECTION 5 — GLOBAL BUYER CHANNELS & PROCESSING READINESS (#FFFFFF) */}
      <section className="py-16 lg:py-24 bg-white border-b border-border-subtle">
        <Container className="flex flex-col gap-14">
          <div className="flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-3">
              <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Global Trade Channels
              </p>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
                Who We Supply Worldwide.
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {BUYER_SEGMENTS.map((segment) => (
                <div
                  key={segment.id}
                  className="bg-light-surface border border-border-subtle rounded-xl p-4 flex flex-col items-center text-center gap-3"
                >
                  <Image
                    src={segment.icon}
                    alt={segment.label}
                    width={44}
                    height={44}
                    className="w-11 h-11 object-contain"
                  />
                  <span className="font-label text-[11px] leading-tight text-charcoal">
                    {segment.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8 pt-6 border-t border-border-subtle">
            <div className="max-w-2xl flex flex-col gap-3">
              <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Production &amp; Processing
              </p>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-light-primary text-balance">
                Hygienic Preparation &amp; Export Scaling.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FACILITY_GALLERY.map((item) => (
                <figure
                  key={item.id}
                  className="bg-light-surface border border-border-subtle rounded-card overflow-hidden p-2.5 flex flex-col gap-2.5"
                >
                  <div className="overflow-hidden rounded-xl aspect-[10/7] bg-light-surface-container">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={400}
                      height={284}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="px-2 pb-1 font-label text-label-sm text-light-primary">
                    {item.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <PartnershipCTA
        actionMode="link"
        href="/contact"
        withShader
        title="Let’s Build Global Opportunities Together."
        description="Connect with our procurement and export desk in Kochi to discuss product specifications, sample dispatches, or long-term supply contracts."
        buttonLabel="Contact Global Trade Desk"
      />
    </>
  );
}
