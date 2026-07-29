import type { Metadata } from "next";

import { DocsBrowser } from "@/components/docs-browser";
import { getAllDocs, getCategories } from "@/lib/docs";

export const metadata: Metadata = {
  title: "All Documentation",
  description:
    "Search and filter every CodeSocials guide, tutorial and reference article by product and type.",
};

export default function DocsIndexPage() {
  const docs = getAllDocs();
  const categories = getCategories();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold text-ink-900">Documentation</h1>
        <p className="mt-3 text-lg text-ink-500">
          {docs.length} {docs.length === 1 ? "article" : "articles"} across{" "}
          {categories.length} {categories.length === 1 ? "product" : "products"}. Search by
          keyword or narrow things down with the filters.
        </p>
      </header>

      <div className="mt-10">
        <DocsBrowser docs={docs} categories={categories} />
      </div>
    </div>
  );
}
