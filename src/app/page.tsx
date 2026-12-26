import type { Metadata } from "next";
import { WebsitePreloader } from "@/components/common/WebsitePreloader";
import { HomepageView } from "@/components/home/HomepageView";
import { SITE_CONFIG } from "@/config/site";
import { contentService } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${SITE_CONFIG.shortName} — Indian Food Exporters | Frozen & Dried Foods from Kerala`,
  description:
    "Meral Exports & Imports Pvt. Ltd. is a Kochi, Kerala food export company supplying frozen Indian foods, dried snacks, and whole spices to international wholesalers and retailers.",
  path: "/",
  absoluteTitle: true,
  keywords: [
    "Indian food exporters",
    "food exporters in Kerala",
    "food exporters in Kochi",
    "frozen Indian food exporters",
    "dried Indian snacks exporters",
    "wholesale Indian food suppliers",
  ],
});

export default async function HomePage() {
  const [verticals, allProducts, whyMeralPillars, markets] = await Promise.all([
    contentService.getBusinessVerticals(),
    contentService.getProducts(),
    contentService.getWhyMeralPillars(),
    contentService.getTradeMarkets(),
  ]);

  const sortFeaturedFirst = (items: typeof allProducts) =>
    [...items].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  const frozenShowcase = sortFeaturedFirst(
    allProducts.filter((p) => p.category === "frozen")
  ).slice(0, 8);
  const driedShowcase = sortFeaturedFirst(
    allProducts.filter((p) => p.category === "dried")
  ).slice(0, 8);
  const showcaseProducts = [...frozenShowcase, ...driedShowcase];

  return (
    <>
      <WebsitePreloader />
      <HomepageView
        verticals={verticals}
        products={showcaseProducts}
        whyMeralPillars={whyMeralPillars}
        markets={markets}
      />
    </>
  );
}
