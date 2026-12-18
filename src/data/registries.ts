export const learningSubjects = [
  {
    slug: "cpp",
    title: "C++",
    introduction:
      "Develop a working understanding of C++ programs, types, control flow, functions, and the tools used to compile and run them.",
    learning:
      "Programming fundamentals, memory-aware thinking, debugging, and building complete small programs.",
  },
  {
    slug: "python",
    title: "Python",
    introduction:
      "Learn clear Python concepts through approachable examples, practical problem solving, and readable program structure.",
    learning:
      "Syntax, data, control flow, functions, exceptions, collections, and everyday debugging.",
  },
  {
    slug: "playwright",
    title: "Playwright",
    introduction:
      "Explore browser automation and end-to-end testing with user-visible behavior, reliable locators, and actionable results.",
    learning:
      "Browser testing fundamentals, locators, assertions, isolation, waits, and flaky-test diagnosis.",
  },
  {
    slug: "software-testing",
    title: "Software Testing",
    introduction:
      "Build a practical foundation for choosing test levels, defining expected behavior, and reporting reproducible defects.",
    learning:
      "Testing fundamentals, test cases, boundary conditions, bug reports, and test scope.",
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    introduction:
      "Understand defensive security concepts, risk, authentication, authorization, and safe approaches to security learning.",
    learning:
      "Security fundamentals, threats and assets, authentication, authorization, and defensive web concepts.",
  },
  {
    slug: "computer-science",
    title: "Computer Science",
    introduction:
      "Connect core computer science ideas to practical programs through careful examples and computational reasoning.",
    learning:
      "Data structures, tradeoffs, complexity, program data flow, and algorithmic thinking.",
  },
] as const;

export const journalCategories = [
  {
    slug: "programming-tutorials",
    title: "Programming Tutorials",
  },
  {
    slug: "software-testing-qa",
    title: "Software Testing and QA",
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
  },
  {
    slug: "technology-reviews",
    title: "Technology Reviews",
  },
  {
    slug: "personal-thoughts-opinions",
    title: "Personal Thoughts and Opinions",
  },
  {
    slug: "learning-experiences",
    title: "Learning Experiences",
  },
  {
    slug: "technology-discoveries",
    title: "Technology Discoveries",
  },
  {
    slug: "infographics-visual-explanations",
    title: "Infographics and Visual Explanations",
  },
] as const;

export type LearningSubject = (typeof learningSubjects)[number]["slug"];
export type JournalCategory = (typeof journalCategories)[number]["slug"];

