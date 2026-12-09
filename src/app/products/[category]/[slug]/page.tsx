import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductDetailGallery } from "@/components/products/ProductDetailGallery";
import { contentService } from "@/lib/content-service";

interface ProductDetailPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  const products = await contentService.getProducts();
  return products.map((product) => ({
    category: product.category,
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { category, slug } = await params;
  const product = await contentService.getProductBySlug(category, slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { category, slug } = await params;
  const product = await contentService.getProductBySlug(category, slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="pt-28 pb-14 lg:pt-32 lg:pb-24 bg-light-surface border-b border-border-subtle">
      <Container>
        <div className="bg-white rounded-card border border-border-subtle p-6 sm:p-10 shadow-[0_6px_24px_-8px_rgba(29,27,26,0.08)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <ProductDetailGallery
              mainImage={product.image}
              galleryImages={product.galleryImages}
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <SectionHeading
              as="h1"
              eyebrow={product.categoryLabel}
              title={product.name}
              description={product.description}
            />

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-light-surface border border-border-subtle px-4 py-1.5 font-label text-label-sm uppercase tracking-widest text-slate-muted">
              <span>{product.exportStatus}</span>
              <span aria-hidden="true">·</span>
              <span>Brand: {product.brandName}</span>
            </div>

            {product.specifications ? (
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-light-surface border border-border-subtle p-5">
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
                    Classification
                  </dt>
                  <dd className="font-body text-body-sm text-charcoal mt-1">
                    {product.specifications.classification}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
                    Dispatch Origin
                  </dt>
                  <dd className="font-body text-body-sm text-charcoal mt-1">
                    {product.specifications.origin}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-label text-[11px] uppercase tracking-wider text-light-secondary">
                    Packaging &amp; Format
                  </dt>
                  <dd className="font-body text-body-sm text-slate-muted mt-1">
                    {product.specifications.packagingNote}
                  </dd>
                </div>
              </dl>
            ) : null}

            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/contact" variant="secondary" withArrow>
                Inquire for Trade
              </Button>
              <Button href={`/products/${product.category}`} variant="outline">
                Back to {product.category === "frozen" ? "Frozen" : "Dried"} Products
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
