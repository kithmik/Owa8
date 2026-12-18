import Link from "next/link";
import { formatContentDate } from "./ContentMeta";

export function ContentCard({
  title,
  summary,
  href,
  date,
  category,
  level,
  tags,
}: {
  title: string;
  summary: string;
  href: string;
  date?: string;
  category?: string;
  level?: string;
  tags?: string[];
}) {
  return (
    <article className="border-t border-border py-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        {category ? <span>{category}</span> : null}
        {level ? <span className="capitalize">{level}</span> : null}
        {date ? <time dateTime={date}>{formatContentDate(date)}</time> : null}
      </div>
      <h3 className="mt-3 font-heading text-2xl font-semibold text-deep-navy">
        <Link
          href={href}
          className="rounded-sm no-underline hover:text-primary hover:underline"
        >
          {title}
        </Link>
      </h3>
      <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
        {summary}
      </p>
      {tags && tags.length > 0 ? (
        <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-border px-2 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
