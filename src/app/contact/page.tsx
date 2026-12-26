import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileCheck2,
  Handshake,
  Mail,
  MapPin,
  Package,
  ShieldCheck,
  Ship,
} from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  buildWhatsAppHref,
  WhatsAppIcon,
} from "@/components/common/WhatsAppButton";
import { ContactRfqForm } from "@/components/contact/ContactRfqForm";
import { ScrollToRfqButton } from "@/components/contact/ScrollToRfqButton";
import { ShaderArt } from "@/components/ui/shader-art";
import { SITE_CONFIG } from "@/config/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Meral Exports — Wholesale RFQ & Export Trade Desk",
  description:
    "Request wholesale quotes, container availability, sample dispatches, and export documentation from Meral Exports & Imports Pvt. Ltd. in Kochi, Kerala, India.",
  path: "/contact",
  keywords: [
    "contact Meral Exports",
    "Indian food export RFQ",
    "wholesale Indian food inquiry",
    "Kochi food export desk",
  ],
});

const DIRECT_CHANNELS = [
  {
    id: "procurement",
    title: "Procurement & Export Sales",
    description:
      "Container availability, sample dispatches, product specifications, and institutional wholesale pricing.",
    email: SITE_CONFIG.emails.procurement,
    actionLabel: "Email Procurement Desk",
    icon: Package,
  },
  {
    id: "logistics",
    title: "Shipping & Documentation",
    description:
      "Bills of lading, certificates of origin, phytosanitary paperwork, and vessel dispatch scheduling.",
    email: SITE_CONFIG.emails.logistics,
    actionLabel: "Email Logistics Desk",
    icon: FileCheck2,
  },
  {
    id: "corporate",
    title: "Corporate Office",
    description:
      "General corporate correspondence, distribution partnerships, and strategic market-entry enquiries.",
    email: SITE_CONFIG.emails.general,
    actionLabel: "Email Corporate Office",
    icon: Building2,
  },
] as const;

const TRUST_CAPABILITIES = [
  {
    title: "Quality-Focused Sourcing",
    description:
      "Direct sourcing with vetted Indian producers and cold-chain units to maintain consistency across every lot.",
    icon: ShieldCheck,
  },
  {
    title: "Export Documentation Support",
    description:
      "Prepared commercial invoices, packing lists, certificates of origin, and destination-aligned compliance paperwork.",
    icon: ClipboardCheck,
  },
  {
    title: "International Logistics Coordination",
    description:
      "Coordinated reefer and dry container dispatches connected through Kochi and Vallarpadam port networks.",
    icon: Ship,
  },
  {
    title: "Dedicated Trade Assistance",
    description:
      "Responsive trade desk communication tailored to importer schedules, private label needs, and port destinations.",
    icon: Handshake,
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      {/* SECTION 1 — HERO SECTION */}
      <section className="relative overflow-hidden text-on-forest-deep border-b border-dark-outline-variant">
        <ShaderArt
          className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
          colors={{ base: "#00391C", accent: "#A64B2A", ink: "#F0C4A8" }}
          intensity={0.45}
          scale={1.2}
          speed={0.7}
        >
          <Container className="relative z-10">
            <div className="max-w-3xl flex flex-col gap-5 sm:gap-6">
              <p className="font-label text-label-md uppercase tracking-widest text-peach-light">
                Global Trade Desk · {SITE_CONFIG.headquarters}
              </p>
              <h1 className="font-display text-display-xl-mobile sm:text-[48px] sm:leading-[54px] lg:text-display-xl text-white text-balance">
                Let&apos;s Build Global Trade Together.
              </h1>
              <p className="font-body text-body-lg text-warm-sand text-pretty max-w-prose">
                Partner directly with our Kochi procurement and export operations team for container pricing, private-label production, and destination-ready food shipments for importers, distributors, and institutional buyers.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <ScrollToRfqButton
                  targetId="rfq-form"
                  variant="secondary"
                  withArrow
                >
                  Submit an RFQ
                </ScrollToRfqButton>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  title="Chat on WhatsApp"
                  className="inline-flex items-center justify-center w-[46px] h-[46px] rounded-md bg-[#1E8E5A] hover:bg-[#166E45] text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                </a>
              </div>
            </div>
          </Container>
        </ShaderArt>
      </section>

      {/* SECTION 2 — DIRECT TRADE CHANNELS */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-border-subtle">
        <Container className="flex flex-col gap-8 sm:gap-10">
          <SectionHeading
            eyebrow="Direct Trade Channels"
            title="Reach the Right Trade Desk"
            description="Direct email routing across procurement, export documentation, and corporate enquiries."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {DIRECT_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <article
                  key={channel.id}
                  className="group rounded-card border border-border-subtle bg-light-surface/60 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-light-primary/40 hover:shadow-[0_12px_28px_-12px_rgba(0,57,28,0.14)]"
                >
                  <div className="flex flex-col gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white border border-border-subtle flex items-center justify-center text-light-primary transition-colors duration-200 group-hover:border-light-primary/30 group-hover:bg-light-primary group-hover:text-white">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <div className="flex flex-col gap-2">
                      <h2 className="font-headline text-headline-md text-light-primary text-balance">
                        {channel.title}
                      </h2>
                      <p className="font-body text-body-sm text-slate-muted text-pretty">
                        {channel.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border-subtle flex flex-col gap-2">
                    <p className="font-body text-body-sm font-medium text-charcoal break-all">
                      {channel.email}
                    </p>
                    <a
                      href={`mailto:${channel.email}`}
                      className="inline-flex items-center gap-1.5 font-label text-label-md text-accent hover:text-light-primary transition-colors w-fit"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{channel.actionLabel}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SECTION 3 — STRUCTURED INTERNATIONAL TRADE RFQ FORM */}
      <section
        id="rfq-form"
        className="scroll-mt-20 py-14 sm:py-16 lg:py-24 bg-light-surface border-b border-border-subtle"
      >
        <Container>
          <div className="max-w-4xl mx-auto flex flex-col gap-8">
            <SectionHeading
              eyebrow="Request for Quotation"
              title="International Trade RFQ"
              description="Share your organization, product volume, and shipping destination so our trade team can prepare a structured quotation."
            />

            <div className="bg-white border border-border-subtle rounded-card p-6 sm:p-8 lg:p-10 shadow-[0_6px_24px_-10px_rgba(29,27,26,0.08)]">
              <ContactRfqForm />
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 4 — TRUST SECTION */}
      <section className="py-14 sm:py-16 lg:py-20 bg-light-surface-container border-b border-border-subtle">
        <Container className="flex flex-col gap-8 sm:gap-10">
          <SectionHeading
            eyebrow="Trade Capabilities"
            title="Your Partner in Global Sourcing"
            description="Disciplined procurement, export paperwork readiness, and responsive international buyer support from Kerala."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {TRUST_CAPABILITIES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-card border border-border-subtle bg-white p-6 flex flex-col gap-4 shadow-[0_2px_12px_-6px_rgba(29,27,26,0.06)]"
                >
                  <div className="w-10 h-10 rounded-xl bg-light-surface border border-border-subtle flex items-center justify-center text-light-primary shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-headline text-title-lg text-light-primary text-balance">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-slate-muted text-pretty">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SECTION 5 — HEADQUARTERS SECTION */}
      <section className="py-14 sm:py-16 lg:py-24 bg-white">
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <SectionHeading
              eyebrow="Corporate Headquarters"
              title="Operations Based in Kochi, Kerala"
              description="Strategically located near India’s southern maritime export gateway to coordinate frozen food processing, spice consolidation, and ocean freight dispatch."
            />

            <div className="rounded-card border border-border-subtle bg-light-surface p-6 flex flex-col gap-4 divide-y divide-border-subtle">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-title text-title-md text-charcoal">
                    {SITE_CONFIG.name}
                  </h3>
                  <p className="font-body text-body-sm text-slate-muted">
                    {SITE_CONFIG.officeAddress}
                  </p>
                  <p className="font-body text-body-sm text-slate-muted">
                    {SITE_CONFIG.headquarters} · Vallarpadam Port Corridor
                  </p>
                </div>
              </div>

              <div className="pt-4 flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-title text-title-md text-charcoal">
                    Business Hours
                  </h3>
                  <p className="font-body text-body-sm text-slate-muted">
                    {SITE_CONFIG.officeHours}
                  </p>
                </div>
              </div>

              <div className="pt-4 flex items-start gap-3.5">
                <Mail
                  className="w-5 h-5 text-light-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-title text-title-md text-charcoal">
                    Trade Desk Email
                  </h3>
                  <a
                    href={`mailto:${SITE_CONFIG.emails.general}`}
                    className="font-label text-label-md text-accent hover:text-light-primary transition-colors break-all"
                  >
                    {SITE_CONFIG.emails.general}
                  </a>
                </div>
              </div>

              <div className="pt-4 flex items-start gap-3.5">
                <WhatsAppIcon className="w-5 h-5 text-[#1E8E5A] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-title text-title-md text-charcoal">
                    WhatsApp Trade Desk
                  </h3>
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-md text-[#166E45] hover:text-light-primary transition-colors"
                  >
                    {SITE_CONFIG.whatsapp.display}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-md bg-light-primary text-white font-label text-label-lg hover:bg-light-secondary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <Button href="/global-presence" variant="outline" withArrow>
                View Global Trade Map
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-card border border-border-subtle bg-light-surface-container shadow-[0_10px_30px_-12px_rgba(29,27,26,0.12)]">
              <div className="aspect-[16/11] w-full">
                <iframe
                  title="Meral Exports & Imports Pvt. Ltd. — Office Location Map"
                  src={SITE_CONFIG.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="bg-forest-deep text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="font-label text-[11px] uppercase tracking-widest text-peach-light">
                    Verified Office Pin
                  </span>
                  <span className="font-headline text-title-md text-white">
                    {SITE_CONFIG.name}
                  </span>
                </div>
                <span className="font-label text-[11px] uppercase tracking-wider text-warm-sand/90 bg-white/10 border border-white/15 rounded-full px-3 py-1">
                  10.0335° N, 76.4481° E
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
