import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ContentMeta } from "@/components/content/ContentMeta";
import { MdxContent } from "@/components/content/MdxContent";
import { learningSubjects } from "@/data/registries";
import {
  getLearningResource,
  getPublishedLearningResources,
  getPublishedContent,
} from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  const resources = learningSubjects.flatMap((subject) =>
    getPublishedLearningResources(subject.slug).map((resource) => ({
      subject: subject.slug,
      resource: resource.slug,
    })),
  );

  if (resources.length === 0) {
    return [{ subject: "cpp", resource: "__no-published-resource__" }];
  }

  return resources;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string; resource: string }>;
}): Promise<Metadata> {
  const { subject, resource } = await params;
  const item = getLearningResource(subject, resource);

  if (!item) {
    return {};
  }

  return pageMetadata(
    `${item.title} | OWA8`,
    item.summary,
    item.route,
  );
}

export default async function LearningResourcePage({
  params,
}: {
  params: Promise<{ subject: string; resource: string }>;
}) {
  const { subject, resource } = await params;
  const registrySubject = learningSubjects.find(
    (candidate) => candidate.slug === subject,
  );
  const item = getLearningResource(subject, resource);

  if (!registrySubject || !item) {
    notFound();
  }

  const related = getPublishedContent().filter((candidate) =>
    item.related.includes(candidate.slug),
  );

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn/" },
          {
            label: registrySubject.title,
            href: `/learn/${subject}/`,
          },
          { label: item.title },
        ]}
      />

      <article>
        <header className="mx-auto max-w-[47.5rem] border-b border-border pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
            {registrySubject.title}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight text-deep-navy sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {item.summary}
          </p>
          <div className="mt-5">
            <ContentMeta
              date={item.publishedAt}
              updatedDate={item.lastUpdated}
            />
          </div>
          {item.level ? (
            <p className="mt-4 text-sm capitalize text-muted-foreground">
              Difficulty: {item.level}
            </p>
          ) : null}
          {item.tags.length > 0 ? (
            <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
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
          <MdxContent source={item.body} />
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
