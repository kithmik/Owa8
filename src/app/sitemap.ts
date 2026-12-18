import type { MetadataRoute } from "next";
import { learningSubjects, journalCategories } from "@/data/registries";
import {
  getPublishedContent,
  getPublishedStaticRoutes,
} from "@/lib/content/loader";
import { createSitemap } from "@/lib/seo/sitemap";
import { developerTools } from "@/data/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://owa8.com";
  const staticRoutes = [
    "/",
    "/about/",
    "/contact/",
    "/learn/",
    "/journal/",
    "/search/",
    "/visual-knowledge/",
    "/tools/",
    "/challenges/",
    "/challenges/archive/",
    "/lab/",
    "/lab/playwright-locator-assertion/",
    "/projects/",
    "/privacy/",
    ...developerTools.map(({ href }) => href),
    ...learningSubjects.map(({ slug }) => `/learn/${slug}/`),
    ...journalCategories.map(({ slug }) => `/journal/${slug}/`),
  ];

  return createSitemap(
    [...staticRoutes, ...getPublishedStaticRoutes()],
    getPublishedContent(),
    baseUrl,
  );
}
