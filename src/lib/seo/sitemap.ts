import type { MetadataRoute } from "next";

type SitemapContent = {
  contentType: string;
  slug: string;
  status: string;
  route: string;
  publishedAt?: string;
  lastUpdated?: string;
  projectStatus?: string;
};

export function createSitemap(
  staticRoutes: string[],
  content: SitemapContent[],
  baseUrl = "https://owa8.com",
): MetadataRoute.Sitemap {
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const route of staticRoutes) {
    entries.set(route, { url: new URL(route, baseUrl).toString() });
  }

  for (const item of content) {
    if (
      item.status !== "published" ||
      item.slug.startsWith("__no-published-") ||
      (item.contentType === "project" && item.projectStatus !== "complete")
    ) {
      continue;
    }

    const date = item.lastUpdated ?? item.publishedAt;
    entries.set(item.route, {
      url: new URL(item.route, baseUrl).toString(),
      ...(date ? { lastModified: new Date(`${date}T00:00:00Z`) } : {}),
    });
  }

  return [...entries.values()];
}
