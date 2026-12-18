import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ContentMeta } from "@/components/content/ContentMeta";
import { MdxContent } from "@/components/content/MdxContent";
import { getPublishedProject, getPublishedProjects } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  const projects = getPublishedProjects();
  return projects.length === 0
    ? [{ slug: "__no-published-project__" }]
    : projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedProject(slug);
  if (!project) {
    return {};
  }

  return pageMetadata(
    `${project.title} | Projects | OWA8`,
    project.summary,
    project.route,
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPublishedProject(slug);
  if (!project || project.contentType !== "project") {
    notFound();
  }

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects/" },
          { label: project.title },
        ]}
      />
      <article className="mx-auto max-w-[47.5rem]">
        <header className="border-b border-border pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
            Completed project
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight text-deep-navy sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {project.summary}
          </p>
          <ContentMeta
            date={project.publishedAt}
            updatedDate={project.lastUpdated}
            label="Project"
          />
          {project.technologies.length > 0 ? (
            <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-sm border border-border px-2 py-1 text-xs text-muted-foreground"
                >
                  {technology}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-5 flex flex-wrap gap-4">
            {project.demoUrl ? (
              <a href={project.demoUrl} className="font-semibold">
                View demo
              </a>
            ) : null}
            {project.repositoryUrl ? (
              <a href={project.repositoryUrl} className="font-semibold">
                View source
              </a>
            ) : null}
          </div>
        </header>
        <div className="py-8">
          <MdxContent source={project.body} />
        </div>
      </article>
    </>
  );
}
