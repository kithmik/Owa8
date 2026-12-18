"use client";

import { useState } from "react";
import type { LabChoice } from "@/lib/interactions/lab";
import { validateLabChoice } from "@/lib/interactions/lab";

export function LabExercise({
  choices,
  correctChoiceId,
}: {
  choices: LabChoice[];
  correctChoiceId: string;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const validation = submitted
    ? validateLabChoice(selected, correctChoiceId, choices)
    : null;

  function retry() {
    setSelected(null);
    setSubmitted(false);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.52fr_0.48fr]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
          Mock page
        </p>
        <div
          role="region"
          aria-label="Mock sign-in page"
          className="mt-3 rounded-sm border border-border bg-surface p-6"
        >
          <p className="font-heading text-2xl font-semibold text-deep-navy">
            Example account
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Continue to your workspace.
          </p>
          <button
            type="button"
            tabIndex={-1}
            className="mt-6 min-h-11 rounded-sm bg-deep-navy px-5 text-sm font-semibold text-white"
          >
            Sign in
          </button>
        </div>
      </div>

      <div>
        <fieldset>
          <legend className="font-heading text-lg font-semibold text-deep-navy">
            Choose the most reliable locator and assertion
          </legend>
          <div className="mt-4 space-y-3">
            {choices.map((choice) => (
              <label
                key={choice.id}
                className={`flex min-h-14 cursor-pointer items-start gap-3 rounded-sm border p-4 ${
                  selected === choice.id
                    ? "border-primary bg-surface-muted"
                    : "border-border bg-surface"
                }`}
              >
                <input
                  type="radio"
                  name="lab-choice"
                  value={choice.id}
                  checked={selected === choice.id}
                  disabled={submitted}
                  onChange={() => setSelected(choice.id)}
                  className="mt-1 size-4 shrink-0 accent-primary"
                />
                <code className="break-words text-sm leading-6 text-foreground">
                  {choice.text}
                </code>
              </label>
            ))}
          </div>
        </fieldset>

        {validation ? (
          <div
            role="status"
            aria-live="polite"
            className={`mt-5 border-l-4 px-4 py-4 ${
              validation.isCorrect
                ? "border-success bg-surface"
                : "border-error bg-surface"
            }`}
          >
            <p className="font-heading font-semibold text-deep-navy">
              {validation.isCorrect ? "Correct" : "Incorrect"}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {validation.message}
            </p>
          </div>
        ) : null}

        <div className="mt-5">
          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(Boolean(selected))}
              disabled={!selected}
              className="min-h-11 rounded-sm bg-primary px-5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Check choice
            </button>
          ) : (
            <button
              type="button"
              onClick={retry}
              className="min-h-11 rounded-sm border border-border px-5 text-sm font-semibold text-deep-navy"
            >
              Reset exercise
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
