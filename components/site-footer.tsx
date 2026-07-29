import Link from "next/link";

import { LinkedInIcon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface-muted">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-ink-500">{site.description}</p>
          <a
            href="https://www.linkedin.com/company/codesocials"
            target="_blank"
            rel="noreferrer"
            aria-label="CodeSocials on LinkedIn"
            className="mt-5 inline-flex size-9 items-center justify-center rounded-lg border border-line-strong bg-white text-ink-400 transition-colors hover:border-brand-200 hover:text-brand-600"
          >
            <LinkedInIcon className="size-4" />
          </a>
        </div>

        {site.footerLinks.map((group) => (
          <div key={group.title}>
            <h2 className="font-display text-sm font-semibold text-ink-900">{group.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={"external" in link && link.external ? "_blank" : undefined}
                    rel={"external" in link && link.external ? "noreferrer" : undefined}
                    className="text-sm text-ink-500 transition-colors hover:text-brand-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-sm text-ink-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} CodeSocials. All rights reserved.</p>
          <a
            href={site.mainSite}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-brand-600"
          >
            codesocials.com
          </a>
        </div>
      </div>
    </footer>
  );
}
