import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DocCard } from "@/components/doc-card";
import { ArrowRightIcon, CategoryGlyph } from "@/components/icons";
import { getCategories, getCategory, getDocsByCategory } from "@/lib/docs";

export function generateStaticParams() {
  return getCategories().map((category) => ({ category: category.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(props: PageProps<"/docs/[category]">): Promise<Metadata> {
  const { category: slug } = await props.params;
  const category = getCategory(slug);

  if (!category) return {};

  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: `/docs/${category.slug}` },
  };
}

export default async function CategoryPage(props: PageProps<"/docs/[category]">) {
  const { category: slug } = await props.params;
  const category = getCategory(slug);

  if (!category) notFound();

  const docs = getDocsByCategory(slug);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-400">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/docs" className="hover:text-brand-600">
              Docs
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-ink-700">{category.title}</li>
        </ol>
      </nav>

      <header className="mt-6 flex flex-col gap-5 border-b border-line pb-10 sm:flex-row sm:items-start sm:gap-6">
        <span className="brand-gradient flex size-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-[0_10px_24px_-10px_rgba(240,78,54,0.8)]">
          <CategoryGlyph name={category.icon} className="size-6" />
        </span>
        <div>
          <h1 className="font-display text-4xl font-bold text-ink-900">{category.title}</h1>
          {category.description ? (
            <p className="mt-3 max-w-2xl text-lg text-ink-500">{category.description}</p>
          ) : null}
          <p className="mt-4 text-sm text-ink-400">
            {docs.length} {docs.length === 1 ? "article" : "articles"}
          </p>
        </div>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {docs.map((doc) => (
          <DocCard key={doc.href} doc={doc} />
        ))}
      </div>

      <div className="mt-12">
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          Browse all documentation
          <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </div>
  );
}
