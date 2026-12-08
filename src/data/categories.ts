import type { ProductCategory } from "@/types/content";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "frozen",
    catalogFilterKey: "frozen",
    indexLabel: "01 — Frozen Products",
    title: "Preserved Freshness. Global Quality.",
    subtitle: "Cold-Chain Export",
    tagline: "Cold-Chain Export",
    description:
      "Explore our carefully sourced frozen food selection, prepared to meet international quality expectations.",
    ctaLabel: "Explore Frozen Products",
    href: "/products/catalog?category=frozen",
    image: {
      src: "/images/categories/cat_frozen_products.jpg",
      alt: "Fresh-frozen coastal seafood and vegetables glistening with fine frost on cool stone",
      width: 896,
      height: 1200,
    },
  },
  {
    slug: "dried",
    catalogFilterKey: "spices",
    indexLabel: "02 — Dried Products",
    title: "Naturally Preserved. Globally Delivered.",
    subtitle: "Spices & Pantry",
    tagline: "Spices & Pantry",
    description:
      "Discover our selection of carefully processed dried products, bringing natural ingredients and quality together.",
    ctaLabel: "Explore Dried Products",
    href: "/products/catalog?category=spices",
    image: {
      src: "/images/categories/cat_dried_products.jpg",
      alt: "Whole dried Kerala cardamom, black pepper, cinnamon, turmeric, and sun-dried fruits in stone bowls",
      width: 896,
      height: 1200,
    },
  },
];
