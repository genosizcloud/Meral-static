import type { Metadata } from "next";
import { GlobalLogisticsClient } from "@/components/logistics/GlobalLogisticsClient";
import { contentService } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Global Logistics & Shipping",
  description:
    "Coordinating international food exports, global sourcing, and cold-chain distribution from Kochi, Kerala.",
};

export default async function GlobalPresencePage() {
  const [markets, capabilities] = await Promise.all([
    contentService.getTradeMarkets(),
    contentService.getSupplyChainCapabilities(),
  ]);

  return (
    <GlobalLogisticsClient markets={markets} capabilities={capabilities} />
  );
}
