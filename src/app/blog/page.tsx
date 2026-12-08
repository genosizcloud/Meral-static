import type { Metadata } from "next";
import { BlogClient } from "@/components/blog/BlogClient";
import { contentService } from "@/lib/content-service";

export const metadata: Metadata = {
  title: "Trade Insights & Blogs",
  description:
    "Field notes on Kerala spice provenance, customs documentation, and temperature-controlled food logistics.",
};

export default async function BlogPage() {
  const posts = await contentService.getBlogPosts();
  return <BlogClient posts={posts} />;
}
