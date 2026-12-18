import Link from "next/link";

const footerGroups = [
  {
    title: "Learn",
    links: [
      { label: "C++", href: "/learn/cpp/" },
      { label: "Python", href: "/learn/python/" },
      { label: "Playwright", href: "/learn/playwright/" },
      { label: "Software Testing", href: "/learn/software-testing/" },
      { label: "Cybersecurity", href: "/learn/cybersecurity/" },
      { label: "Computer Science", href: "/learn/computer-science/" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Lab", href: "/lab/" },
      { label: "Tools", href: "/tools/" },
      { label: "Challenges", href: "/challenges/" },
      { label: "Journal", href: "/journal/" },
      { label: "Visual Knowledge", href: "/visual-knowledge/" },
      { label: "Projects", href: "/projects/" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About", href: "/about/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    title: "Policies",
    links: [{ label: "Privacy", href: "/privacy/" }],
  },
] as const;

export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-border bg-surface">
      <div className="site-container grid grid-cols-2 gap-x-8 gap-y-10 py-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] lg:gap-8 lg:py-12">
        <div className="col-span-2 sm:col-span-1">
          <Link
            href="/"
            aria-label="OWA8 home"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-deep-navy no-underline"
          >
            <span
              aria-hidden="true"
              className="grid size-8 grid-cols-2 gap-0.5 rounded-sm border border-primary p-1"
            >
              <span className="rounded-[1px] bg-primary" />
              <span className="rounded-[1px] bg-secondary" />
              <span className="rounded-[1px] bg-accent" />
              <span className="rounded-[1px] bg-deep-navy" />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight">OWA8</span>
          </Link>
          <p className="mt-2 max-w-48 text-sm text-muted-foreground">
            Explore. Learn. Build. Think.
          </p>
        </div>

        {footerGroups.map(({ title, links }) => (
          <nav key={title} aria-label={`${title} footer links`}>
            <h2 className="mb-3 font-heading text-sm font-semibold text-deep-navy">
              {title}
            </h2>
            <ul className="space-y-1">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
