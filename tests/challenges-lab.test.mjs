import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  loadContentDirectory,
  getPublishedChallenges,
  getArchivedChallenges,
  getPublishedChallenge,
} from "../src/lib/content/loader.ts";
import { validateContentMetadata } from "../src/schemas/content.ts";
import { validateChallengeAnswer } from "../src/lib/interactions/challenge.ts";
import { validateLabChoice } from "../src/lib/interactions/lab.ts";
import { buildSearchIndex } from "../src/lib/search/index.ts";

function temporaryContent(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "owa8-interactive-"));
  for (const [name, source] of Object.entries(files)) {
    const filePath = path.join(root, name);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, source);
  }
  return root;
}

function challengeSource(extra = "") {
  return `---
title: "Choose a locator"
slug: "choose-a-locator"
summary: "A browser-testing question."
contentType: "challenge"
author: "OWA8"
publishedAt: "2026-01-01"
challengeId: "choose-a-locator"
difficulty: "beginner"
topic: "Playwright"
prompt: "Which locator identifies a sign-in button by user-visible behavior?"
options:
  - id: role
    text: "getByRole"
  - id: generated
    text: "Generated implementation ID"
correctOptionId: role
hints:
  - "Prefer accessible semantics."
explanation: "The accessible role and name describe the control."
status: "published"
${extra}
---
`;
}

test("challenge metadata validates and correct answer reference exists", () => {
  assert.doesNotThrow(() =>
    validateContentMetadata(
      {
        title: "Challenge",
        slug: "challenge",
        summary: "Summary",
        contentType: "challenge",
        challengeId: "challenge",
        prompt: "Question?",
        difficulty: "beginner",
        topic: "Testing",
        options: [
          { id: "a", text: "A" },
          { id: "b", text: "B" },
        ],
        correctOptionId: "a",
        hints: ["Hint"],
        explanation: "Explanation",
        status: "draft",
      },
      "tests/challenge.mdx",
    ),
  );

  assert.throws(
    () =>
      validateContentMetadata(
        {
          title: "Challenge",
          slug: "challenge",
          summary: "Summary",
          contentType: "challenge",
          challengeId: "challenge",
          prompt: "Question?",
          difficulty: "beginner",
          topic: "Testing",
          options: [
            { id: "a", text: "A" },
            { id: "b", text: "B" },
          ],
          correctOptionId: "missing",
          hints: ["Hint"],
          explanation: "Explanation",
          status: "draft",
        },
        "tests/bad-challenge.mdx",
      ),
    /must match/,
  );
});

test("published and archived challenge filtering excludes drafts", () => {
  const root = temporaryContent({
    "challenges/active.mdx": challengeSource(),
    "challenges/archive.mdx": challengeSource(
      "archived: true\n",
    ).replace("slug: \"choose-a-locator\"", 'slug: "archived-locator"').replace("challengeId: \"choose-a-locator\"", 'challengeId: "archived-locator"'),
    "challenges/draft.mdx": challengeSource()
      .replace('slug: "choose-a-locator"', 'slug: "draft-locator"')
      .replace('challengeId: "choose-a-locator"', 'challengeId: "draft-locator"')
      .replace('status: "published"', 'status: "draft"'),
  });

  assert.equal(getPublishedChallenges(root).length, 1);
  assert.equal(getArchivedChallenges(root).length, 1);
  assert.equal(getPublishedChallenge("draft-locator", root), undefined);
});

test("challenge answer validation and retry state helper are testable", () => {
  assert.equal(
    validateChallengeAnswer(null, "correct", "The explanation.").isCorrect,
    false,
  );
  assert.equal(
    validateChallengeAnswer("incorrect", "correct", "The explanation.", "A distractor.")
      .isCorrect,
    false,
  );
  assert.equal(
    validateChallengeAnswer("correct", "correct", "The explanation.").isCorrect,
    true,
  );
});

test("lab choices validate correct, incorrect, and missing selections", () => {
  const choices = [
    {
      id: "role",
      text: "Accessible role",
      explanation: "Role is stable.",
    },
    {
      id: "id",
      text: "Generated ID",
      explanation: "Generated IDs are brittle.",
    },
  ];

  assert.equal(validateLabChoice(null, "role", choices).isCorrect, false);
  assert.equal(validateLabChoice("id", "role", choices).isCorrect, false);
  assert.equal(validateLabChoice("role", "role", choices).isCorrect, true);
});

test("lab exercise metadata validates choice references", () => {
  assert.doesNotThrow(() =>
    validateContentMetadata(
      {
        title: "Lab",
        slug: "lab",
        summary: "Summary",
        contentType: "lab-exercise",
        exerciseId: "lab",
        objective: "Objective",
        difficulty: "beginner",
        choices: [
          { id: "a", text: "A", explanation: "Explanation A" },
          { id: "b", text: "B", explanation: "Explanation B" },
          { id: "b", text: "B", explanation: "Explanation B" },
        ],
        correctChoiceId: "a",
        explanation: "Overall explanation",
        status: "draft",
      },
      "tests/lab.mdx",
    ),
  );

  assert.throws(
    () =>
      validateContentMetadata(
        {
          title: "Lab",
          slug: "lab",
          summary: "Summary",
          contentType: "lab-exercise",
          exerciseId: "lab",
          objective: "Objective",
          difficulty: "beginner",
          choices: [
            { id: "a", text: "A", explanation: "Explanation A" },
            { id: "b", text: "B", explanation: "Explanation B" },
          ],
          correctChoiceId: "missing",
          explanation: "Overall explanation",
          status: "draft",
        },
        "tests/bad-lab.mdx",
      ),
    /must match/,
  );
});

test("published challenge records enter search with canonical routes", () => {
  const root = temporaryContent({
    "challenges/active.mdx": challengeSource(),
  });
  const items = loadContentDirectory(root);
  const index = buildSearchIndex(items);
  assert.equal(index.length, 1);
  assert.equal(index[0].contentType, "Challenge");
  assert.equal(index[0].route, "/challenges/choose-a-locator/");
});
