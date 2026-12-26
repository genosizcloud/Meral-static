"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { Button } from "@/components/common/Button";
import { CategoryTabs, type TabOption } from "@/components/common/CategoryTabs";
import { Container } from "@/components/common/Container";
import { PartnershipCTA } from "@/components/common/PartnershipCTA";
import { ShaderArt } from "@/components/ui/shader-art";
import type { BlogPost } from "@/types/content";

type BlogTopicFilter = "all" | BlogPost["topic"];

const BLOG_TABS: TabOption<BlogTopicFilter>[] = [
  { value: "all", label: "All Insights" },
  { value: "spices", label: "Spices & Provenance" },
  { value: "documentation", label: "Export Documentation" },
  { value: "seafood", label: "Cold-Chain Logistics" },
];

interface BlogClientProps {
  posts: BlogPost[];
}

export function BlogClient({ posts }: BlogClientProps) {
  const [topic, setTopic] = useState<BlogTopicFilter>("all");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePost]);

  const visiblePosts = posts.filter(
    (p) => topic === "all" || p.topic === topic
  );

  return (
    <>
      {/* SECTION 1 — EDITORIAL HEADER (#F5F0E8 + ShaderArt) */}
      <section className="relative overflow-hidden border-b border-border-subtle">
        <ShaderArt
          className="relative pt-28 pb-16 lg:pt-32 lg:pb-20"
          colors={{ base: "#F5F0E8", accent: "#1D6C3F", ink: "#00391C" }}
          intensity={0.35}
          scale={1.4}
          speed={0.65}
        >
          <Container className="relative z-10 flex flex-col gap-6">
            <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Meral Trade Journal · Kochi, Kerala
            </p>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h1 className="font-display text-display-xl-mobile sm:text-[48px] sm:leading-[54px] lg:text-display-xl text-light-primary text-balance max-w-3xl">
                Trade Insights &amp; Export Briefings.
              </h1>
              <p className="font-body text-body-lg text-slate-muted text-pretty max-w-md">
                Field notes on Kerala spice provenance, customs documentation, and temperature-controlled food logistics.
              </p>
            </div>

            <div className="pt-4">
              <CategoryTabs
                ariaLabel="Blog categories"
                options={BLOG_TABS}
                activeValue={topic}
                onChange={setTopic}
              />
            </div>
          </Container>
        </ShaderArt>
      </section>

      {/* SECTION 2 — FEATURED & ARTICLE CARDS (#F0EAE1) */}
      <section className="py-20 lg:py-24 bg-light-surface-container border-b border-border-subtle">
        <Container className="flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {visiblePosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-card overflow-hidden border border-border-subtle flex flex-col justify-between h-full shadow-[0_4px_18px_-6px_rgba(29,27,26,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(0,57,28,0.12)]"
              >
                <div className="p-3 pb-0">
                  <div className="overflow-hidden rounded-xl aspect-[4/3] bg-light-surface-container">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      width={post.image.width}
                      height={post.image.height}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-400 ease-surface-enter"
                    />
                  </div>
                </div>
                <div className="p-6 pt-5 flex flex-col gap-4 flex-1 justify-between">
                  <div className="flex flex-col gap-3">
                    <span className="font-label text-label-sm uppercase tracking-widest text-accent">
                      {post.topicLabel}
                    </span>
                    <h2 className="font-headline text-headline-lg text-light-primary text-balance">
                      {post.title}
                    </h2>
                    <p className="font-body text-body-md text-slate-muted text-pretty">
                      {post.summary}
                    </p>
                    <p className="font-body text-body-sm text-charcoal text-pretty border-t border-border-subtle pt-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <footer className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-accent transition-colors duration-200"
                    >
                      <span>Read Full Briefing</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="font-label text-label-sm text-slate-muted hover:text-light-primary underline underline-offset-4 cursor-pointer"
                    >
                      Quick View
                    </button>
                  </footer>
                </div>
              </article>
            ))}
          </div>

          <p className="font-body text-body-sm text-slate-muted">
            Note: Briefings displayed above are local reference entries configured for the trade journal layout; live editorial articles will be connected via CMS in a later phase.
          </p>
        </Container>
      </section>

      {/* SECTION 3 — IMPORT CHECKLIST CTA (#00391C + ShaderArt) */}
      <PartnershipCTA
        id="compliance-cta"
        actionMode="link"
        href="/contact"
        withShader
        eyebrow="Destination Compliance Support"
        title="Need a Tailored Import Documentation Checklist?"
        description="Request a country- and product-specific documentation checklist or cold-chain specification sheet directly from our Kochi trade desk."
        buttonLabel="Request Checklist & Quote"
      />

      {/* FULL ARTICLE READER MODAL */}
      {activePost ? (
        <div
          id="article-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/80 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePost(null);
          }}
        >
          <div className="bg-light-surface text-light-on-surface border border-border-subtle rounded-card max-w-2xl w-full p-6 sm:p-8 flex flex-col gap-6 max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
              <div>
                <p className="font-label text-label-sm uppercase tracking-widest text-accent">
                  {activePost.topicLabel} · Reference Briefing
                </p>
                <h3
                  id="article-modal-title"
                  className="font-display text-display-md-mobile text-light-primary mt-1"
                >
                  {activePost.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article dialog"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-border-subtle bg-white text-light-primary hover:bg-light-surface-container shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-body-lg text-charcoal">
              {activePost.summary}
            </p>

            <div className="font-body text-body-md text-slate-muted flex flex-col gap-4 leading-relaxed">
              {activePost.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-border-subtle flex items-center justify-end gap-4">
              <Button href="/contact" variant="secondary" withArrow>
                Contact Trade Desk
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
