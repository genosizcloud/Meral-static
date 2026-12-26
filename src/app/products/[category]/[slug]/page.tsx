import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailGallery } from "@/components/products/ProductDetailGallery";
import { contentService } from "@/lib/content-service";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProductJsonLd,
} from "@/lib/seo";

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

  return buildPageMetadata({
    title: `${product.name} — ${product.subcategory} Exporter`,
    description: product.description,
    path: `/products/${product.category}/${product.slug}`,
    image: {
      url: product.image.src,
      width: product.image.width,
      height: product.image.height,
      alt: product.image.alt,
    },
    keywords: [
      product.name,
      `${product.name} exporter India`,
      product.subcategory,
      product.brandName,
      "Indian food exports",
    ],
  });
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { category, slug } = await params;
  const [product, categoryProducts] = await Promise.all([
    contentService.getProductBySlug(category, slug),
    contentService.getProducts(category === "frozen" ? "frozen" : "dried"),
  ]);

  if (!product) {
    notFound();
  }

  const relatedProducts = categoryProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aSameSub = a.subcategorySlug === product.subcategorySlug ? 0 : 1;
      const bSameSub = b.subcategorySlug === product.subcategorySlug ? 0 : 1;
      return aSameSub - bSameSub;
    })
    .slice(0, 4);

  const categoryLabel =
    product.category === "frozen" ? "Frozen Products" : "Dried Products";

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: categoryLabel, path: `/products/${product.category}` },
            {
              name: product.name,
              path: `/products/${product.category}/${product.slug}`,
            },
          ]),
          buildProductJsonLd(product),
        ]}
      />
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

    {relatedProducts.length > 0 ? (
      <section className="py-14 lg:py-20 bg-light-surface-container border-b border-border-subtle">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Related Export Products
              </p>
              <h2 className="font-headline text-headline-lg text-light-primary">
                More from {product.subcategory}
              </h2>
            </div>
            <Button
              href={`/products/${product.category}`}
              variant="outline"
              withArrow
            >
              View All {categoryLabel}
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 items-stretch">
            {relatedProducts.map((related) => (
              <ProductCard
                key={related.id}
                product={related}
                surface="white"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            ))}
          </div>
        </Container>
      </section>
    ) : null}
    </>
  );
}
