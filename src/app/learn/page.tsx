import type { Metadata } from "next";
import Link from "next/link";
import { learningSubjects } from "@/data/registries";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Learn | OWA8",
  "Explore OWA8 learning destinations for C++, Python, Playwright, software testing, cybersecurity, and computer science.",
  "/learn/",
);

export default function LearnPage() {
  return (
    <>
      <header className="max-w-3xl pb-12 sm:pb-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Learn
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          Start where curiosity meets practice.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Choose a subject to explore clear explanations, practical examples,
          and useful foundations for continuing your learning.
        </p>
      </header>

      <section aria-label="Learning subjects" className="border-t border-border">
        {learningSubjects.map((subject, index) => (
          <Link
            key={subject.slug}
            href={`/learn/${subject.slug}/`}
            className="group grid gap-4 border-b border-border py-7 no-underline sm:grid-cols-[3rem_0.45fr_1fr_auto] sm:items-start"
          >
            <span className="font-mono text-xs text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="font-heading text-2xl font-semibold text-deep-navy group-hover:text-primary">
              {subject.title}
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              {subject.introduction}
            </p>
            <span aria-hidden="true" className="text-xl text-primary">
              →
            </span>
          </Link>
        ))}
      </section>
    </>
  );
}
