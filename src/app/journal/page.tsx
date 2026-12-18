import type { Metadata } from "next";
import Link from "next/link";
import { ContentCard } from "@/components/content/ContentCard";
import { journalCategories } from "@/data/registries";
import { getPublishedArticles } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Journal | OWA8",
  "Read OWA8 tutorials, reviews, learning experiences, discoveries, and technology commentary.",
  "/journal/",
);

export default function JournalPage() {
  const articles = getPublishedArticles();

  return (
    <>
      <header className="max-w-3xl pb-12 sm:pb-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Journal
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          Technical ideas, observed carefully.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Browse practical tutorials, reviews, experiences, discoveries, and
          thoughtful commentary about technology.
        </p>
      </header>

      <nav aria-label="Journal categories" className="border-y border-border">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {journalCategories.map((category) => (
            <li key={category.slug} className="border-b border-border sm:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+4)]:border-b-0">
              <Link
                href={`/journal/${category.slug}/`}
                className="flex min-h-14 items-center px-3 text-sm font-medium text-deep-navy no-underline hover:text-primary hover:underline"
              >
                {category.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="journal-articles" className="pt-12">
        <h2
          id="journal-articles"
          className="border-b border-border pb-4 font-heading text-2xl font-semibold text-deep-navy"
        >
          Published articles
        </h2>
        {articles.length > 0 ? (
          articles.map((article) => (
            <ContentCard
              key={article.slug}
              title={article.title}
              summary={article.summary}
              href={article.route}
              date={article.publishedAt}
              category={
                journalCategories.find(
                  (category) => category.slug === article.category,
                )?.title
              }
              tags={article.tags}
            />
          ))
        ) : (
          <div className="border-b border-border py-10">
            <p className="font-heading text-xl font-semibold text-deep-navy">
              No published articles yet
            </p>
            <p className="mt-2 max-w-xl text-muted-foreground">
              The Journal structure is ready. Published articles will appear
              here when they are available.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
