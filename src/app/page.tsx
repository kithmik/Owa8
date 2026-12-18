import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "OWA8 — Explore. Learn. Build. Think.",
  "Explore technology through practical learning, browser-based tools, challenges, visual knowledge, and thoughtful technical discovery.",
  "/",
);

const learningSubjects = [
  {
    title: "C++",
    href: "/learn/cpp/",
    index: "01",
    description:
      "Build a strong foundation in systems programming, memory, and computational thinking.",
  },
  {
    title: "Python",
    href: "/learn/python/",
    index: "02",
    description:
      "Learn clear, practical Python concepts through approachable examples and problem solving.",
  },
  {
    title: "Playwright",
    href: "/learn/playwright/",
    index: "03",
    description:
      "Explore browser automation and reliable end-to-end testing for modern web applications.",
  },
] as const;

const secondarySubjects = [
  {
    title: "Software Testing",
    href: "/learn/software-testing/",
  },
  {
    title: "Cybersecurity",
    href: "/learn/cybersecurity/",
  },
  {
    title: "Computer Science",
    href: "/learn/computer-science/",
  },
] as const;

const tools = [
  {
    title: "JSON Formatter & Validator",
    href: "/tools/json-formatter-validator/",
    index: "01",
    description: "Format JSON and identify parsing problems clearly.",
  },
  {
    title: "Base64 Encoder & Decoder",
    href: "/tools/base64-encoder-decoder/",
    index: "02",
    description: "Convert text and Base64 values locally in your browser.",
  },
  {
    title: "UUID Generator",
    href: "/tools/uuid-generator/",
    index: "03",
    description: "Generate standards-compliant identifiers for development work.",
  },
] as const;

function ArrowLink({
  href,
  children,
  inverse = false,
}: {
  href: string;
  children: ReactNode;
  inverse?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold no-underline underline-offset-4 ${
        inverse
          ? "text-white hover:text-white hover:underline"
          : "text-primary hover:text-primary-hover hover:underline"
      }`}
    >
      {children}
      <span aria-hidden="true" className="text-lg leading-none">
        →
      </span>
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-deep-navy sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="grid items-center gap-12 pb-16 pt-6 sm:pb-20 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16 lg:pb-24 lg:pt-10"
      >
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
            Technology learning & discovery
          </p>
          <h1
            id="hero-title"
            className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-deep-navy sm:text-5xl lg:text-6xl"
          >
            Understand technology.
            <br />
            Put it to work.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            OWA8 helps curious people explore technology through practical
            learning, experimentation, useful tools, and thoughtful explanation.
          </p>
          <p className="mt-4 font-heading text-xl font-semibold text-deep-navy">
            Explore. Learn. Build. Think.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/learn/"
              className="inline-flex min-h-12 items-center justify-center rounded-sm bg-primary px-5 text-sm font-semibold text-white no-underline transition-colors hover:bg-primary-hover"
            >
              Explore Learning
            </Link>
            <Link
              href="/tools/"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-border bg-surface px-5 text-sm font-semibold text-deep-navy no-underline transition-colors hover:border-primary hover:text-primary"
            >
              Explore Tools
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden border-y border-border lg:max-w-none"
        >
          <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-40">
            {Array.from({ length: 24 }).map((_, index) => (
              <span
                key={index}
                className="border-b border-r border-border"
              />
            ))}
          </div>
          <div className="absolute left-[12%] top-[18%] size-28 rounded-full border border-secondary/40 sm:size-36" />
          <div className="absolute bottom-[12%] right-[10%] h-36 w-36 rotate-12 border border-primary/40 sm:h-44 sm:w-44" />
          <div className="absolute left-[20%] top-[24%] grid size-32 rotate-6 grid-cols-2 gap-2 rounded-sm border border-border bg-surface p-4 shadow-[0_16px_40px_rgba(15,23,42,0.08)] sm:size-40">
            <span className="rounded-[2px] bg-primary" />
            <span className="rounded-[2px] bg-secondary" />
            <span className="rounded-[2px] bg-accent" />
            <span className="rounded-[2px] bg-deep-navy" />
          </div>
          <span className="absolute bottom-[12%] left-[12%] font-mono text-xs text-muted-foreground">
            CURIOSITY → PRACTICE
          </span>
        </div>
      </section>

      <section
        aria-labelledby="learning-title"
        className="border-t border-border py-16 sm:py-20 lg:py-24"
      >
        <SectionHeading
          eyebrow="Start learning"
          title="Choose a subject. Follow the thread."
          description="Begin with a priority learning area, or continue into the broader foundations that support practical technical work."
        />

        <div className="mt-10 grid gap-px overflow-hidden border-y border-border bg-border md:grid-cols-3">
          {learningSubjects.map((subject) => (
            <Link
              key={subject.title}
              href={subject.href}
              className="group flex min-h-64 flex-col bg-surface p-6 no-underline transition-colors hover:bg-surface-muted sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  {subject.index}
                </span>
                <span
                  aria-hidden="true"
                  className="text-xl text-primary transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </div>
              <h3 className="mt-auto pt-16 font-heading text-3xl font-semibold text-deep-navy">
                {subject.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                {subject.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {secondarySubjects.map((subject) => (
            <Link
              key={subject.title}
              href={subject.href}
              className="flex min-h-14 items-center justify-between rounded-sm border-b border-border py-3 text-sm font-semibold text-deep-navy no-underline hover:border-primary hover:text-primary"
            >
              {subject.title}
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="tools-title"
        className="border-y border-border bg-surface py-16 sm:py-20 lg:py-24"
      >
        <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
          <SectionHeading
            eyebrow="Developer tools"
            title="Small tools. Clear utility."
            description="Useful browser-based utilities with simple interfaces, accessible results, and no account required."
          />
          <div className="border-t border-border">
            {tools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                className="group grid min-h-28 grid-cols-[2rem_1fr_auto] items-center gap-3 border-b border-border py-5 no-underline sm:gap-5"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {tool.index}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-deep-navy group-hover:text-primary sm:text-xl">
                    {tool.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {tool.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-xl text-primary transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="challenge-title"
        className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_0.45fr] lg:items-end lg:gap-16 lg:py-24"
      >
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Featured challenge
          </p>
          <h2
            id="challenge-title"
            className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-deep-navy sm:text-4xl"
          >
            Test what you understand.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Interactive technology challenges will help you inspect a problem,
            choose an answer, request a hint, and review a detailed explanation.
            Challenge content is introductory for now; no published challenge or
            daily schedule is implied.
          </p>
        </div>
        <div className="border-l-2 border-accent pl-5">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
            Challenge introduction
          </p>
          <div className="mt-4">
            <ArrowLink href="/challenges/">Explore challenges</ArrowLink>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="discover-title"
        className="border-t border-border py-16 sm:py-20 lg:py-24"
      >
        <SectionHeading
          eyebrow="Journal & visual knowledge"
          title="Read, observe, connect."
          description="Explore technical ideas through written commentary and accessible visual explanations."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <article className="border-t-2 border-secondary pt-6">
            <p className="font-mono text-xs text-muted-foreground">01 / Journal</p>
            <h3 className="mt-4 font-heading text-2xl font-semibold text-deep-navy">
              Ideas with context
            </h3>
            <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
              Read tutorials, technical reviews, learning experiences,
              discoveries, and thoughtful commentary across the OWA8 journal.
            </p>
            <div className="mt-5">
              <ArrowLink href="/journal/">Visit the Journal</ArrowLink>
            </div>
          </article>

          <article className="border-t-2 border-primary pt-6">
            <p className="font-mono text-xs text-muted-foreground">
              02 / Visual Knowledge
            </p>
            <h3 className="mt-4 font-heading text-2xl font-semibold text-deep-navy">
              See the structure
            </h3>
            <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
              Browse diagrams and visual explanations that make difficult
              technical relationships easier to understand, with text alternatives.
            </p>
            <div className="mt-5">
              <ArrowLink href="/visual-knowledge/">
                Explore Visual Knowledge
              </ArrowLink>
            </div>
          </article>
        </div>
      </section>

      <section
        aria-labelledby="closing-title"
        className="mb-[-2.5rem] rounded-sm bg-deep-navy px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Keep exploring
            </p>
            <h2
              id="closing-title"
              className="mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Follow a question into practical understanding.
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <ArrowLink href="/learn/" inverse>
              Explore Learning
            </ArrowLink>
            <ArrowLink href="/tools/" inverse>
              Explore Tools
            </ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
