import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "./mdx-components";

export async function compileMdxForContent(
  source: string,
  components = mdxComponents,
) {
  const { compileMDX } = await import("next-mdx-remote/rsc");
  return compileMDX({
    source,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
      },
    },
    components,
  });
}

export function MdxContent({
  source,
  components = mdxComponents,
}: {
  source: string;
  components?: typeof mdxComponents;
}) {
  return (
    <MDXRemote
      source={source}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      }}
      components={components}
    />
  );
}
