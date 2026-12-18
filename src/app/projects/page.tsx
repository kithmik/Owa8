import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedProjects } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Projects | OWA8",
  "Completed projects from OWA8.",
  "/projects/",
);

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <>
      <header className="max-w-3xl pb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Projects
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          Built through exploration.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Completed projects and practical experiments from OWA8.
        </p>
      </header>
      {projects.length > 0 ? (
        <section aria-label="Completed projects" className="border-t border-border">
          {projects.map((project) => (
            <article key={project.slug} className="border-b border-border py-6">
              <h2 className="font-heading text-2xl font-semibold text-deep-navy">
                <Link
                  href={project.route}
                  className="text-inherit no-underline hover:text-primary"
                >
                  {project.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-3xl leading-7 text-muted-foreground">
                {project.summary}
              </p>
            </article>
          ))}
        </section>
      ) : (
        <p className="border-y border-border py-8 text-muted-foreground">
          No completed projects have been published yet. Check back as work is
          completed and documented.
        </p>
      )}
    </>
  );
}
