import assert from "node:assert/strict";
import test from "node:test";
import { getSearchIndexRecords } from "../src/lib/search/index.ts";
import { createSitemap } from "../src/lib/seo/sitemap.ts";
import { developerTools } from "../src/data/tools.ts";

test("the public search index includes approved developer tools at canonical routes", () => {
  const records = getSearchIndexRecords();
  const tools = records.filter((record) => record.contentType === "Developer tool");

  assert.deepEqual(
    tools.map(({ route }) => route).sort(),
    [
      "/tools/base64-encoder-decoder/",
      "/tools/json-formatter-validator/",
      "/tools/uuid-generator/",
    ],
  );
  assert.ok(tools.every((record) => record.title && record.summary));
  assert.ok(
    records.every(
      (record) => !record.route.includes("__no-published-"),
    ),
  );
});

test("the sitemap excludes drafts, sentinels, and incomplete projects", () => {
  const entries = createSitemap(
    ["/", "/tools/", ...developerTools.map(({ href }) => href)],
    [
      {
        contentType: "article",
        slug: "published",
        status: "published",
        route: "/journal/published/",
      },
      {
        contentType: "article",
        slug: "draft",
        status: "draft",
        route: "/journal/draft/",
      },
      {
        contentType: "learning-resource",
        slug: "__no-published-resource__",
        status: "published",
        route: "/learn/cpp/__no-published-resource__/",
      },
      {
        contentType: "project",
        slug: "in-progress",
        status: "published",
        projectStatus: "in-progress",
        route: "/projects/in-progress/",
      },
      {
        contentType: "project",
        slug: "complete",
        status: "published",
        projectStatus: "complete",
        route: "/projects/complete/",
      },
    ],
  );
  const urls = entries.map(({ url }) => url);

  assert.deepEqual(urls, [
    "https://owa8.com/",
    "https://owa8.com/tools/",
    "https://owa8.com/tools/json-formatter-validator/",
    "https://owa8.com/tools/base64-encoder-decoder/",
    "https://owa8.com/tools/uuid-generator/",
    "https://owa8.com/journal/published/",
    "https://owa8.com/projects/complete/",
  ]);
});
