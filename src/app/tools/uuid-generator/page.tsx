import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { UuidTool } from "@/components/tools/UuidTool";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "UUID Generator | OWA8",
  "Generate standards-compliant UUID v4 values locally in your browser.",
  "/tools/uuid-generator/",
);

export default function UuidPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools/" },
          { label: "UUID Generator" },
        ]}
      />
      <header className="max-w-3xl border-b border-border pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Developer tool
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          UUID Generator
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Generate one or many UUID v4 values using secure browser cryptography.
        </p>
      </header>
      <div className="py-8">
        <UuidTool />
      </div>
      <p className="border-t border-border pt-5 text-sm text-muted-foreground">
        UUID generation happens only in this browser and does not send or store
        generated values on OWA8 servers.
      </p>
    </>
  );
}
