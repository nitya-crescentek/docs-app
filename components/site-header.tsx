"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => {
            const active = !("external" in item && item.external) && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                target={"external" in item && item.external ? "_blank" : undefined}
                rel={"external" in item && item.external ? "noreferrer" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "text-brand-600" : "text-ink-700 hover:text-brand-600"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/docs"
            className="hidden items-center gap-2 rounded-lg border border-line-strong px-3 py-2 text-sm text-ink-400 transition-colors hover:border-brand-200 hover:text-ink-700 sm:flex"
          >
            <SearchIcon className="size-4" />
            <span>Search docs</span>
          </Link>

          <a
            href={`${site.mainSite}/`}
            target="_blank"
            rel="noreferrer"
            className="brand-gradient hidden rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(240,78,54,0.9)] transition-transform hover:-translate-y-px md:block"
          >
            Main Site
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-lg border border-line-strong p-2 text-ink-700 md:hidden"
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-line bg-white px-4 py-3 md:hidden">
          {/* Closing on click keeps the menu in sync with navigation without an effect. */}
          <nav className="flex flex-col" onClick={() => setOpen(false)}>
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target={"external" in item && item.external ? "_blank" : undefined}
                rel={"external" in item && item.external ? "noreferrer" : undefined}
                className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink-700 hover:bg-surface-muted"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`${site.mainSite}/`}
              target="_blank"
              rel="noreferrer"
              className="brand-gradient mt-2 rounded-lg px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Main Site
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
