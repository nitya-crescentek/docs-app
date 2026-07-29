import Link from "next/link";

import { DraftBadge, TypeBadge } from "@/components/badges";
import { ArrowRightIcon } from "@/components/icons";
import type { DocMeta } from "@/lib/doc-types";

export function DocCard({ doc, showCategory = false }: { doc: DocMeta; showCategory?: boolean }) {
  return (
    <Link
      href={doc.href}
      className="group flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
    >
      <div className="flex flex-wrap items-center gap-2">
        <TypeBadge type={doc.type} />
        {doc.draft ? <DraftBadge /> : null}
        {showCategory ? (
          <span className="text-xs font-medium text-ink-400">{doc.categoryTitle}</span>
        ) : null}
      </div>

      <h3 className="mt-3 font-display text-base font-semibold text-ink-900 transition-colors group-hover:text-brand-600">
        {doc.title}
      </h3>

      {doc.description ? (
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-500">{doc.description}</p>
      ) : null}

      <div className="mt-4 flex items-center justify-between pt-1 text-xs text-ink-400">
        <span>
          {doc.product ? `${doc.product} · ` : ""}
          {doc.readingTime} min read
        </span>
        <ArrowRightIcon className="size-4 text-brand-500 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
