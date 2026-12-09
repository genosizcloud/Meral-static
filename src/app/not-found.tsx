import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Meral Exports.",
};

export default function NotFound() {
  return (
    <section className="pt-32 pb-20 sm:pt-36 sm:pb-28 bg-light-surface border-b border-border-subtle">
      <Container className="max-w-2xl text-center flex flex-col items-center gap-6">
        <p className="font-label text-label-md uppercase tracking-widest text-accent">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-primary text-balance">
          We Could Not Locate That Page.
        </h1>
        <p className="font-body text-body-md text-slate-muted text-pretty">
          The page or product route you requested may have moved. Explore our product universe, complete export catalogue, or return home.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-md bg-light-primary text-white font-label text-label-lg hover:bg-light-secondary transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/products/catalog"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-md border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-primary hover:text-white transition-colors"
          >
            <span>Explore Catalogue</span>
          </Link>
          <Link
            href="/our-brands"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-md border border-border-subtle bg-white text-charcoal font-label text-label-lg hover:border-light-primary transition-colors"
          >
            <span>Our Brands</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
