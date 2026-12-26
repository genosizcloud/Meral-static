import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/common/JsonLd";
import { CatalogClient } from "@/components/products/CatalogClient";
import { contentService } from "@/lib/content-service";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Export Product Catalog — Frozen Foods, Dried Snacks & Spices",
  description:
    "Browse Meral Exports' complete wholesale export catalog featuring Taste n Pick frozen South Indian foods, 68 dried snacks, and Vanameya whole spices.",
  path: "/products/catalog",
  image: {
    url: "/images/products/prod_spices_produce.jpg",
    width: 1200,
    height: 896,
    alt: "Meral Exports product catalog — Taste n Pick and Vanameya",
  },
  keywords: [
    "Indian food export catalog",
    "Taste n Pick frozen foods",
    "Kerala dried snacks wholesale",
    "Vanameya whole spices",
  ],
});

export default async function CatalogPage() {
  const [products, brands] = await Promise.all([
    contentService.getProducts(),
    contentService.getBrands(),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Catalog", path: "/products/catalog" },
        ])}
      />
      <Suspense fallback={<div className="min-h-screen bg-light-surface" />}>
        <CatalogClient products={products} brands={brands} />
      </Suspense>
    </>
  );
}
