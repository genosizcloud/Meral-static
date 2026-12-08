import type { Metadata } from "next";
import { WebsitePreloader } from "@/components/common/WebsitePreloader";
import { HomepageView } from "@/components/home/HomepageView";
import { SITE_CONFIG } from "@/config/site";
import { contentService } from "@/lib/content-service";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage() {
  const [verticals, products, whyMeralPillars, markets] = await Promise.all([
    contentService.getBusinessVerticals(),
    contentService.getProducts(),
    contentService.getWhyMeralPillars(),
    contentService.getTradeMarkets(),
  ]);

  return (
    <>
      <WebsitePreloader />
      <HomepageView
        verticals={verticals}
        products={products}
        whyMeralPillars={whyMeralPillars}
        markets={markets}
      />
    </>
  );
}
