import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { validateContentMetadata, type ContentMetadata } from "../../schemas/content.ts";
import { journalCategories } from "../../data/registries.ts";

export type ContentItem = ContentMetadata & {
  filePath: string;
  body: string;
  route: string;
};

export class ContentValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentValidationError";
  }
}

export function getContentRoot() {
  return path.join(process.cwd(), "src", "content");
}

function discoverMdxFiles(directory: string): string[] {
  if (!fs.existsSync(directory)) {
    return [];
  }

  const entries = fs.readdirSync(directory, { withFileTypes: true });
  return entries
    .flatMap((entry) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        return discoverMdxFiles(entryPath);
      }
      return /\.mdx?$/.test(entry.name) ? [entryPath] : [];
    })
    .sort((a, b) => a.localeCompare(b));
}

export function getCanonicalRoute(metadata: ContentMetadata): string {
  switch (metadata.contentType) {
    case "learning-resource": {
      const subject = metadata.subjects[0];
      return `/learn/${subject}/${metadata.slug}/`;
    }
    case "article":
      return `/journal/${metadata.slug}/`;
    case "challenge":
      return `/challenges/${metadata.challengeId}/`;
    case "visual":
      return `/visual-knowledge/${metadata.slug}/`;
    case "project":
      return `/projects/${metadata.slug}/`;
    case "lab-exercise":
      return `/lab/${metadata.exerciseId}/`;
  }
}

function validateUniqueAndRelationships(items: ContentItem[]) {
  const slugs = new Map<string, string>();
  const routes = new Map<string, string>();
  const categorySlugs = new Set(journalCategories.map(({ slug }) => slug));

  for (const item of items) {
    if (item.contentType === "article" && categorySlugs.has(item.slug as (typeof journalCategories)[number]["slug"])) {
      throw new ContentValidationError(
        `Article slug "${item.slug}" conflicts with an approved Journal category route in ${item.filePath}`,
      );
    }

    const existingSlugFile = slugs.get(item.slug);
    if (existingSlugFile && existingSlugFile !== item.filePath) {
      throw new ContentValidationError(
        `Duplicate content slug "${item.slug}" in ${existingSlugFile} and ${item.filePath}`,
      );
    }
    slugs.set(item.slug, item.filePath);

    const existingRouteFile = routes.get(item.route);
    if (existingRouteFile && existingRouteFile !== item.filePath) {
      throw new ContentValidationError(
        `Duplicate canonical route "${item.route}" in ${existingRouteFile} and ${item.filePath}`,
      );
    }
    routes.set(item.route, item.filePath);
  }

  const referenceSlugs = new Set([
    ...items.map((item) => item.slug),
    ...items
      .filter((item) => item.contentType === "challenge")
      .map((item) => item.challengeId),
    ...items
      .filter((item) => item.contentType === "lab-exercise")
      .map((item) => item.exerciseId),
  ]);

  for (const item of items) {
    for (const reference of item.related) {
      if (!referenceSlugs.has(reference)) {
        throw new ContentValidationError(
          `Broken relationship "${reference}" in ${item.filePath}: referenced content was not found`,
        );
      }
    }

    if (item.status === "published") {
      for (const reference of item.related) {
        const target = items.find(
          (candidate) =>
            candidate.slug === reference ||
            (candidate.contentType === "challenge" &&
              candidate.challengeId === reference) ||
            (candidate.contentType === "lab-exercise" &&
              candidate.exerciseId === reference),
        );
        if (target?.status !== "published") {
          throw new ContentValidationError(
            `Broken relationship "${reference}" in ${item.filePath}: target must be published`,
          );
        }
      }
    }
  }
}

export function loadContentDirectory(
  contentRoot = getContentRoot(),
): ContentItem[] {
  const items = discoverMdxFiles(contentRoot).map((filePath) => {
    const source = fs.readFileSync(filePath, "utf8");
    const parsed = matter(source);
    const metadata = validateContentMetadata(parsed.data, filePath);

    return {
      ...metadata,
      filePath,
      body: parsed.content,
      route: getCanonicalRoute(metadata),
    };
  });

  validateUniqueAndRelationships(items);
  return items;
}

export function getPublishedContent(
  contentRoot = getContentRoot(),
): ContentItem[] {
  return loadContentDirectory(contentRoot).filter(
    (item) => item.status === "published",
  );
}

export function getContentBySlug(
  slug: string,
  contentRoot = getContentRoot(),
): ContentItem | undefined {
  return loadContentDirectory(contentRoot).find((item) => item.slug === slug);
}

export function getPublishedContentBySlug(
  slug: string,
  contentRoot = getContentRoot(),
): ContentItem | undefined {
  return getPublishedContent(contentRoot).find((item) => item.slug === slug);
}

export function getPublishedLearningResources(
  subject: string,
  contentRoot = getContentRoot(),
): ContentItem[] {
  return getPublishedContent(contentRoot).filter(
    (item) =>
      item.contentType === "learning-resource" &&
      item.subjects.includes(
        subject as Extract<
          ContentMetadata,
          { contentType: "learning-resource" }
        >["subjects"][number],
      ),
  );
}

export function getPublishedArticles(
  contentRoot = getContentRoot(),
): ContentItem[] {
  return getPublishedContent(contentRoot)
    .filter((item) => item.contentType === "article")
    .sort((a, b) =>
      (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
    );
}

export function getPublishedArticlesByCategory(
  category: string,
  contentRoot = getContentRoot(),
): ContentItem[] {
  return getPublishedArticles(contentRoot).filter(
    (item) =>
      item.contentType === "article" &&
      item.category === category,
  );
}

export function getPublishedVisuals(
  contentRoot = getContentRoot(),
): ContentItem[] {
  return getPublishedContent(contentRoot)
    .filter((item) => item.contentType === "visual")
    .sort((a, b) =>
      (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
    );
}

export function getPublishedVisualBySlug(
  slug: string,
  contentRoot = getContentRoot(),
): ContentItem | undefined {
  return getPublishedVisuals(contentRoot).find(
    (item) => item.contentType === "visual" && item.slug === slug,
  );
}

export function getLearningResource(
  subject: string,
  slug: string,
  contentRoot = getContentRoot(),
): ContentItem | undefined {
  return getPublishedContent(contentRoot).find(
    (item) =>
      item.contentType === "learning-resource" &&
      item.subjects.includes(
        subject as Extract<ContentMetadata, { contentType: "learning-resource" }>["subjects"][number],
      ) &&
      item.slug === slug,
  );
}

export function getPublishedChallenges(
  contentRoot = getContentRoot(),
): ContentItem[] {
  return getPublishedContent(contentRoot)
    .filter(
      (item) =>
        item.contentType === "challenge" &&
        (item.archived ?? false) === false,
    )
    .sort((a, b) =>
      (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
    );
}

export function getArchivedChallenges(
  contentRoot = getContentRoot(),
): ContentItem[] {
  return getPublishedContent(contentRoot)
    .filter(
      (item) =>
        item.contentType === "challenge" && item.archived === true,
    )
    .sort((a, b) =>
      (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
    );
}

export function getPublishedChallenge(
  slug: string,
  contentRoot = getContentRoot(),
): ContentItem | undefined {
  return getPublishedContent(contentRoot).find(
    (item) =>
      item.contentType === "challenge" &&
      (item.challengeId === slug || item.slug === slug),
  );
}

export function getPublishedLabExercises(
  contentRoot = getContentRoot(),
): ContentItem[] {
  return getPublishedContent(contentRoot)
    .filter((item) => item.contentType === "lab-exercise")
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getPublishedProjects(
  contentRoot = getContentRoot(),
): ContentItem[] {
  return getPublishedContent(contentRoot)
    .filter(
      (item) =>
        item.contentType === "project" &&
        item.projectStatus === "complete",
    )
    .sort((a, b) =>
      (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
    );
}

export function getPublishedProject(
  slug: string,
  contentRoot = getContentRoot(),
): ContentItem | undefined {
  return getPublishedProjects(contentRoot).find(
    (item) => item.contentType === "project" && item.slug === slug,
  );
}

export function getPublishedStaticRoutes(
  contentRoot = getContentRoot(),
): string[] {
  return getPublishedContent(contentRoot)
    .filter(
      (item) =>
        item.slug !== "__no-published-resource__" &&
        (item.contentType !== "project" ||
          item.projectStatus === "complete"),
    )
    .map((item) => item.route)
    .sort((a, b) => a.localeCompare(b));
}
