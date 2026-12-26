import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Snowflake, Sun } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { contentService } from "@/lib/content-service";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  type FaqItem,
} from "@/lib/seo";

const BUYER_FAQS: FaqItem[] = [
  {
    question: "What product categories does Meral Exports supply internationally?",
    answer:
      "Meral Exports supplies frozen South Indian specialties (meals, curries, snacks, sweets, grated coconut, tapioca, and vegetables under Taste n Pick) and dried products (68 traditional Indian dried snacks including murukku, banana chips, and mixtures, plus whole Kerala spices under Vanameya).",
  },
  {
    question: "Where are Meral Exports products sourced and dispatched from?",
    answer:
      "Meral Exports & Imports Pvt. Ltd. is headquartered in Kochi, Kerala, India, coordinating sourcing from vetted regional growers and certified processing units with consolidation and ocean or air dispatch from Kochi's maritime port.",
  },
  {
    question: "Does Meral Exports support both FCL and LCL wholesale shipments?",
    answer:
      "Yes. Our Kochi procurement and logistics desk coordinates consolidated Full Container Load (FCL) and Less-than-Container Load (LCL) shipments across frozen reefer and ambient dry-cargo lines for importers, wholesalers, and retail buyers.",
  },
  {
    question: "How do international buyers request product specifications, samples, or an RFQ?",
    answer:
      "Importers and distributors can submit a wholesale inquiry through the Contact page or email procurement@meralexports.com to confirm pack formats, container availability, sample dispatches, and destination-specific export documentation.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Indian Food Export Categories — Frozen Foods, Dried Snacks & Spices",
  description:
    "Explore Meral Exports' international food export categories from Kochi, Kerala: cold-chain frozen Indian foods, traditional dried snacks, and whole Kerala spices.",
  path: "/products",
  image: {
    url: "/images/categories/cat_frozen_products.jpg",
    width: 896,
    height: 1200,
    alt: "Meral Exports frozen and dried Indian food categories",
  },
  keywords: [
    "Indian food export categories",
    "frozen food exporters India",
    "dried food exporters India",
    "wholesale Indian food products",
  ],
});

export default async function ProductsPage() {
  const categories = await contentService.getCategories();

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
          buildFaqJsonLd(BUYER_FAQS),
        ]}
      />
      {/* SECTION 1 — EDITORIAL HERO (#FAF7F2) */}
      <section className="pt-28 pb-16 lg:pt-32 lg:pb-20 bg-light-surface border-b border-border-subtle">
        <Container className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              International Product Portfolio · Kochi, Kerala
            </p>
            <h1 className="font-display text-display-xl-mobile sm:text-[48px] sm:leading-[54px] lg:text-display-xl text-light-primary text-balance">
              Explore Our Products
            </h1>
          </div>
          <p className="font-body text-body-lg text-slate-muted text-pretty max-w-xl">
            From carefully preserved frozen selections to naturally processed dried ingredients, discover quality products sourced for global markets.
          </p>
        </Container>
      </section>

      {/* SECTION 2 — TWO DOMINANT CATEGORY WORLDS (#F0EAE1) */}
      <section
        aria-label="Product Category Worlds"
        className="bg-light-surface-container border-b border-border-subtle"
      >
        <Container className="py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {categories.map((cat) => {
              const isFrozen = cat.slug === "frozen";

              return (
                <Link
                  key={cat.slug}
                  href={`/products/catalog?category=${cat.catalogFilterKey}`}
                  className="group relative min-h-[54vh] sm:min-h-[62vh] lg:min-h-[70vh] rounded-card overflow-hidden bg-forest-deep border border-border-subtle flex flex-col justify-between shadow-[0_12px_32px_-14px_rgba(0,57,28,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(0,57,28,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Image
                    src={cat.image.src}
                    alt={cat.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                    className="object-cover object-[50%_45%] transition-transform duration-500 ease-surface-enter group-hover:scale-[1.04]"
                  />

                  {/* Temperature-tuned bottom scrim keeping top photography bright & distinct */}
                  <div
                    className={
                      isFrozen
                        ? "absolute inset-0 bg-gradient-to-t from-[#002820] from-30% via-[#00391C]/82 via-55% to-black/15 transition-opacity duration-200 group-hover:opacity-95"
                        : "absolute inset-0 bg-gradient-to-t from-[#2A160D] from-30% via-[#3A1E12]/82 via-55% to-black/15 transition-opacity duration-200 group-hover:opacity-95"
                    }
                    aria-hidden="true"
                  />

                  {/* Top Instant Visual Identifier Pill */}
                  <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex items-center justify-between gap-3">
                    <span
                      className={
                        isFrozen
                          ? "inline-flex items-center gap-2 rounded-full bg-[#F1F8F6]/95 px-4 py-2 font-label text-label-md uppercase tracking-widest text-[#00391C] border border-white/80 shadow-md backdrop-blur-xs"
                          : "inline-flex items-center gap-2 rounded-full bg-[#FFF5EB]/95 px-4 py-2 font-label text-label-md uppercase tracking-widest text-[#8C3B1E] border border-[#F0C4A8] shadow-md backdrop-blur-xs"
                      }
                    >
                      {isFrozen ? (
                        <Snowflake className="w-4 h-4 text-[#1D6C3F] shrink-0" aria-hidden="true" />
                      ) : (
                        <Sun className="w-4 h-4 text-[#A64B2A] shrink-0" aria-hidden="true" />
                      )}
                      <span>{isFrozen ? "Frozen" : "Dried"}</span>
                    </span>

                    <span className="inline-flex items-center rounded-full bg-black/35 backdrop-blur-xs border border-white/20 px-3.5 py-1.5 font-label text-label-sm uppercase tracking-widest text-white">
                      {cat.subtitle}
                    </span>
                  </div>

                  {/* Bottom Editorial Content */}
                  <div className="relative z-10 p-6 sm:p-8 lg:p-10 pt-0 flex flex-col gap-3.5">
                    <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-white text-balance">
                      {isFrozen ? "Frozen Products" : "Dried Products"}
                    </h2>

                    <p
                      className={
                        isFrozen
                          ? "font-headline text-headline-md text-[#C9F0E4] text-balance"
                          : "font-headline text-headline-md text-peach-light text-balance"
                      }
                    >
                      {cat.title}
                    </p>

                    <p className="font-body text-body-md text-warm-sand text-pretty max-w-prose">
                      {cat.description}
                    </p>

                    <div className="pt-2">
                      <span
                        className={
                          isFrozen
                            ? "inline-flex items-center gap-3 min-h-[46px] px-6 py-3 rounded-md bg-white text-[#00391C] font-label text-label-lg transition-colors duration-200 group-hover:bg-[#C9F0E4] group-hover:text-[#002820]"
                            : "inline-flex items-center gap-3 min-h-[46px] px-6 py-3 rounded-md bg-accent text-on-accent font-label text-label-lg transition-colors duration-200 group-hover:bg-white group-hover:text-[#2A160D]"
                        }
                      >
                        <span>{cat.ctaLabel}</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SECTION 3 — BUYER FAQ FOR INTERNATIONAL IMPORTERS (#FAF7F2) */}
      <section className="py-16 lg:py-20 bg-light-surface border-b border-border-subtle">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              International Buyer Guide
            </p>
            <h2 className="font-headline text-headline-lg text-light-primary">
              Frequently Asked Sourcing &amp; Export Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUYER_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="rounded-card border border-border-subtle bg-white p-6 flex flex-col gap-2.5"
              >
                <h3 className="font-headline text-headline-sm text-light-primary">
                  {faq.question}
                </h3>
                <p className="font-body text-body-sm text-slate-muted text-pretty">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 4 — PROCUREMENT GUIDANCE BAR (#FFFFFF) */}
      <section className="py-16 lg:py-20 bg-white border-b border-border-subtle">
        <Container className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-primary">
              Looking for Mixed Containers or Private Label Sourcing?
            </h2>
            <p className="font-body text-body-md text-slate-muted text-pretty">
              Our Kochi procurement desk coordinates consolidated FCL and LCL shipments across both frozen and dried product lines for institutional buyers.
            </p>
          </div>
          <div className="shrink-0">
            <Button href="/contact" variant="outline" withArrow>
              Request Trade Quotation
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
