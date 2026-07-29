import Link from "next/link";

import { ArrowRightIcon, CategoryGlyph } from "@/components/icons";
import type { Category } from "@/lib/doc-types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/docs/${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
    >
      <span className="brand-gradient flex size-11 items-center justify-center rounded-xl text-white shadow-[0_8px_18px_-8px_rgba(240,78,54,0.8)]">
        <CategoryGlyph name={category.icon} className="size-5" />
      </span>

      <h3 className="mt-4 font-display text-lg font-semibold text-ink-900 transition-colors group-hover:text-brand-600">
        {category.title}
      </h3>

      {category.description ? (
        <p className="mt-2 text-sm leading-relaxed text-ink-500">{category.description}</p>
      ) : null}

      <div className="mt-5 flex items-center gap-2 text-sm font-medium text-brand-600">
        <span>
          {category.count} {category.count === 1 ? "article" : "articles"}
        </span>
        <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
