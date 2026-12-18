import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ChallengeExperience } from "@/components/challenges/ChallengeExperience";
import {
  getPublishedChallenge,
  getPublishedChallenges,
  getArchivedChallenges,
} from "@/lib/content/loader";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  const challenges = [
    ...getPublishedChallenges(),
    ...getArchivedChallenges(),
  ];
  if (challenges.length === 0) {
    return [{ slug: "__no-published-challenge__" }];
  }
  return challenges.map((challenge) => ({
    slug:
      challenge.contentType === "challenge"
        ? challenge.challengeId
        : challenge.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const challenge = getPublishedChallenge(slug);
  if (!challenge) {
    return {};
  }

  return pageMetadata(
    `${challenge.title} | Challenges | OWA8`,
    challenge.summary,
    challenge.route,
  );
}

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const challenge = getPublishedChallenge(slug);

  if (!challenge || challenge.contentType !== "challenge") {
    notFound();
  }

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Challenges", href: "/challenges/" },
          ...(challenge.archived
            ? [
                {
                  label: "Archive",
                  href: "/challenges/archive/",
                },
              ]
            : []),
          { label: challenge.title },
        ]}
      />
      <article className="mx-auto max-w-[47.5rem]">
        <header className="border-b border-border pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
            {challenge.topic} · {challenge.difficulty}
          </p>
          {challenge.archived ? (
            <p className="mt-3 text-sm font-semibold text-accent">
              Archived challenge
            </p>
          ) : null}
          <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight text-deep-navy sm:text-5xl">
            {challenge.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {challenge.summary}
          </p>
          {challenge.tags.length > 0 ? (
            <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
              {challenge.tags.map((tag) => (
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
        <ChallengeExperience
          options={challenge.options}
          correctOptionId={challenge.correctOptionId}
          prompt={challenge.prompt}
          hints={challenge.hints}
          explanation={challenge.explanation}
        />
      </article>
    </>
  );
}
