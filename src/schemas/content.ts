import { z } from "zod";
import {
  journalCategories,
  learningSubjects,
  type JournalCategory,
  type LearningSubject,
} from "../data/registries.ts";

const learningSubjectSlugs = learningSubjects.map(({ slug }) => slug) as [
  LearningSubject,
  ...LearningSubject[],
];
const journalCategorySlugs = journalCategories.map(({ slug }) => slug) as [
  JournalCategory,
  ...JournalCategory[],
];

export const contentStatuses = ["draft", "published"] as const;
export const contentTypes = [
  "article",
  "learning-resource",
  "challenge",
  "visual",
  "project",
  "lab-exercise",
] as const;
export const levels = ["beginner", "intermediate", "advanced"] as const;

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Expected an ISO date in YYYY-MM-DD format")
  .refine((value) => {
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (
      date.getUTCFullYear() === year &&
      date.getUTCMonth() === month - 1 &&
      date.getUTCDate() === day
    );
  }, "Expected a valid calendar date");

const sourceSchema = z.object({
  title: z.string().trim().min(1),
  url: z.string().url(),
});

const baseSchema = z.object({
  title: z.string().trim().min(1),
  slug: z
    .string()
    .trim()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain lowercase letters, numbers, and hyphens",
    ),
  summary: z.string().trim().min(1),
  contentType: z.enum(contentTypes),
  author: z.string().trim().min(1).optional(),
  publishedAt: isoDate.optional(),
  lastUpdated: isoDate.optional(),
  category: z.enum(journalCategorySlugs).optional(),
  tags: z.array(z.string().trim().min(1)).default([]),
  subjects: z.array(z.enum(learningSubjectSlugs)).default([]),
  level: z.enum(levels).optional(),
  readingTimeMinutes: z.number().int().positive().optional(),
  related: z.array(z.string().trim().min(1)).default([]),
  sources: z.array(sourceSchema).default([]),
  status: z.enum(contentStatuses),
  featured: z.boolean().optional(),
});

export const learningResourceSchema = baseSchema.extend({
  contentType: z.literal("learning-resource"),
  subjects: z
    .array(z.enum(learningSubjectSlugs))
    .min(1, "A learning resource must reference at least one subject"),
  prerequisites: z.array(z.string().trim().min(1)).default([]),
  learningOutcomes: z.array(z.string().trim().min(1)).default([]),
  codeLanguage: z.string().trim().min(1).optional(),
  runtimeOrVersion: z.string().trim().min(1).optional(),
  estimatedMinutes: z.number().int().positive().optional(),
});

export const articleSchema = baseSchema.extend({
  contentType: z.literal("article"),
  category: z.enum(journalCategorySlugs),
});

export const challengeSchema = baseSchema.extend({
  contentType: z.literal("challenge"),
  challengeId: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Challenge ID must be a stable slug"),
  prompt: z.string().trim().min(1),
  difficulty: z.enum(levels),
  topic: z.string().trim().min(1),
  options: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        text: z.string().trim().min(1),
        explanation: z.string().trim().min(1).optional(),
      }),
    )
    .min(2),
  correctOptionId: z.string().trim().min(1),
  hints: z.array(z.string().trim().min(1)).min(1),
  explanation: z.string().trim().min(1),
  archived: z.boolean().default(false),
});

export const visualSchema = baseSchema.extend({
  contentType: z.literal("visual"),
  category: z.literal("infographics-visual-explanations"),
  altText: z.string().trim().min(1).optional(),
  textEquivalent: z.string().trim().min(1),
  asset: z
    .string()
    .trim()
    .min(1)
    .optional(),
}).refine(
  (value) => !value.asset || Boolean(value.altText),
  {
    message: "altText is required when a visual asset is provided",
    path: ["altText"],
  },
);

export const projectSchema = baseSchema.extend({
  contentType: z.literal("project"),
  projectStatus: z.enum([
    "planned",
    "in-progress",
    "experiment",
    "complete",
  ]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  demoUrl: z.string().url().optional(),
  repositoryUrl: z.string().url().optional(),
});

export const labExerciseSchema = baseSchema.extend({
  contentType: z.literal("lab-exercise"),
  exerciseId: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Exercise ID must be a stable slug"),
  objective: z.string().trim().min(1),
  difficulty: z.enum(levels),
  choices: z
    .array(
      z.object({
        id: z.string().trim().min(1),
        text: z.string().trim().min(1),
        explanation: z.string().trim().min(1),
      }),
    )
    .min(2),
  correctChoiceId: z.string().trim().min(1),
  explanation: z.string().trim().min(1),
});

export const contentSchema = z.discriminatedUnion("contentType", [
  learningResourceSchema,
  articleSchema,
  challengeSchema,
  visualSchema,
  projectSchema,
  labExerciseSchema,
]);

export type ContentMetadata = z.infer<typeof contentSchema>;

export function validateContentMetadata(
  data: unknown,
  filePath: string,
): ContentMetadata {
  const parsed = contentSchema.safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid content metadata in ${filePath}: ${issues}`);
  }

  const metadata = parsed.data;
  if (metadata.status === "published") {
    if (!metadata.author) {
      throw new Error(
        `Invalid content metadata in ${filePath}: author is required for published content`,
      );
    }
    if (!metadata.publishedAt) {
      throw new Error(
        `Invalid content metadata in ${filePath}: publishedAt is required for published content`,
      );
    }
  }

  if (
    metadata.contentType === "visual" &&
    metadata.asset &&
    !metadata.asset.startsWith("/")
  ) {
    throw new Error(
      `Invalid content metadata in ${filePath}: visual asset must be a public root-relative path`,
    );
  }

  if (metadata.contentType === "challenge") {
    const optionIds = new Set(metadata.options.map(({ id }) => id));
    if (!optionIds.has(metadata.correctOptionId)) {
      throw new Error(
        `Invalid content metadata in ${filePath}: correctOptionId must match a challenge option id`,
      );
    }
  }

  if (metadata.contentType === "lab-exercise") {
    const choiceIds = new Set(metadata.choices.map(({ id }) => id));
    if (!choiceIds.has(metadata.correctChoiceId)) {
      throw new Error(
        `Invalid content metadata in ${filePath}: correctChoiceId must match a lab exercise choice id`,
      );
    }
  }

  return metadata;
}
