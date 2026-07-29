"use client";

import { useMemo, useState } from "react";

import { DocCard } from "@/components/doc-card";
import { SearchIcon } from "@/components/icons";
import { DOC_TYPES, type Category, type DocMeta, type DocType } from "@/lib/doc-types";

type Filter = "all" | string;

/**
 * Client-side search + filter over the prebuilt doc index. The index is small
 * (metadata only), so a plain substring match is enough for now — this is the
 * seam where a fuzzy/full-text search can drop in later.
 */
export function DocsBrowser({
  docs,
  categories,
  defaultCategory = "all",
}: {
  docs: DocMeta[];
  categories: Category[];
  defaultCategory?: Filter;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>(defaultCategory);
  const [type, setType] = useState<"all" | DocType>("all");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return docs.filter((doc) => {
      if (category !== "all" && doc.category !== category) return false;
      if (type !== "all" && doc.type !== type) return false;
      if (!needle) return true;

      const haystack = [
        doc.title,
        doc.description,
        doc.product ?? "",
        doc.categoryTitle,
        doc.tags.join(" "),
        doc.headings.map((heading) => heading.text).join(" "),
      ]
        .join(" ")
        .toLowerCase();

      return needle.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [docs, query, category, type]);

  const activeFilters = category !== "all" || type !== "all" || query.trim() !== "";

  return (
    <div>
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-300" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search documentation…"
          aria-label="Search documentation"
          className="w-full rounded-xl border border-line-strong bg-white py-3.5 pr-4 pl-12 text-[0.9375rem] text-ink-900 shadow-card outline-none transition-colors placeholder:text-ink-300 focus:border-brand-300 focus:ring-4 focus:ring-brand-100"
        />
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <FilterRow label="Category">
          <Chip active={category === "all"} onClick={() => setCategory("all")}>
            All
          </Chip>
          {categories.map((item) => (
            <Chip
              key={item.slug}
              active={category === item.slug}
              onClick={() => setCategory(item.slug)}
            >
              {item.title}
              <span className="ml-1.5 text-ink-300">{item.count}</span>
            </Chip>
          ))}
        </FilterRow>

        <FilterRow label="Type">
          <Chip active={type === "all"} onClick={() => setType("all")}>
            All
          </Chip>
          {DOC_TYPES.map((item) => (
            <Chip key={item} active={type === item} onClick={() => setType(item)}>
              <span className="capitalize">{item}</span>
            </Chip>
          ))}
        </FilterRow>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-ink-400">
          {results.length} {results.length === 1 ? "article" : "articles"}
        </p>
        {activeFilters ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
              setType("all");
            }}
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {results.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((doc) => (
            <DocCard key={doc.href} doc={doc} showCategory />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-line-strong bg-surface-muted p-10 text-center">
          <p className="font-display font-semibold text-ink-900">No articles match that search</p>
          <p className="mt-1 text-sm text-ink-500">
            Try a different keyword, or clear the filters to see everything.
          </p>
        </div>
      )}
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-16 shrink-0 text-xs font-semibold tracking-wide text-ink-400 uppercase">
        {label}
      </span>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "border-brand-200 bg-brand-50 text-brand-700"
          : "border-line-strong bg-white text-ink-500 hover:border-brand-200 hover:text-brand-600"
      }`}
    >
      {children}
    </button>
  );
}
