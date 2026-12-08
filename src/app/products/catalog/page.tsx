import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogClient } from "@/components/products/CatalogClient";
import { contentService } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Products & Brands Catalog",
  description:
    "Explore Taste n Pick frozen foods and Vanameya spices and agricultural produce.",
};

export default async function CatalogPage() {
  const [products, brands] = await Promise.all([
    contentService.getProducts(),
    contentService.getBrands(),
  ]);

  return (
    <Suspense fallback={<div className="min-h-screen bg-light-surface" />}>
      <CatalogClient products={products} brands={brands} />
    </Suspense>
  );
}
