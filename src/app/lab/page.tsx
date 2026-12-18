import type { Metadata } from "next";
import Link from "next/link";
import { playwrightLocatorExercise } from "@/data/lab-exercises";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Interactive Lab | OWA8",
  "Practice bounded technical exercises with guided, browser-local feedback.",
  "/lab/",
);

export default function LabPage() {
  return (
    <>
      <header className="max-w-3xl pb-12 sm:pb-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Interactive Lab
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          Practice in a safe, bounded environment.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Work through predefined exercises that demonstrate technical
          decisions. These exercises do not run arbitrary code.
        </p>
      </header>

      <section aria-labelledby="lab-exercises">
        <h2
          id="lab-exercises"
          className="border-b border-border pb-4 font-heading text-2xl font-semibold text-deep-navy"
        >
          Available exercise
        </h2>
        <article className="border-b border-border py-6">
          <p className="text-xs capitalize text-muted-foreground">
            {playwrightLocatorExercise.difficulty} · Playwright
          </p>
          <h3 className="mt-3 font-heading text-2xl font-semibold text-deep-navy">
            <Link
              href="/lab/playwright-locator-assertion/"
              className="no-underline hover:text-primary hover:underline"
            >
              {playwrightLocatorExercise.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            {playwrightLocatorExercise.summary}
          </p>
        </article>
      </section>
    </>
  );
}
