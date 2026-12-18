import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchExperience } from "@/components/search/SearchExperience";
import { getSearchIndexRecords } from "@/lib/search/index";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Search | OWA8",
  "Search published OWA8 learning resources, Journal articles, challenges, Lab exercises, and developer tools.",
  "/search/",
);

export default function SearchPage() {
  const records = getSearchIndexRecords();

  return (
    <section aria-labelledby="search-title">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
        Search
      </p>
      <h1
        id="search-title"
        className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl"
      >
        Find a resource.
      </h1>
      <Suspense fallback={<p className="mt-8 text-muted-foreground">Loading search…</p>}>
        <SearchExperience records={records} />
      </Suspense>
    </section>
  );
}
