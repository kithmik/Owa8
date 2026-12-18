import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Contact | OWA8",
  "Contact information for OWA8.",
  "/contact/",
);

export default function ContactPage() {
  return (
    <article className="mx-auto max-w-3xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
        Contact
      </p>
      <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
        Get in touch
      </h1>
      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        A public contact address has not been configured for OWA8 yet. We
        cannot receive messages through this page at this time.
      </p>
    </article>
  );
}
