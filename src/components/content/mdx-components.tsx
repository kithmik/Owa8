import type { ComponentPropsWithoutRef } from "react";

function createHeading(Tag: "h1" | "h2" | "h3" | "h4") {
  const Heading = ({
    children,
    ...props
  }: ComponentPropsWithoutRef<typeof Tag>) => (
    <Tag
      {...props}
      className="mt-8 scroll-mt-24 font-heading font-semibold text-deep-navy"
    >
      {children}
    </Tag>
  );
  return Heading;
}

export const mdxComponents = {
  h1: createHeading("h1"),
  h2: createHeading("h2"),
  h3: createHeading("h3"),
  h4: createHeading("h4"),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p {...props} className="mt-4 leading-7 text-foreground" />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      {...props}
      className="mt-6 overflow-x-auto rounded-sm border border-border bg-deep-navy p-4 text-sm text-white"
    />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      {...props}
      className="rounded-sm bg-surface-muted px-1 py-0.5 font-mono text-[0.9em] text-deep-navy"
    />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a
      {...props}
      className="font-medium text-primary underline-offset-4 hover:text-primary-hover hover:underline"
    />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul {...props} className="mt-4 list-disc space-y-2 pl-6" />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol {...props} className="mt-4 list-decimal space-y-2 pl-6" />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      {...props}
      className="mt-6 border-l-2 border-primary pl-4 text-muted-foreground"
    />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="mt-6 overflow-x-auto">
      <table
        {...props}
        className="w-full border-collapse border border-border text-sm"
      />
    </div>
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      {...props}
      className="border border-border bg-surface-muted px-3 py-2 text-left font-semibold"
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td {...props} className="border border-border px-3 py-2 align-top" />
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr {...props} className="my-8 border-border" />
  ),
};
