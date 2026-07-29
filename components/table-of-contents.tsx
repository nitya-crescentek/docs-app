"use client";

import { useEffect, useState } from "react";

import type { Heading } from "@/lib/doc-types";

/** Sticky "on this page" rail with scroll-spy highlighting. */
export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActiveId(visible[0].target.id);
      },
      // Only treat the band just under the sticky header as "current".
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="font-display text-xs font-semibold tracking-wider text-ink-400 uppercase">
        On this page
      </p>
      <ul className="mt-3 space-y-0.5 border-l border-line">
        {headings.map((heading) => {
          const isActive = heading.id === activeId;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className={`block border-l-2 py-1.5 transition-colors ${
                  heading.level === 3 ? "pl-6" : "pl-3"
                } ${
                  isActive
                    ? "-ml-px border-brand-500 font-medium text-brand-600"
                    : "-ml-px border-transparent text-ink-500 hover:text-ink-900"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
