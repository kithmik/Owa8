import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { JsonTool } from "@/components/tools/JsonTool";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "JSON Formatter and Validator | OWA8",
  "Format and validate JSON locally in your browser with clear syntax feedback.",
  "/tools/json-formatter-validator/",
);

export default function JsonFormatterPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools/" },
          { label: "JSON Formatter & Validator" },
        ]}
      />
      <header className="max-w-3xl border-b border-border pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Developer tool
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          JSON Formatter & Validator
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Format nested JSON for readability or validate it without changing
          your original input.
        </p>
      </header>
      <div className="py-8">
        <JsonTool />
      </div>
      <p className="border-t border-border pt-5 text-sm text-muted-foreground">
        Your JSON is processed only in this browser and is not sent to OWA8 or
        an external service.
      </p>
    </>
  );
}
