import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl py-10" aria-labelledby="not-found-title">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
        404 · Page not found
      </p>
      <h1
        id="not-found-title"
        className="mt-3 font-heading text-4xl font-semibold tracking-tight text-deep-navy sm:text-5xl"
      >
        This page is not here.
      </h1>
      <p className="mt-5 text-lg leading-8 text-muted-foreground">
        The link may be outdated, or the page may not have been published.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex min-h-11 items-center rounded-sm bg-primary px-5 font-semibold text-primary-foreground no-underline hover:bg-primary-hover"
      >
        Go to OWA8 home
      </Link>
    </section>
  );
}
