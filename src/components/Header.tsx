"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { site, services } from "@/lib/site-data";
import { PhoneIcon } from "./Icons";
import { PhoneLink } from "./PhoneLink";

const mainLinks = [
  { href: "/servicii", label: "Servicii" },
  { href: "/cum-lucram", label: "Cum lucrăm" },
  { href: "/intrebari-frecvente", label: "Întrebări" },
  { href: "/despre", label: "Despre" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Sticky site header: brand + phone always visible; one nav tree with mobile disclosure.
 */
export function Header() {
  const pathname = usePathname();
  const menuId = useId();
  const [open, setOpen] = useState(false);

  const isCurrent = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4">
        {/* Brand mark */}
        <Link
          href="/"
          className="flex items-center gap-2 font-serif text-lg font-semibold tracking-tight text-ink no-underline sm:text-xl"
        >
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-beacon" />
          {site.brand}
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {mainLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-2 text-sm font-medium no-underline transition-colors ${
                isCurrent(link.href)
                  ? "bg-ink text-white"
                  : "text-ink-muted hover:bg-paper-deep hover:text-ink"
              }`}
              aria-current={isCurrent(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop phone CTA — never animated away */}
        <PhoneLink className="btn btn-primary max-md:!hidden !min-h-0 px-4 py-2 text-sm">
          <PhoneIcon className="h-4 w-4" />
          {site.phoneDisplay}
        </PhoneLink>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-[inset_0_0_0_1px_rgba(16,20,28,0.12)] lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Închide" : "Meniu"}
        </button>
      </div>

      {/* Mobile panel: primary links + service deep links + phone */}
      {open ? (
        <div
          id={menuId}
          className="border-t border-line bg-white lg:hidden"
        >
          <nav className="wrap flex flex-col gap-1 py-3" aria-label="Principal mobil">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-2.5 text-base font-medium no-underline ${
                  isCurrent(link.href) ? "bg-ink text-white" : "text-ink"
                }`}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <p className="mt-2 px-3 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Servicii
            </p>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/servicii/${s.slug}`}
                className="rounded-sm px-3 py-2 text-sm text-ink-muted no-underline hover:bg-paper-deep"
                onClick={() => setOpen(false)}
              >
                {s.shortTitle}
              </Link>
            ))}
            <PhoneLink className="btn btn-primary mt-3">{site.phoneDisplay}</PhoneLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
