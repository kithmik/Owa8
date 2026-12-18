import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { Base64Tool } from "@/components/tools/Base64Tool";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata(
  "Base64 Encoder and Decoder | OWA8",
  "Encode and decode UTF-8 text with Base64 locally in your browser.",
  "/tools/base64-encoder-decoder/",
);

export default function Base64Page() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools/" },
          { label: "Base64 Encoder & Decoder" },
        ]}
      />
      <header className="max-w-3xl border-b border-border pb-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
          Developer tool
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl">
          Base64 Encoder & Decoder
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Convert text to Base64 or decode Base64 back to UTF-8 text.
        </p>
        <p className="mt-3 rounded-sm border-l-2 border-accent pl-4 text-sm leading-6 text-muted-foreground">
          Base64 is an encoding format, not encryption. It does not provide
          confidentiality.
        </p>
      </header>
      <div className="py-8">
        <Base64Tool />
      </div>
      <p className="border-t border-border pt-5 text-sm text-muted-foreground">
        Your text is processed only in this browser and is not sent to OWA8 or
        an external service.
      </p>
    </>
  );
}
