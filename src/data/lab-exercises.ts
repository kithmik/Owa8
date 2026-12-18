import { labExerciseSchema } from "../schemas/content.ts";

export const playwrightLocatorExercise = labExerciseSchema.parse({
  title: "Choose a reliable Playwright locator",
  slug: "playwright-locator-assertion",
  summary:
    "Practice selecting an accessible locator and visible-state assertion for a sign-in button.",
  contentType: "lab-exercise",
  author: "OWA8",
  publishedAt: "2026-01-01",
  subjects: ["playwright", "software-testing"],
  level: "beginner",
  tags: ["Playwright", "Locators", "Assertions"],
  related: [],
  sources: [],
  status: "published",
  exerciseId: "playwright-locator-assertion",
  objective:
    "Choose a locator and assertion that identify the page's primary sign-in action from a user's perspective.",
  difficulty: "beginner",
  choices: [
    {
      id: "accessible-role",
      text: "getByRole('button', { name: 'Sign in' }), then assert it is visible",
      explanation:
        "This uses the accessible role and visible name exposed to users and assistive technology.",
    },
    {
      id: "generated-id",
      text: "Locate '#button-4821' and assert it exists",
      explanation:
        "A generated implementation ID is brittle and does not describe the control's accessible purpose.",
    },
    {
      id: "first-button",
      text: "Locate the first button on the page and assert it is attached",
      explanation:
        "The first matching button depends on page structure and an attached element can exist without being visible.",
    },
  ],
  correctChoiceId: "accessible-role",
  explanation:
    "A role and accessible name describe what the control is and how it is identified by the user. A visibility assertion checks the rendered result rather than only DOM attachment.",
});
