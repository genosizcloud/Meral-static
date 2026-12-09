import type { Metadata } from "next";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";
import { contentService } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Dried Products & Spices",
  description:
    "Discover Meral Exports whole spices and agricultural produce for global trade.",
};

export default async function DriedProductsPage() {
  const products = await contentService.getProducts("dried");

  return (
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

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-8 items-stretch">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} surface="white" />
          ))}
        </div>
      </Container>
    </section>
  );
}
