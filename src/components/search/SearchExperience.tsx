"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type { SearchRecord } from "@/lib/search/index";
import { normalizeSearchText } from "@/lib/search/query";

function matchesQuery(items: SearchRecord[], query: string) {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) {
    return [];
  }

  const terms = normalizedQuery.split(" ").filter(Boolean);
  return items
    .filter((item) => {
      const haystack = normalizeSearchText(
        [
          item.title,
          item.summary,
          item.category,
          item.subject,
          item.tags.join(" "),
          item.content,
        ].join(" "),
      );
      return terms.every((term) => haystack.includes(term));
    })
    .sort((a, b) => {
      const aTitle = normalizeSearchText(a.title);
      const bTitle = normalizeSearchText(b.title);
      const aExact = aTitle === normalizedQuery ? 2 : aTitle.includes(normalizedQuery) ? 1 : 0;
      const bExact = bTitle === normalizedQuery ? 2 : bTitle.includes(normalizedQuery) ? 1 : 0;
      return bExact - aExact ||
        (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "") ||
        a.title.localeCompare(b.title);
    });
}

export function SearchExperience({
  records,
}: {
  records: SearchRecord[];
}) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const results = useMemo(() => {
    return matchesQuery(records, query);
  }, [query, records]);

  function updateQuery(nextQuery: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextQuery) {
      params.set("q", nextQuery);
    } else {
      params.delete("q");
    }
    const destination = params.size > 0 ? `/search/?${params.toString()}` : "/search/";
    window.history.replaceState(null, "", destination);
  }

  function clearSearch() {
    window.history.replaceState(null, "", "/search/");
  }

  return (
    <div>
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="mt-8 max-w-3xl"
      >
        <label
          htmlFor="site-search"
          className="font-heading text-sm font-semibold text-deep-navy"
        >
          Search OWA8
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="site-search"
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder="Search topics, content, and tools"
            className="min-h-12 min-w-0 flex-1 rounded-sm border border-border bg-surface px-4 text-base text-foreground"
          />
          {query ? (
            <button
              type="button"
              onClick={clearSearch}
              className="min-h-12 rounded-sm border border-border px-4 text-sm font-semibold text-deep-navy"
            >
              Clear
            </button>
          ) : null}
        </div>
      </form>

      <section aria-live="polite" className="mt-12">
        {!query ? (
          <div className="border-y border-border py-10">
            <p className="font-heading text-xl font-semibold text-deep-navy">
              Start with a topic or phrase
            </p>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Search published learning resources, Journal articles, challenges,
              Lab exercises, and developer tools.
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="border-y border-border py-10">
            <p className="font-heading text-xl font-semibold text-deep-navy">
              No results for “{query}”
            </p>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Try a broader subject, a shorter phrase, or a tag such as
              Python or testing.
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="mt-5 min-h-11 rounded-sm border border-border px-4 text-sm font-semibold text-deep-navy"
            >
              Clear search
            </button>
          </div>
        ) : (
          <>
            <p className="border-b border-border pb-4 text-sm text-muted-foreground">
              {results.length} {results.length === 1 ? "result" : "results"}
            </p>
            {results.map((result) => (
              <article key={result.route} className="border-b border-border py-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
                  {result.contentType}
                  {result.subject ? ` / ${result.subject}` : ""}
                  {result.category ? ` / ${result.category}` : ""}
                </p>
                <h2 className="mt-3 font-heading text-2xl font-semibold text-deep-navy">
                  <Link
                    href={result.route}
                    className="rounded-sm no-underline hover:text-primary hover:underline"
                  >
                    {result.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                  {result.summary}
                </p>
              </article>
            ))}
          </>
        )}
      </section>
    </div>
  );
}
