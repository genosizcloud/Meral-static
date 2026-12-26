import type { Metadata } from "next";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DriedCatalogGrid } from "@/components/products/DriedCatalogGrid";
import { contentService } from "@/lib/content-service";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Dried Indian Snacks & Whole Spices Exporters — Kerala Murukku, Chips & Spices",
  description:
    "Export-ready Indian dried snacks (murukku, banana chips, tapioca chips, mixtures, pakkavada) and whole Kerala spices from Meral Exports in Kochi, India.",
  path: "/products/dried",
  image: {
    url: "/images/categories/cat_dried_products.jpg",
    width: 896,
    height: 1200,
    alt: "Meral Exports dried Indian snacks and whole spices",
  },
  keywords: [
    "dried food exporters in India",
    "Indian dried snacks exporters",
    "Kerala banana chips exporters",
    "whole spices exporters India",
  ],
});

export default async function DriedProductsPage() {
  const products = await contentService.getProducts("dried");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Dried Products", path: "/products/dried" },
        ])}
      />
      <section className="pt-28 pb-16 lg:pt-32 lg:pb-24 bg-light-surface-container border-b border-border-subtle">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            as="h1"
            eyebrow="02 — Dried Products · Spices & Pantry"
            title="Naturally Preserved. Globally Delivered."
            description="Discover our selection of carefully processed dried products, bringing natural ingredients and quality together."
          />
          <Button href="/products" variant="outline">
            All Categories
          </Button>
        </div>

        <DriedCatalogGrid products={products} />
      </Container>
    </section>
    </>
  );
}
