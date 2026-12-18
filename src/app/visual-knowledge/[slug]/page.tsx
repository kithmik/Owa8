import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ContentMeta } from "@/components/content/ContentMeta";
import { MdxContent } from "@/components/content/MdxContent";
import {
  getPublishedContent,
  getPublishedVisualBySlug,
  getPublishedVisuals,
} from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  const visuals = getPublishedVisuals();
  if (visuals.length === 0) {
    return [{ slug: "__no-published-visual__" }];
  }
  return visuals.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const visual = getPublishedVisualBySlug(slug);
  if (!visual) {
    return {};
  }

  return pageMetadata(
    `${visual.title} | Visual Knowledge | OWA8`,
    visual.summary,
    visual.route,
  );
}

export default async function VisualKnowledgeItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const visual = getPublishedVisualBySlug(slug);

  if (!visual || visual.contentType !== "visual") {
    notFound();
  }

  const related = getPublishedContent().filter((item) =>
    visual.related.includes(item.slug),
  );

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Visual Knowledge", href: "/visual-knowledge/" },
          { label: visual.title },
        ]}
      />

      <article>
        <header className="mx-auto max-w-[47.5rem] border-b border-border pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
            Infographics and Visual Explanations
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight text-deep-navy sm:text-5xl">
            {visual.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {visual.summary}
          </p>
          <div className="mt-5">
            <ContentMeta
              date={visual.publishedAt}
              updatedDate={visual.lastUpdated}
              label="Visual Knowledge"
            />
          </div>
          {visual.tags.length > 0 ? (
            <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
              {visual.tags.map((tag) => (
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

        {visual.asset ? (
          <figure className="mx-auto mt-8 max-w-[60rem]">
            <div className="relative aspect-[16/10] overflow-hidden border border-border bg-surface">
              <Image
                src={visual.asset}
                alt={visual.altText ?? ""}
                fill
                sizes="(min-width: 960px) 960px, 100vw"
                className="object-contain"
              />
            </div>
            {visual.altText ? (
              <figcaption className="mt-3 text-sm text-muted-foreground">
                {visual.altText}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        <section
          aria-labelledby="text-equivalent"
          className="mx-auto max-w-[47.5rem] pt-10"
        >
          <h2
            id="text-equivalent"
            className="font-heading text-2xl font-semibold text-deep-navy"
          >
            Text explanation
          </h2>
          <p className="mt-4 leading-7 text-foreground">
            {visual.textEquivalent}
          </p>
          <div className="pb-10 pt-6">
            <MdxContent source={visual.body} />
          </div>
        </section>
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
            {related.map((item) => (
              <li key={item.slug}>
                <a
                  href={item.route}
                  className="font-semibold no-underline hover:underline"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </>
  );
}
