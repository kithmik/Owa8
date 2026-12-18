import type { Metadata } from "next";
import Link from "next/link";
import { Braces, Binary, Fingerprint } from "lucide-react";
import { developerTools } from "@/data/tools";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Developer Tools | OWA8",
  "Use free, browser-local JSON, Base64, and UUID developer tools.",
  "/tools/",
);

const toolIcons = {
  "json-formatter-validator": Braces,
  "base64-encoder-decoder": Binary,
  "uuid-generator": Fingerprint,
} as const;

export default function ToolsPage() {
  return (
    <>
      <header className="max-w-3xl pb-12 sm:pb-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Developer Tools
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          Useful utilities, kept simple.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Format data, encode text, and generate identifiers without accounts
          or server uploads. Every tool processes input locally in your browser.
        </p>
      </header>

      <section
        aria-label="Developer tools"
        className="grid gap-px overflow-hidden border-y border-border bg-border md:grid-cols-3"
      >
        {developerTools.map((tool) => {
          const Icon = toolIcons[tool.slug];
          return (
            <Link
              key={tool.title}
              href={tool.href}
              className="group flex min-h-72 flex-col bg-surface p-6 no-underline sm:p-8"
            >
              <Icon
                aria-hidden="true"
                className="size-7 text-primary"
                strokeWidth={1.7}
              />
              <h2 className="mt-auto pt-12 font-heading text-2xl font-semibold text-deep-navy group-hover:text-primary">
                {tool.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {tool.description}
              </p>
              <span className="mt-5 font-semibold text-primary">
                Open tool →
              </span>
            </Link>
          );
        })}
      </section>
    </>
  );
}
