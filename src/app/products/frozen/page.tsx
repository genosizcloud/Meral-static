import type { Metadata } from "next";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FrozenCatalogGrid } from "@/components/products/FrozenCatalogGrid";
import { contentService } from "@/lib/content-service";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Frozen Indian Food Exporters — South Indian Snacks, Meals & Curries",
  description:
    "Wholesale frozen Indian food exports from Kochi, Kerala: Malabar porotta, vegetable samosas, traditional curries, sweets, tapioca, and vegetables under cold-chain control.",
  path: "/products/frozen",
  image: {
    url: "/images/categories/cat_frozen_products.jpg",
    width: 896,
    height: 1200,
    alt: "Meral Exports frozen Indian food products",
  },
  keywords: [
    "frozen food exporters in India",
    "frozen Indian food suppliers",
    "Indian frozen snacks exporters",
    "frozen ready-to-cook food exporters",
  ],
});

export default async function FrozenProductsPage() {
  const products = await contentService.getProducts("frozen");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Frozen Products", path: "/products/frozen" },
        ])}
      />
      <section className="pt-28 pb-16 lg:pt-32 lg:pb-24 bg-light-surface-container border-b border-border-subtle">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            as="h1"
            eyebrow="01 — Frozen Products · Cold-Chain Export"
            title="Preserved Freshness. Global Quality."
            description="Explore our carefully sourced frozen food selection, prepared to meet international quality expectations."
          />
          <Button href="/products" variant="outline">
            All Categories
          </Button>
        </div>

        <FrozenCatalogGrid products={products} />
      </Container>
    </section>
    </>
  );
}
