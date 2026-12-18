import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Privacy | OWA8",
  "How OWA8 handles information when you use this website.",
  "/privacy/",
);

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
        Privacy
      </p>
      <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
        Privacy at OWA8
      </h1>
      <p className="mt-6 leading-7 text-muted-foreground">
        OWA8 does not provide accounts, a contact form, or user submissions.
        The developer tools process their input in your browser and do not send
        it to an OWA8 application service. Search runs against a static index;
        your search term is placed in the page URL and may remain in your
        browser history.
      </p>
      <p className="mt-4 leading-7 text-muted-foreground">
        This site does not add analytics or tracking cookies. The hosting
        provider may process standard request information, such as IP
        addresses and requested URLs, according to its configuration and
        policies. OWA8 cannot describe or control those hosting logs here.
      </p>
      <p className="mt-4 leading-7 text-muted-foreground">
        If the site’s data practices change, this page should be updated to
        explain those changes.
      </p>
    </article>
  );
}
