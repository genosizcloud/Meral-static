import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { PartnershipCTA } from "@/components/common/PartnershipCTA";
import { contentService } from "@/lib/content-service";
import {
  buildBlogPostingJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await contentService.getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await contentService.getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return buildPageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
    type: "article",
    image: {
      url: post.image.src,
      width: post.image.width,
      height: post.image.height,
      alt: post.image.alt,
    },
    keywords: [
      post.topicLabel,
      "Indian food exports",
      "Meral Exports trade insights",
    ],
  });
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    contentService.getBlogPostBySlug(slug),
    contentService.getBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const otherPosts = allPosts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Trade Insights", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          buildBlogPostingJsonLd(post),
        ]}
      />

      <article className="pt-28 pb-16 lg:pt-32 lg:pb-24 bg-light-surface border-b border-border-subtle">
        <Container className="max-w-4xl flex flex-col gap-8">
          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-wider text-light-secondary hover:text-light-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Trade Insights</span>
            </Link>
          </div>

          <header className="flex flex-col gap-4">
            <p className="font-label text-label-md uppercase tracking-widest text-accent">
              {post.topicLabel}
            </p>
            <h1 className="font-display text-display-lg-mobile sm:text-[44px] sm:leading-[50px] lg:text-display-lg text-light-primary text-balance">
              {post.title}
            </h1>
            <p className="font-body text-body-lg text-slate-muted text-pretty">
              {post.summary}
            </p>
          </header>

          <div className="overflow-hidden rounded-card border border-border-subtle bg-light-surface-container aspect-[16/9]">
            <Image
              src={post.image.src}
              alt={post.image.alt}
              width={post.image.width}
              height={post.image.height}
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-5">
            {post.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="font-body text-body-lg text-charcoal leading-relaxed text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-4 border-t border-border-subtle flex flex-wrap gap-4">
            <Button href="/contact" variant="secondary" withArrow>
              Request Export Documentation &amp; RFQ
            </Button>
            <Button href="/products/catalog" variant="outline">
              Explore Export Catalog
            </Button>
          </div>
        </Container>
      </article>

      {otherPosts.length > 0 ? (
        <section className="py-14 lg:py-16 bg-light-surface-container border-b border-border-subtle">
          <Container className="max-w-4xl flex flex-col gap-6">
            <h2 className="font-headline text-headline-md text-light-primary">
              More Trade Briefings
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {otherPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="rounded-card border border-border-subtle bg-white p-6 flex flex-col gap-2 hover:border-light-primary transition-colors"
                >
                  <span className="font-label text-label-sm uppercase tracking-wider text-accent">
                    {related.topicLabel}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-primary">
                    {related.title}
                  </h3>
                  <p className="font-body text-body-sm text-slate-muted">
                    {related.summary}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <PartnershipCTA
        actionMode="link"
        href="/contact"
        eyebrow="Trade Desk"
        title="Ready to Source from Kochi, Kerala?"
        description="Connect with our procurement and documentation team for product specifications and shipment scheduling."
        buttonLabel="Contact Trade Desk"
      />
    </>
  );
}
