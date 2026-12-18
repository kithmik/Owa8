import type { Metadata } from "next";
import Link from "next/link";
import { getArchivedChallenges } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Challenge Archive | OWA8",
  "Browse published archived OWA8 challenges.",
  "/challenges/archive/",
);

export default function ChallengeArchivePage() {
  const challenges = getArchivedChallenges();

  return (
    <>
      <header className="max-w-3xl pb-12 sm:pb-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Challenge archive
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          Previous challenges
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Review archived challenges that remain useful for practice.
        </p>
      </header>

      <section aria-labelledby="archived-challenges">
        <h2
          id="archived-challenges"
          className="border-b border-border pb-4 font-heading text-2xl font-semibold text-deep-navy"
        >
          Archived
        </h2>
        {challenges.length > 0 ? (
          challenges.map((challenge) => (
            <article key={challenge.slug} className="border-b border-border py-6">
              {challenge.contentType === "challenge" ? (
                <>
                  <p className="text-xs text-muted-foreground">
                    Archived · {challenge.topic} · {challenge.difficulty}
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-semibold text-deep-navy">
                    <Link
                      href={challenge.route}
                      className="no-underline hover:text-primary hover:underline"
                    >
                      {challenge.title}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                    {challenge.summary}
                  </p>
                </>
              ) : null}
            </article>
          ))
        ) : (
          <div className="py-10">
            <p className="font-heading text-xl font-semibold text-deep-navy">
              No archived challenges
            </p>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Archived challenges will appear here when published challenges
              are marked as archived.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
