import Link from "next/link";

import { CategoryGlyph } from "@/components/icons";
import { getAllDocs, getCategories } from "@/lib/docs";

/**
 * Full documentation tree. The active category is expanded; the others collapse
 * to a single row so the rail stays readable as the content grows.
 */
export function DocSidebar({ currentHref }: { currentHref: string }) {
  const categories = getCategories();
  const docs = getAllDocs();
  const activeCategory = currentHref.split("/")[2];

  return (
    <nav aria-label="Documentation" className="text-sm">
      <p className="px-3 pb-2 font-display text-xs font-semibold tracking-wider text-ink-400 uppercase">
        Documentation
      </p>

      <ul className="space-y-1">
        {categories.map((category) => {
          const isActive = category.slug === activeCategory;
          const categoryDocs = docs.filter((doc) => doc.category === category.slug);

          return (
            <li key={category.slug}>
              <Link
                href={`/docs/${category.slug}`}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 font-medium transition-colors ${
                  isActive
                    ? "bg-brand-50 text-brand-700"
                    : "text-ink-700 hover:bg-surface-muted hover:text-brand-600"
                }`}
              >
                <CategoryGlyph
                  name={category.icon}
                  className={`size-4 shrink-0 ${isActive ? "text-brand-500" : "text-ink-300"}`}
                />
                <span className="truncate">{category.title}</span>
              </Link>

              {isActive ? (
                <ul className="mt-1 ml-[1.4375rem] space-y-0.5 border-l border-line pl-3">
                  {categoryDocs.map((doc) => {
                    const isCurrent = doc.href === currentHref;
                    return (
                      <li key={doc.href}>
                        <Link
                          href={doc.href}
                          aria-current={isCurrent ? "page" : undefined}
                          className={`-ml-3 block rounded-r-lg border-l-2 py-1.5 pr-2 pl-3 transition-colors ${
                            isCurrent
                              ? "border-brand-500 font-medium text-brand-600"
                              : "border-transparent text-ink-500 hover:border-line-strong hover:text-ink-900"
                          }`}
                        >
                          {doc.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
