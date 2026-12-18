import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublishedVisuals } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Visual Knowledge | OWA8",
  "Explore published diagrams and visual explanations with accessible text equivalents.",
  "/visual-knowledge/",
);

export default function VisualKnowledgePage() {
  const visuals = getPublishedVisuals();

  return (
    <>
      <header className="max-w-3xl pb-12 sm:pb-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Visual Knowledge
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          Make difficult ideas visible.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Browse diagrams and visual explanations that clarify technical
          relationships, each paired with meaningful text context.
        </p>
      </header>

      <section aria-labelledby="visual-explanations">
        <h2
          id="visual-explanations"
          className="border-b border-border pb-4 font-heading text-2xl font-semibold text-deep-navy"
        >
          Published visual explanations
        </h2>
        {visuals.length > 0 ? (
          <div className="grid gap-px border-b border-border bg-border md:grid-cols-2">
            {visuals.map((visual) => (
              <article key={visual.slug} className="bg-surface">
                {visual.contentType === "visual" && visual.asset ? (
                  <div className="relative aspect-[16/10] border-b border-border">
                    <Image
                      src={visual.asset}
                      alt={visual.altText ?? ""}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-contain"
                    />
                  </div>
                ) : null}
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
                    Infographics and Visual Explanations
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-semibold text-deep-navy">
                    <Link
                      href={visual.route}
                      className="rounded-sm no-underline hover:text-primary hover:underline"
                    >
                      {visual.title}
                    </Link>
                  </h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {visual.summary}
                  </p>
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
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-10">
            <p className="font-heading text-xl font-semibold text-deep-navy">
              No published visual explanations yet
            </p>
            <p className="mt-2 max-w-xl text-muted-foreground">
              This section is ready, but OWA8 has not published an accessible
              visual explanation yet.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
