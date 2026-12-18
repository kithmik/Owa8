import type { Metadata } from "next";
import Link from "next/link";
import { getArchivedChallenges, getPublishedChallenges } from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Challenges | OWA8",
  "Practice technology concepts with interactive questions and detailed explanations.",
  "/challenges/",
);

export default function ChallengesPage() {
  const challenges = getPublishedChallenges();
  const archivedCount = getArchivedChallenges().length;

  return (
    <>
      <header className="max-w-3xl pb-12 sm:pb-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Challenges
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          Check what you understand.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Work through focused multiple-choice questions, request hints, and
          review explanations. There is no account or daily publishing promise.
        </p>
        <Link
          href="/challenges/archive/"
          className="mt-5 inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-primary no-underline hover:underline"
        >
          Browse the archive{archivedCount > 0 ? ` (${archivedCount})` : ""}
        </Link>
      </header>

      <section aria-labelledby="available-challenges">
        <h2
          id="available-challenges"
          className="border-b border-border pb-4 font-heading text-2xl font-semibold text-deep-navy"
        >
          Available challenges
        </h2>
        {challenges.length > 0 ? (
          challenges.map((challenge) => (
            <article key={challenge.slug} className="border-b border-border py-6">
              {challenge.contentType === "challenge" ? (
                <>
                  <div className="flex flex-wrap gap-x-4 text-xs text-muted-foreground">
                    <span>{challenge.topic}</span>
                    <span className="capitalize">{challenge.difficulty}</span>
                  </div>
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
              No published challenges yet
            </p>
            <p className="mt-2 max-w-xl text-muted-foreground">
              The challenge experience is ready, but no active challenge is
              published at this time.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
