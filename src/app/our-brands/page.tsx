import type { Metadata } from "next";
import { ProductUniverse } from "@/components/brands/ProductUniverse";
import { contentService } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Our Brands — Interactive 3D Product Universe",
  description:
    "Explore Meral Exports' Taste n Pick and Vanameya frozen and dried product collection in an interactive 3D sphere.",
};

export default async function OurBrandsPage() {
  const [products, brands] = await Promise.all([
    contentService.getProducts(),
    contentService.getBrands(),
  ]);

  return <ProductUniverse products={products} brands={brands} />;
}
