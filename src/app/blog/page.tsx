import type { Metadata } from "next";
import { BlogClient } from "@/components/blog/BlogClient";
import { JsonLd } from "@/components/common/JsonLd";
import { contentService } from "@/lib/content-service";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Trade Insights & Indian Food Export Guides",
  description:
    "Field notes and buyer guides on Kerala spice provenance, food export documentation, and cold-chain seafood logistics from Meral Exports.",
  path: "/blog",
  keywords: [
    "Indian food export guide",
    "food export documentation India",
    "Kerala spices export",
    "frozen seafood cold-chain India",
  ],
});

export default async function BlogPage() {
  const posts = await contentService.getBlogPosts();
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Trade Insights & Blog", path: "/blog" },
        ])}
      />
      <BlogClient posts={posts} />
    </>
  );
}
