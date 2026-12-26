import type { Metadata } from "next";
import { JsonLd } from "@/components/common/JsonLd";
import { GlobalLogisticsClient } from "@/components/logistics/GlobalLogisticsClient";
import { HERO_MEDIA } from "@/data/site-content";
import { contentService } from "@/lib/content-service";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Global Presence & Export Logistics from Kochi, Kerala",
  description:
    "Coordinating international food exports, FCL/LCL ocean freight, cold-chain reefer shipping, and export documentation from Kochi, Kerala to global ports.",
  path: "/global-presence",
  image: {
    url: HERO_MEDIA.logistics.src,
    width: HERO_MEDIA.logistics.width,
    height: HERO_MEDIA.logistics.height,
    alt: HERO_MEDIA.logistics.alt,
  },
  keywords: [
    "Indian food export logistics",
    "cold-chain food shipping India",
    "Kochi port food exports",
    "Indian food suppliers UK",
  ],
});

export default async function GlobalPresencePage() {
  const [markets, capabilities] = await Promise.all([
    contentService.getTradeMarkets(),
    contentService.getSupplyChainCapabilities(),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Global Presence", path: "/global-presence" },
        ])}
      />
      <GlobalLogisticsClient markets={markets} capabilities={capabilities} />
    </>
  );
}
