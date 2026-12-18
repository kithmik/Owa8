import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "About | OWA8",
  "Learn about OWA8, an independent space for practical technology learning and exploration.",
  "/about/",
);

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
        About OWA8
      </p>
      <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
        Explore. Learn. Build. Think.
      </h1>
      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        OWA8 is a place to understand technology through practical learning,
        exploration, and experimentation. It brings together learning
        resources, browser-based tools, interactive exercises, and visual
        explanations.
      </p>
      <p className="mt-4 leading-7 text-muted-foreground">
        The site is designed to make technical ideas approachable while
        encouraging careful thinking and hands-on practice.
      </p>
    </article>
  );
}
