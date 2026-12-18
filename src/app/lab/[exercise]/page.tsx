import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { LabExercise } from "@/components/lab/LabExercise";
import { playwrightLocatorExercise } from "@/data/lab-exercises";
import { pageMetadata } from "@/lib/seo/metadata";

const exercises = [playwrightLocatorExercise];

export function generateStaticParams() {
  return exercises.map(({ exerciseId }) => ({ exercise: exerciseId }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ exercise: string }>;
}): Promise<Metadata> {
  const { exercise } = await params;
  const item = exercises.find(({ exerciseId }) => exerciseId === exercise);
  if (!item) {
    return {};
  }

  return pageMetadata(
    `${item.title} | Lab | OWA8`,
    item.summary,
    `/lab/${item.exerciseId}/`,
  );
}

export default async function LabExercisePage({
  params,
}: {
  params: Promise<{ exercise: string }>;
}) {
  const { exercise } = await params;
  const item = exercises.find(({ exerciseId }) => exerciseId === exercise);

  if (!item) {
    notFound();
  }

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Lab", href: "/lab/" },
          { label: item.title },
        ]}
      />
      <article>
        <header className="max-w-3xl border-b border-border pb-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
            Guided exercise · {item.difficulty}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight text-deep-navy sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            {item.summary}
          </p>
        </header>

        <section aria-labelledby="objective" className="py-8">
          <h2
            id="objective"
            className="font-heading text-xl font-semibold text-deep-navy"
          >
            Objective
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            {item.objective}
          </p>
        </section>

        <LabExercise
          choices={item.choices}
          correctChoiceId={item.correctChoiceId}
        />

        <section
          aria-labelledby="learning-explanation"
          className="mt-10 max-w-3xl border-t border-border pt-8"
        >
          <h2
            id="learning-explanation"
            className="font-heading text-xl font-semibold text-deep-navy"
          >
            Why it matters
          </h2>
          <p className="mt-3 leading-7 text-muted-foreground">
            {item.explanation}
          </p>
        </section>
      </article>
    </>
  );
}
