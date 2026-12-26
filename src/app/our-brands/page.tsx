import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import { ProductUniverse } from "@/components/brands/ProductUniverse";
import { contentService } from "@/lib/content-service";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Brands — Taste n Pick & Vanameya Export Portfolio",
  description:
    "Explore Taste n Pick frozen South Indian foods and dried snacks alongside Vanameya whole spices and agricultural staples in our interactive product showcase.",
  path: "/our-brands",
  image: {
    url: "/images/banners/brand_taste_n_pick.jpg",
    width: 1200,
    height: 896,
    alt: "Taste n Pick and Vanameya export food brands",
  },
  keywords: [
    "Taste n Pick",
    "Vanameya",
    "Indian food export brands",
    "Kerala food brands",
  ],
});

export default async function OurBrandsPage() {
  const [products, brands] = await Promise.all([
    contentService.getProducts(),
    contentService.getBrands(),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Our Brands", path: "/our-brands" },
        ])}
      />
      <ProductUniverse products={products} brands={brands} />
    </>
  );
}
