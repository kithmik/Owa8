export function formatContentDate(date?: string) {
  if (!date) {
    return null;
  }

  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function ContentMeta({
  date,
  updatedDate,
  label,
}: {
  date?: string;
  updatedDate?: string;
  label?: string;
}) {
  const formattedDate = formatContentDate(date);
  const formattedUpdate = formatContentDate(updatedDate);

  return (
    <dl className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
      {label ? (
        <div>
          <dt className="sr-only">Category or subject</dt>
          <dd>{label}</dd>
        </div>
      ) : null}
      {formattedDate ? (
        <div>
          <dt className="sr-only">Published</dt>
          <dd>
            <time dateTime={date}>{formattedDate}</time>
          </dd>
        </div>
      ) : null}
      {formattedUpdate ? (
        <div>
          <dt className="sr-only">Updated</dt>
          <dd>
            Updated <time dateTime={updatedDate}>{formattedUpdate}</time>
          </dd>
        </div>
      ) : null}
    </dl>
  );
}
