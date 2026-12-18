"use client";

import { useState } from "react";
import { validateChallengeAnswer } from "@/lib/interactions/challenge";

export type ChallengeOption = {
  id: string;
  text: string;
  explanation?: string;
};

export function ChallengeExperience({
  options,
  correctOptionId,
  prompt,
  hints,
  explanation,
}: {
  options: ChallengeOption[];
  correctOptionId: string;
  prompt: string;
  hints: string[];
  explanation: string;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);

  const selectedOption = options.find(({ id }) => id === selected);
  const validation = submitted
    ? validateChallengeAnswer(
        selected,
        correctOptionId,
        explanation,
        selectedOption?.explanation,
      )
    : null;

  function submit() {
    if (!submitted && selected) {
      setSubmitted(true);
    }
  }

  function retry() {
    setSelected(null);
    setSubmitted(false);
  }

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="font-heading text-xl font-semibold leading-7 text-deep-navy">
          {prompt}
        </legend>
        <div className="mt-5 space-y-3">
          {options.map((option) => (
            <label
              key={option.id}
              className={`flex min-h-14 cursor-pointer items-start gap-3 rounded-sm border p-4 ${
                selected === option.id
                  ? "border-primary bg-surface-muted"
                  : "border-border bg-surface"
              }`}
            >
              <input
                type="radio"
                name="challenge-answer"
                value={option.id}
                checked={selected === option.id}
                disabled={submitted}
                onChange={() => setSelected(option.id)}
                className="mt-1 size-4 shrink-0 accent-primary"
              />
              <span className="leading-6 text-foreground">{option.text}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {hints.length > 0 ? (
        <div className="mt-5">
          {!hintVisible ? (
            <button
              type="button"
              onClick={() => setHintVisible(true)}
              className="min-h-11 rounded-sm border border-border px-4 text-sm font-semibold text-deep-navy"
            >
              Show hint
            </button>
          ) : (
            <p className="rounded-sm border-l-2 border-accent pl-4 text-sm leading-6 text-muted-foreground">
              <strong className="text-deep-navy">Hint:</strong>{" "}
              {hints.join(" ")}
            </p>
          )}
        </div>
      ) : null}

      {validation ? (
        <div
          role="status"
          aria-live="polite"
          className={`mt-6 rounded-sm border-l-4 px-4 py-4 ${
            validation.isCorrect
              ? "border-success bg-surface"
              : "border-error bg-surface"
          }`}
        >
          <p className="font-heading text-lg font-semibold text-deep-navy">
            {validation.isCorrect ? "Correct" : "Incorrect"}
          </p>
          <p className="mt-2 leading-7 text-muted-foreground">
            {validation.message}
          </p>
          {!validation.isCorrect ? (
            <p className="mt-3 text-sm text-muted-foreground">
              Detailed explanation: {explanation}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={submit}
            disabled={!selected}
            className="min-h-11 rounded-sm bg-primary px-5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Check answer
          </button>
        ) : (
          <button
            type="button"
            onClick={retry}
            className="min-h-11 rounded-sm border border-border px-5 text-sm font-semibold text-deep-navy"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
