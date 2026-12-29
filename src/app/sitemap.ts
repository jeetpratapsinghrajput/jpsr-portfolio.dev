import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { blogPosts } from "@/data/blog";

const LAST_UPDATED = new Date("2026-12-26T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...(siteConfig.showProjects ? [
      {
        url: `${siteConfig.url}/projects`,
        lastModified: LAST_UPDATED,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      },
    ] : []),
    {
      url: `${siteConfig.url}/blog`,
      lastModified: new Date(blogPosts[0].date),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
