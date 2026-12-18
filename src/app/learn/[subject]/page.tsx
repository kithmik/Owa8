import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ContentCard } from "@/components/content/ContentCard";
import { learningSubjects } from "@/data/registries";
import { getPublishedLearningResources } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return learningSubjects.map(({ slug }) => ({ subject: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}): Promise<Metadata> {
  const { subject } = await params;
  const registrySubject = learningSubjects.find(
    (candidate) => candidate.slug === subject,
  );

  if (!registrySubject) {
    return {};
  }

  return pageMetadata(
    `${registrySubject.title} Learning | OWA8`,
    registrySubject.introduction,
    `/learn/${registrySubject.slug}/`,
  );
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  const registrySubject = learningSubjects.find(
    (candidate) => candidate.slug === subject,
  );

  if (!registrySubject) {
    notFound();
  }

  const resources = getPublishedLearningResources(subject);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Learn", href: "/learn/" },
          { label: registrySubject.title },
        ]}
      />

      <header className="max-w-3xl border-b border-border pb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Learning subject
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          {registrySubject.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          {registrySubject.introduction}
        </p>
      </header>

      <section
        aria-labelledby="what-you-can-learn"
        className="grid gap-8 py-10 lg:grid-cols-[0.35fr_0.65fr]"
      >
        <h2
          id="what-you-can-learn"
          className="font-heading text-xl font-semibold text-deep-navy"
        >
          What you can learn
        </h2>
        <p className="max-w-2xl leading-7 text-muted-foreground">
          {registrySubject.learning}
        </p>
      </section>

      <section aria-labelledby="published-resources" className="pb-8">
        <h2
          id="published-resources"
          className="border-b border-border pb-4 font-heading text-2xl font-semibold text-deep-navy"
        >
          Published resources
        </h2>
        {resources.length > 0 ? (
          <div>
            {resources.map((resource) => (
              <ContentCard
                key={resource.slug}
                title={resource.title}
                summary={resource.summary}
                href={resource.route}
                date={resource.publishedAt}
                level={resource.level}
                tags={resource.tags}
              />
            ))}
          </div>
        ) : (
          <div className="border-b border-border py-10">
            <p className="font-heading text-xl font-semibold text-deep-navy">
              No published resources yet
            </p>
            <p className="mt-2 max-w-xl text-muted-foreground">
              This subject is available, but OWA8 has not published a resource
              for it yet.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
