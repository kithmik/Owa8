import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ContentCard } from "@/components/content/ContentCard";
import { ContentMeta } from "@/components/content/ContentMeta";
import { MdxContent } from "@/components/content/MdxContent";
import { journalCategories } from "@/data/registries";
import {
  getPublishedArticles,
  getPublishedArticlesByCategory,
  getPublishedContent,
  getPublishedContentBySlug,
} from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return [
    ...journalCategories.map(({ slug }) => ({ slug })),
    ...getPublishedArticles().map(({ slug }) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = journalCategories.find(
    (candidate) => candidate.slug === slug,
  );

  if (category) {
    return pageMetadata(
      `${category.title} | Journal | OWA8`,
      `Browse published OWA8 articles in ${category.title}.`,
      `/journal/${category.slug}/`,
    );
  }

  const article = getPublishedContentBySlug(slug);
  if (!article || article.contentType !== "article") {
    return {};
  }

  return pageMetadata(
    `${article.title} | OWA8`,
    article.summary,
    article.route,
  );
}

export default async function JournalSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = journalCategories.find(
    (candidate) => candidate.slug === slug,
  );

  if (category) {
    const articles = getPublishedArticlesByCategory(category.slug);

    return (
      <>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Journal", href: "/journal/" },
            { label: category.title },
          ]}
        />

        <header className="max-w-3xl border-b border-border pb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
            Journal category
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
            {category.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Browse published OWA8 articles in this category.
          </p>
        </header>

        <section aria-label={`${category.title} articles`} className="pt-8">
          {articles.length > 0 ? (
            articles.map((article) => (
              <ContentCard
                key={article.slug}
                title={article.title}
                summary={article.summary}
                href={article.route}
                date={article.publishedAt}
                tags={article.tags}
              />
            ))
          ) : (
            <div className="border-b border-border py-10">
              <p className="font-heading text-xl font-semibold text-deep-navy">
                No published articles in this category
              </p>
              <p className="mt-2 max-w-xl text-muted-foreground">
                This category is available, but no articles have been published
                in it yet.
              </p>
            </div>
          )}
        </section>
      </>
    );
  }

  const article = getPublishedContentBySlug(slug);
  if (!article || article.contentType !== "article") {
    notFound();
  }

  const articleCategory = journalCategories.find(
    (candidate) => candidate.slug === article.category,
  );
  const related = getPublishedContent().filter((candidate) =>
    article.related.includes(candidate.slug),
  );

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Journal", href: "/journal/" },
          ...(articleCategory
            ? [
                {
                  label: articleCategory.title,
                  href: `/journal/${articleCategory.slug}/`,
                },
              ]
            : []),
          { label: article.title },
        ]}
      />

      <article>
        <header className="mx-auto max-w-[47.5rem] border-b border-border pb-8">
          {articleCategory ? (
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
              {articleCategory.title}
            </p>
          ) : null}
          <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight text-deep-navy sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {article.summary}
          </p>
          <div className="mt-5">
            <ContentMeta
              date={article.publishedAt}
              updatedDate={article.lastUpdated}
            />
          </div>
          {article.tags.length > 0 ? (
            <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-sm border border-border px-2 py-1 text-xs text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        <div className="mx-auto max-w-[47.5rem] pb-10 pt-8">
          <MdxContent source={article.body} />
        </div>
      </article>

      {related.length > 0 ? (
        <aside
          aria-labelledby="related-content"
          className="mx-auto max-w-[47.5rem] border-t border-border py-8"
        >
          <h2
            id="related-content"
            className="font-heading text-xl font-semibold text-deep-navy"
          >
            Related content
          </h2>
          <ul className="mt-4 space-y-3">
            {related.map((candidate) => (
              <li key={candidate.slug}>
                <a
                  href={candidate.route}
                  className="font-semibold no-underline hover:underline"
                >
                  {candidate.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </>
  );
}
