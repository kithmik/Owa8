import fs from "node:fs";
import path from "node:path";
import { learningSubjects, journalCategories } from "../../data/registries.ts";
import {
  getPublishedContent,
  type ContentItem,
} from "../content/loader.ts";
import { normalizeSearchText } from "./query.ts";
import { playwrightLocatorExercise } from "../../data/lab-exercises.ts";
import { developerTools } from "../../data/tools.ts";

export type SearchRecord = {
  title: string;
  summary: string;
  route: string;
  contentType:
    | "Learning resource"
    | "Journal article"
    | "Visual knowledge"
    | "Challenge"
    | "Lab exercise"
    | "Developer tool";
  category: string;
  subject: string;
  tags: string[];
  content: string;
  publishedAt?: string;
};

export { normalizeSearchText };

export function stripMdxText(source: string) {
  return normalizeSearchText(
    source
      .replace(/^---[\s\S]*?---\s*/, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\[[^\]]+\]\([^)]+\)/g, "$1")
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1"),
  ).slice(0, 5000);
}

export function searchPublishedContent(
  items: SearchRecord[],
  query: string,
) {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) {
    return [];
  }

  const terms = normalizedQuery.split(" ").filter(Boolean);
  return items
    .map((item) => {
      const title = normalizeSearchText(item.title);
      const summary = normalizeSearchText(item.summary);
      const category = normalizeSearchText(item.category);
      const subject = normalizeSearchText(item.subject);
      const tags = normalizeSearchText(item.tags.join(" "));
      const content = normalizeSearchText(item.content);

      const haystack = [
        title,
        summary,
        category,
        subject,
        tags,
        content,
      ].join(" ");

      if (!terms.every((term) => haystack.includes(term))) {
        return null;
      }

      let score = 0;
      if (title === normalizedQuery) {
        score += 100;
      } else if (title.includes(normalizedQuery)) {
        score += 50;
      }
      if (subject.includes(normalizedQuery)) {
        score += 20;
      }
      if (category.includes(normalizedQuery)) {
        score += 20;
      }
      if (tags.includes(normalizedQuery)) {
        score += 15;
      }
      if (summary.includes(normalizedQuery)) {
        score += 10;
      }
      score += terms.filter((term) => title.includes(term)).length * 5;

      return { item, score };
    })
    .filter(
      (result): result is { item: SearchRecord; score: number } =>
        result !== null,
    )
    .sort(
      (a, b) =>
        b.score - a.score ||
        (b.item.publishedAt ?? "").localeCompare(
          a.item.publishedAt ?? "",
        ) ||
        a.item.title.localeCompare(b.item.title),
    )
    .map(({ item }) => item);
}

export function buildSearchIndex(items: ContentItem[]) {
  return items
    .filter(
      (item) =>
        item.status === "published" &&
        item.slug !== "__no-published-resource__" &&
        (item.contentType === "learning-resource" ||
          item.contentType === "article" ||
          item.contentType === "visual" ||
          item.contentType === "challenge" ||
          item.contentType === "lab-exercise"),
    )
    .map<SearchRecord>((item) => {
      let contentType: SearchRecord["contentType"];
      let category = "";
      let subject = "";

      if (item.contentType === "learning-resource") {
        contentType = "Learning resource";
        subject =
          learningSubjects
            .find((candidate) => item.subjects.includes(candidate.slug))
            ?.title ?? item.subjects.join(", ");
      } else if (item.contentType === "article") {
        contentType = "Journal article";
        category =
          journalCategories.find(
            (candidate) => candidate.slug === item.category,
          )?.title ?? "";
      } else {
        if (item.contentType === "visual") {
          contentType = "Visual knowledge";
          category = "Infographics and Visual Explanations";
        } else if (item.contentType === "challenge") {
          contentType = "Challenge";
          category = item.topic;
          subject = item.topic;
        } else {
          contentType = "Lab exercise";
          category = "Interactive Lab";
          subject = item.subjects.join(", ");
        }
      }

      return {
        title: item.title,
        summary: item.summary,
        route: item.route,
        contentType,
        category,
        subject,
        tags: item.tags,
        content: stripMdxText(item.body),
        ...(item.publishedAt ? { publishedAt: item.publishedAt } : {}),
      };
    })
    .sort(
      (a, b) =>
        (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "") ||
        a.title.localeCompare(b.title),
    );
}

export function getSearchIndexRecords() {
  const records = buildSearchIndex(getPublishedContent());
  records.push(
    ...developerTools.map((tool) => ({
      title: tool.title,
      summary: tool.description,
      route: tool.href,
      contentType: "Developer tool" as const,
      category: "Developer Tools",
      subject: "",
      tags: [],
      content: normalizeSearchText(tool.searchText),
    })),
  );
  records.push({
    title: playwrightLocatorExercise.title,
    summary: playwrightLocatorExercise.summary,
    route: `/lab/${playwrightLocatorExercise.exerciseId}/`,
    contentType: "Lab exercise",
    category: "Interactive Lab",
    subject: "Playwright",
    tags: [...playwrightLocatorExercise.tags],
    content: normalizeSearchText(
      `${playwrightLocatorExercise.objective} ${playwrightLocatorExercise.explanation}`,
    ),
  });
  return records.sort(
    (a, b) =>
      a.title.localeCompare(b.title),
  );
}

export function writeSearchIndex(
  outputPath = path.join(process.cwd(), "public", "search-index.json"),
) {
  const records = getSearchIndexRecords();
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, `${JSON.stringify(records, null, 2)}\n`);
  return records;
}
