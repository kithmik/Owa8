"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const primaryLinks = [
  { label: "Learn", href: "/learn/" },
  { label: "Lab", href: "/lab/" },
  { label: "Tools", href: "/tools/" },
  { label: "Challenges", href: "/challenges/" },
] as const;

const discoverLinks = [
  { label: "Journal", href: "/journal/" },
  { label: "Visual Knowledge", href: "/visual-knowledge/" },
  { label: "Projects", href: "/projects/" },
] as const;

const secondaryLinks = [
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;

function isCurrentSection(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href);
}

function navigationLinkClass(isCurrent: boolean) {
  return `flex min-h-11 items-center rounded-sm px-3 text-sm font-medium no-underline transition-colors hover:bg-slate-100 hover:text-deep-navy ${
    isCurrent
      ? "border-b-2 border-primary bg-slate-50 text-deep-navy"
      : "text-foreground"
  }`;
}

function NavigationLink({
  href,
  label,
  pathname,
  onNavigate,
}: {
  href: string;
  label: string;
  pathname: string;
  onNavigate?: () => void;
}) {
  const isExactPage = pathname === href;
  const isCurrent = isCurrentSection(pathname, href);

  return (
    <Link
      href={href}
      aria-current={isExactPage ? "page" : isCurrent ? "location" : undefined}
      className={navigationLinkClass(isCurrent)}
      onClick={onNavigate}
    >
      {label}
    </Link>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="1.8" />
      <path d="m15.5 15.5 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handleDesktopResize(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    }

    const desktopQuery = window.matchMedia("(min-width: 64rem)");
    desktopQuery.addEventListener("change", handleDesktopResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      desktopQuery.removeEventListener("change", handleDesktopResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const isDiscoverCurrent = discoverLinks.some(({ href }) =>
    isCurrentSection(pathname, href),
  );
  const isSearchCurrent = isCurrentSection(pathname, "/search/");

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="relative z-20 border-b border-border bg-surface">
      <div className="site-container flex min-h-18 items-center justify-between gap-3">
        <Link
          href="/"
          aria-label="OWA8 home"
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-sm text-deep-navy no-underline"
        >
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 grid-cols-2 gap-0.5 rounded-sm border border-primary p-1"
          >
            <span className="rounded-[1px] bg-primary" />
            <span className="rounded-[1px] bg-secondary" />
            <span className="rounded-[1px] bg-accent" />
            <span className="rounded-[1px] bg-deep-navy" />
          </span>
          <span className="font-heading text-xl font-bold tracking-tight">OWA8</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {primaryLinks.map(({ label, href }) => (
            <NavigationLink
              key={href}
              href={href}
              label={label}
              pathname={pathname}
            />
          ))}
          <details key={pathname} className="group relative">
            <summary
              className={`${navigationLinkClass(isDiscoverCurrent)} cursor-pointer list-none gap-2`}
              aria-current={isDiscoverCurrent ? "location" : undefined}
            >
              Discover
              <svg
                aria-hidden="true"
                className="size-3.5 transition-transform group-open:rotate-180"
                fill="none"
                viewBox="0 0 16 16"
              >
                <path
                  d="m3.5 6 4.5 4 4.5-4"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </summary>
            <ul className="absolute right-0 top-full z-30 mt-2 min-w-52 rounded-md border border-border bg-surface p-2 shadow-lg">
              {discoverLinks.map(({ label, href }) => (
                <li key={href}>
                  <NavigationLink
                    href={href}
                    label={label}
                    pathname={pathname}
                  />
                </li>
              ))}
            </ul>
          </details>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/search/"
            aria-label="Search OWA8"
            aria-current={
              pathname === "/search/"
                ? "page"
                : isSearchCurrent
                  ? "location"
                  : undefined
            }
            className={`flex size-11 items-center justify-center gap-2 rounded-sm text-sm font-medium no-underline hover:bg-slate-100 hover:text-deep-navy lg:w-auto lg:px-3 ${
              isSearchCurrent
                ? "border-b-2 border-primary bg-slate-50 text-deep-navy"
                : "text-foreground"
            }`}
          >
            <SearchIcon />
            <span className="hidden lg:inline">Search</span>
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="flex size-11 items-center justify-center rounded-sm text-foreground hover:bg-slate-100 lg:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 w-full bg-current transition-transform ${
                  isMenuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full bg-current transition-opacity ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full bg-current transition-transform ${
                  isMenuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!isMenuOpen}
        className="border-t border-border bg-surface lg:hidden"
      >
        <nav
          aria-label="Mobile navigation"
          className="site-container py-3"
        >
          <ul className="flex flex-col">
            {primaryLinks.map(({ label, href }) => (
              <li key={href}>
                <NavigationLink
                  href={href}
                  label={label}
                  pathname={pathname}
                  onNavigate={closeMenu}
                />
              </li>
            ))}
            <li className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Discover
            </li>
            {discoverLinks.map(({ label, href }) => (
              <li key={href} className="pl-3">
                <NavigationLink
                  href={href}
                  label={label}
                  pathname={pathname}
                  onNavigate={closeMenu}
                />
              </li>
            ))}
            <li>
              <NavigationLink
                href="/search/"
                label="Search"
                pathname={pathname}
                onNavigate={closeMenu}
              />
            </li>
            <li className="mt-2 border-t border-border pt-2">
              <ul>
                {secondaryLinks.map(({ label, href }) => (
                  <li key={href}>
                    <NavigationLink
                      href={href}
                      label={label}
                      pathname={pathname}
                      onNavigate={closeMenu}
                    />
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
