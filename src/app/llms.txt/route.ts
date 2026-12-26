import { getSiteUrl, SITE_CONFIG } from "@/config/site";
import { contentService } from "@/lib/content-service";

export const dynamic = "force-static";

export async function GET() {
  const baseUrl = getSiteUrl();
  const [brands, products, markets, posts] = await Promise.all([
    contentService.getBrands(),
    contentService.getProducts(),
    contentService.getTradeMarkets(),
    contentService.getBlogPosts(),
  ]);

  const frozenProducts = products.filter((p) => p.category === "frozen");
  const driedProducts = products.filter((p) => p.category === "dried");

  const lines: string[] = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.description}`,
    "",
    `- Website: ${baseUrl}/`,
    `- Headquarters: ${SITE_CONFIG.officeAddress}`,
    `- Business Hours: ${SITE_CONFIG.officeHours}`,
    `- General Inquiries: ${SITE_CONFIG.emails.general}`,
    `- Procurement & Wholesale RFQ: ${SITE_CONFIG.emails.procurement}`,
    `- Logistics & Shipping: ${SITE_CONFIG.emails.logistics}`,
    `- Sitemap: ${baseUrl}/sitemap.xml`,
    "",
    "## Core Pages",
    `- [Home](${baseUrl}/): Company overview, business verticals, product showcase, and export footprint`,
    `- [About Us](${baseUrl}/about): Corporate mandate, sourcing provenance, and operational standards`,
    `- [Our Brands](${baseUrl}/our-brands): Proprietary export brands (Taste n Pick and Vanameya)`,
    `- [Product Categories](${baseUrl}/products): Frozen and dried export categories plus buyer FAQs`,
    `- [Full Export Catalog](${baseUrl}/products/catalog): Complete searchable catalog of ${products.length} export products`,
    `- [Frozen Foods](${baseUrl}/products/frozen): ${frozenProducts.length} cold-chain South Indian frozen snacks, meals, curries, sweets, tapioca, and vegetables`,
    `- [Dried Snacks & Whole Spices](${baseUrl}/products/dried): ${driedProducts.length} traditional Kerala dried snacks and whole spices`,
    `- [Global Presence](${baseUrl}/global-presence): Export corridors, FCL/LCL shipping, and target markets`,
    `- [Trade Journal](${baseUrl}/blog): Export documentation, spice provenance, and cold-chain logistics guides`,
    `- [Contact & Wholesale RFQ](${baseUrl}/contact): Direct inquiry form and procurement desk`,
    "",
    "## Brands",
    ...brands.map(
      (b) => `- **${b.name}** (${b.categoryLabel}): ${b.description}`
    ),
    "",
    "## Export Markets",
    ...markets.map(
      (m) => `- **${m.country}** (${m.statusLabel}): ${m.description}`
    ),
    "",
    `## Frozen Export Products (${frozenProducts.length})`,
    ...frozenProducts.map(
      (p) =>
        `- [${p.name}](${baseUrl}/products/${p.category}/${p.slug}) — ${p.brandName} · ${p.subcategory}: ${p.shortDescription}`
    ),
    "",
    `## Dried Snacks & Whole Spices (${driedProducts.length})`,
    ...driedProducts.map(
      (p) =>
        `- [${p.name}](${baseUrl}/products/${p.category}/${p.slug}) — ${p.brandName} · ${p.subcategory}: ${p.shortDescription}`
    ),
    "",
    "## Trade Insights & Briefings",
    ...posts.map(
      (post) =>
        `- [${post.title}](${baseUrl}/blog/${post.slug}) (${post.topicLabel}): ${post.excerpt}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
