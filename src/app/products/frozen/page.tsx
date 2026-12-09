import type { Metadata } from "next";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FrozenCatalogGrid } from "@/components/products/FrozenCatalogGrid";
import { contentService } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Frozen Products",
  description:
    "Explore Meral Exports frozen food selection prepared for international markets.",
};

export default async function FrozenProductsPage() {
  const products = await contentService.getProducts("frozen");

  return (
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
  );
}
