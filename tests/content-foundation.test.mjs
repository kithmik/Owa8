import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import remarkGfm from "remark-gfm";
import { compileMDX } from "next-mdx-remote/rsc";
import {
  loadContentDirectory,
  getPublishedContent,
  getPublishedStaticRoutes,
  getLearningResource,
  getPublishedLearningResources,
  getPublishedArticles,
  getPublishedArticlesByCategory,
} from "../src/lib/content/loader.ts";
import { validateContentMetadata } from "../src/schemas/content.ts";
import {
  buildSearchIndex,
  searchPublishedContent,
} from "../src/lib/search/index.ts";
import {
  getPublishedVisualBySlug,
  getPublishedVisuals,
} from "../src/lib/content/loader.ts";

function createTempContent(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "owa8-content-"));
  for (const [name, source] of Object.entries(files)) {
    const filePath = path.join(root, name);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, source);
  }
  return root;
}

function publishedLearning(slug = "first-steps", extra = "") {
  return `---
title: "First steps"
slug: "${slug}"
summary: "A published fixture."
contentType: "learning-resource"
author: "OWA8"
publishedAt: "2026-01-01"
subjects:
  - cpp
status: "published"
${extra}
---

Content.
`;
}

test("valid metadata is accepted and published retrieval works", () => {
  const root = createTempContent({
    "learn/cpp/first-steps.mdx": publishedLearning(),
  });

  assert.equal(loadContentDirectory(root).length, 1);
  assert.equal(getPublishedContent(root).length, 1);
  assert.deepEqual(getPublishedStaticRoutes(root), [
    "/learn/cpp/first-steps/",
  ]);
  assert.equal(
    getLearningResource("cpp", "first-steps", root)?.status,
    "published",
  );
});

test("missing required published metadata is rejected", () => {
  assert.throws(
    () =>
      validateContentMetadata(
        {
          title: "Missing fields",
          slug: "missing-fields",
          summary: "Summary",
          contentType: "learning-resource",
          subjects: ["cpp"],
          status: "published",
        },
        "tests/fixture.mdx",
      ),
    /author is required|publishedAt is required/,
  );
});

test("invalid dates, subjects, categories, and challenge answers are rejected", () => {
  assert.throws(
    () =>
      validateContentMetadata(
        {
          title: "Bad date",
          slug: "bad-date",
          summary: "Summary",
          contentType: "learning-resource",
          author: "OWA8",
          publishedAt: "2026-02-30",
          subjects: ["cpp"],
          status: "published",
        },
        "tests/bad-date.mdx",
      ),
    /valid calendar date/,
  );

  assert.throws(
    () =>
      validateContentMetadata(
        {
          title: "Bad subject",
          slug: "bad-subject",
          summary: "Summary",
          contentType: "learning-resource",
          subjects: ["not-a-subject"],
          status: "draft",
        },
        "tests/bad-subject.mdx",
      ),
    /subject/,
  );

  assert.throws(
    () =>
      validateContentMetadata(
        {
          title: "Bad category",
          slug: "bad-category",
          summary: "Summary",
          contentType: "article",
          category: "not-a-category",
          status: "draft",
        },
        "tests/bad-category.mdx",
      ),
    /category/,
  );
});

test("duplicate slugs and canonical routes are rejected", () => {
  const root = createTempContent({
    "learn/cpp/first.mdx": publishedLearning("same-slug"),
    "learn/python/second.mdx": publishedLearning("same-slug"),
  });

  assert.throws(
    () => loadContentDirectory(root),
    /Duplicate content slug "same-slug"/,
  );

  const routeRoot = createTempContent({
    "learn/cpp/first.mdx": publishedLearning("same-route"),
    "learn/cpp/second.mdx": publishedLearning("same-route"),
  });
  assert.throws(
    () => loadContentDirectory(routeRoot),
    /Duplicate content slug|Duplicate canonical route/,
  );
});

test("broken and unpublished relationships are rejected", () => {
  const missingRoot = createTempContent({
    "learn/cpp/first.mdx": publishedLearning(
      "first",
      "related:\n  - missing-item\n",
    ),
  });
  assert.throws(
    () => loadContentDirectory(missingRoot),
    /Broken relationship "missing-item"/,
  );

  const draftTargetRoot = createTempContent({
    "learn/cpp/first.mdx": publishedLearning(
      "first",
      "related:\n  - draft-item\n",
    ),
    "journal/draft.mdx": `---
title: "Draft target"
slug: "draft-item"
summary: "Draft"
contentType: "article"
category: "technology-discoveries"
status: "draft"
---
`,
  });
  assert.throws(
    () => loadContentDirectory(draftTargetRoot),
    /target must be published/,
  );
});

test("draft content is excluded from public collections and routes", () => {
  const root = createTempContent({
    "learn/cpp/published.mdx": publishedLearning("published"),
    "learn/cpp/draft.mdx": `---
title: "Draft"
slug: "draft"
summary: "Draft fixture"
contentType: "learning-resource"
subjects:
  - cpp
status: "draft"
---

Draft body.
`,
  });

  assert.equal(getPublishedContent(root).length, 1);
  assert.deepEqual(getPublishedStaticRoutes(root), [
    "/learn/cpp/published/",
  ]);
});

test("MDX compilation supports GFM tables", async () => {
  const result = await compileMDX({
    source: "| Name | Value |\n| --- | --- |\n| OWA8 | Test |",
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
  });

  assert.ok(result.content);
});

test("Learn resources are filtered by subject and article categories are resolved", () => {
  const root = createTempContent({
    "learn/cpp/first.mdx": publishedLearning("first"),
    "learn/python/python-first.mdx": `---
title: "Python first"
slug: "python-first"
summary: "A Python fixture."
contentType: "learning-resource"
author: "OWA8"
publishedAt: "2026-01-02"
subjects:
  - python
status: "published"
---
`,
    "journal/programming.mdx": `---
title: "Programming article"
slug: "programming-article"
summary: "A programming fixture."
contentType: "article"
author: "OWA8"
publishedAt: "2026-01-03"
category: "programming-tutorials"
status: "published"
---
`,
    "journal/security.mdx": `---
title: "Security article"
slug: "security-article"
summary: "A security fixture."
contentType: "article"
author: "OWA8"
publishedAt: "2026-01-04"
category: "cybersecurity"
status: "published"
---
`,
  });

  assert.equal(getPublishedLearningResources("cpp", root).length, 1);
  assert.equal(getPublishedLearningResources("python", root).length, 1);
  assert.equal(getPublishedLearningResources("playwright", root).length, 0);

  const articles = getPublishedArticles(root);
  assert.equal(articles.length, 2);
  assert.equal(getPublishedArticlesByCategory("cybersecurity", root).length, 1);
  assert.equal(
    getPublishedArticlesByCategory("technology-reviews", root).length,
    0,
  );
});

test("article slugs cannot conflict with Journal category routes", () => {
  const root = createTempContent({
    "journal/conflict.mdx": `---
title: "Route conflict"
slug: "cybersecurity"
summary: "This slug conflicts with a category."
contentType: "article"
author: "OWA8"
publishedAt: "2026-01-01"
category: "technology-reviews"
status: "published"
---
`,
  });

  assert.throws(
    () => loadContentDirectory(root),
    /conflicts with an approved Journal category route/,
  );
});

test("search index excludes drafts and sentinel records and uses canonical routes", () => {
  const root = createTempContent({
    "learn/cpp/published.mdx": publishedLearning("published"),
    "learn/cpp/draft.mdx": `---
title: "Private draft"
slug: "draft-search"
summary: "Must not enter search"
contentType: "learning-resource"
author: "OWA8"
publishedAt: "2026-01-01"
subjects:
  - cpp
status: "draft"
---
`,
  });

  const items = loadContentDirectory(root);
  items.push({
    ...items[0],
    slug: "__no-published-resource__",
    title: "Build sentinel",
    route: "/learn/cpp/__no-published-resource__/",
  });

  const index = buildSearchIndex(items);
  assert.equal(index.length, 1);
  assert.equal(index[0].route, "/learn/cpp/published/");
  assert.equal(searchPublishedContent(index, "first steps").length, 1);
  assert.equal(searchPublishedContent(index, "private draft").length, 0);
});

test("visual content resolves once and links to a single canonical route", () => {
  const root = createTempContent({
    "visual-knowledge/browser-test.mdx": `---
title: "Browser test lifecycle"
slug: "browser-test-lifecycle"
summary: "How a browser test moves from setup to an assertion."
contentType: "visual"
author: "OWA8"
publishedAt: "2026-01-01"
category: "infographics-visual-explanations"
tags:
  - playwright
  - testing
altText: "A browser test lifecycle diagram"
textEquivalent: "Test setup leads to a page, locator, action, assertion, and result."
asset: "/images/browser-test-lifecycle.svg"
status: "published"
---

The result confirms the expected page behavior.
`,
  });

  const visuals = getPublishedVisuals(root);
  assert.equal(visuals.length, 1);
  assert.equal(
    getPublishedVisualBySlug("browser-test-lifecycle", root)?.route,
    "/visual-knowledge/browser-test-lifecycle/",
  );

  const index = buildSearchIndex(loadContentDirectory(root));
  assert.equal(index[0].contentType, "Visual knowledge");
  assert.equal(
    searchPublishedContent(index, "browser test assertion")[0]?.route,
    "/visual-knowledge/browser-test-lifecycle/",
  );
});

test("visual metadata requires alt text when an asset is provided", () => {
  assert.throws(
    () =>
      validateContentMetadata(
        {
          title: "Missing alt",
          slug: "missing-alt",
          summary: "Summary",
          contentType: "visual",
          author: "OWA8",
          publishedAt: "2026-01-01",
          category: "infographics-visual-explanations",
          textEquivalent: "A text equivalent",
          asset: "/images/visual.svg",
          status: "published",
        },
        "tests/missing-visual-alt.mdx",
      ),
    /altText is required/,
  );
});
